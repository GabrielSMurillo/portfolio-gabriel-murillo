/**
 * Analytics utility for tracking user interactions and performance metrics
 * Privacy-focused and GDPR-compliant
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

// Track page views
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

// Track custom events
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category: string;
  label?: string;
  value?: number;
}) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Track performance metrics
export const reportWebVitals = (metric: any) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_label: metric.id,
      non_interaction: true,
    });
  }
};

// Custom event helpers
export const trackProjectView = (projectId: string, projectTitle: string) => {
  event({
    action: 'view_project',
    category: 'Projects',
    label: projectTitle,
    value: parseInt(projectId, 10) || 0,
  });
};

export const trackContactFormSubmit = (success: boolean) => {
  event({
    action: success ? 'submit_success' : 'submit_error',
    category: 'Contact',
    label: 'Contact Form',
    value: success ? 1 : 0,
  });
};

export const trackDownloadCV = () => {
  event({
    action: 'download',
    category: 'Engagement',
    label: 'CV Download',
    value: 1,
  });
};

export const trackExternalLink = (url: string, label: string) => {
  event({
    action: 'click',
    category: 'External Links',
    label: label || url,
  });
};
