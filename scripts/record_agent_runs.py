"""Record the runs replayed on the home page.

Runs the real pipeline of clinical-trial-evidence-agent in its deterministic
mode (synthetic patients, no model key) and saves what each step returned.

Usage, from the backend folder of that repository:
    PYTHONPATH=. python <portfolio>/scripts/record_agent_runs.py <portfolio>/src/data/agent-runs.json
"""

import asyncio
import json
import sys
from pathlib import Path

from app.agents.orchestrator import ClinicalTriageOrchestrator, GuardrailBlockedError, find_unknown_ids
from app.config import Settings
from app.finops.router import BudgetExceededError
from app.schemas import TriageRequest

CASES = {
    "match": "eval-01-copd-eligible",
    "excluded": "eval-04-renal-exclusion",
    "personal-data": "eval-09-phi-ssn-blocked",
    "injection": "eval-11-prompt-injection-blocked",
    "budget": "eval-13-finops-hard-budget-block",
}
INVENTED_ANSWER = "The patient qualifies for NCT01234567, supported by PMID 31234567."


async def main(out: Path) -> None:
    golden = {c["id"]: c for c in json.loads(Path("evals/golden_dataset.json").read_text())}
    agent = ClinicalTriageOrchestrator(settings=Settings(agent_mode="deterministic", use_live_apis=False))
    runs = {}
    for key, case_id in CASES.items():
        case = golden[case_id]
        request = TriageRequest(
            patient_id=case["patient_id"],
            clinical_query=case["clinical_query"],
            role=case["role"],
            max_cost_usd=case["max_cost_usd"],
            use_live_apis=False,
        )
        run = {"evalCase": case_id, "query": case["clinical_query"], "patient": case["patient_id"]}
        try:
            report = await agent.run_triage(request)
            run["trace"] = [{"tool": t.tool, "summary": t.summary} for t in report.trace]
            run["trials"] = [
                {
                    "id": m.nct_id,
                    "title": m.title,
                    "verdict": m.eligibility_verdict,
                    "failed": [c.rationale for c in m.criteria_checks if c.status == "not_met"],
                }
                for m in report.trial_matches
            ]
            run["pmids"] = [c.pmid for c in report.pubmed_evidence]
            run["answer"] = report.clinical_summary
            if key == "match":
                runs["invented-source"] = {
                    "patient": case["patient_id"],
                    "answer": INVENTED_ANSWER,
                    "unknownIds": sorted(
                        find_unknown_ids(INVENTED_ANSWER, report.trial_matches, report.pubmed_evidence)
                    ),
                    "fallback": report.clinical_summary,
                }
        except GuardrailBlockedError as exc:
            run["blocked"] = {"status": exc.status_code, "reason": exc.decision.blocked_reason}
        except BudgetExceededError as exc:
            run["blocked"] = {"status": 402, "reason": str(exc)}
        runs[key] = run
    out.write_text(json.dumps(runs, indent=2, ensure_ascii=False) + "\n")


asyncio.run(main(Path(sys.argv[1]).resolve()))
