import { Resend } from 'resend';
import { NextResponse } from 'next/server';

// Use a placeholder key during build time if not available
const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder_key_for_build');

// Rate limiting (simple in-memory, consider Redis for production)
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_WINDOW = 3;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const requests = rateLimitMap.get(ip) || [];
  
  // Filter out requests outside the window
  const recentRequests = requests.filter(timestamp => now - timestamp < RATE_LIMIT_WINDOW);
  
  if (recentRequests.length >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  
  recentRequests.push(now);
  rateLimitMap.set(ip, recentRequests);
  return true;
}

// Simple spam detection
function detectSpam(message: string): boolean {
  const spamKeywords = ['viagra', 'casino', 'lottery', 'winner', 'click here', 'buy now', 'limited time'];
  const lowerMessage = message.toLowerCase();
  return spamKeywords.some(keyword => lowerMessage.includes(keyword));
}

export async function POST(req: Request) {
  try {
    // Get client IP for rate limiting
    const forwarded = req.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0] : 'unknown';

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const { name, email, message } = await req.json();

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Length validation
    if (name.length > 100 || message.length > 2000) {
      return NextResponse.json(
        { success: false, error: 'Name or message too long' },
        { status: 400 }
      );
    }

    // Spam detection
    if (detectSpam(message)) {
      return NextResponse.json(
        { success: false, error: 'Message flagged as potential spam' },
        { status: 400 }
      );
    }

    // Send email via Resend
    const data = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>', // Will use verified domain later
      to: 'santiagomurillob@gmail.com',
      replyTo: email,
      subject: `Data Science Opportunity - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">New Contact from Portfolio</h1>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
            <div style="background: white; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h2 style="color: #1f2937; margin-top: 0; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">Contact Details</h2>
              
              <div style="margin: 20px 0;">
                <p style="margin: 8px 0; color: #4b5563;">
                  <strong style="color: #1f2937;">Name:</strong> ${name}
                </p>
                <p style="margin: 8px 0; color: #4b5563;">
                  <strong style="color: #1f2937;">Email:</strong> 
                  <a href="mailto:${email}" style="color: #3b82f6; text-decoration: none;">${email}</a>
                </p>
              </div>

              <h3 style="color: #1f2937; margin-top: 25px; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">Message:</h3>
              <div style="background: #f9fafb; padding: 15px; border-radius: 6px; border-left: 4px solid #3b82f6; margin-top: 15px;">
                <p style="color: #374151; line-height: 1.6; white-space: pre-wrap;">${message}</p>
              </div>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
                <a href="mailto:${email}?subject=Re: Data Science Opportunity" 
                   style="display: inline-block; background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                  Reply to ${name}
                </a>
              </div>
            </div>

            <p style="text-align: center; color: #6b7280; font-size: 12px; margin-top: 20px;">
              Sent from your portfolio website • ${new Date().toLocaleString()}
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ 
      success: true, 
      data,
      message: 'Email sent successfully!' 
    });
  } catch (error: any) {
    console.error('Error sending email:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Failed to send email. Please try again later.' 
      },
      { status: 500 }
    );
  }
}
