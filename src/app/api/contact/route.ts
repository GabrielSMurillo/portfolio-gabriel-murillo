import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ZodError } from 'zod';
import { validateContactForm } from '@/utils/validation';

// Initialize Resend conditionally
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = validateContactForm(body);

    const { name, email, message, projectType } = validatedData;

    // Create email content
    const emailContent = `
      New Contact Form Submission

      Name: ${name}
      Email: ${email}
      Inquiry Type: ${projectType || 'Not specified'}

      Message:
      ${message}

      ---
      Sent from portfolio contact form
    `;

    // Send email using Resend
    if (resend && process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      try {
        const { error } = await resend.emails.send({
          from: 'portfolio@resend.dev',
          to: process.env.CONTACT_EMAIL,
          subject: `New Contact: ${name} - Portfolio Message`,
          text: emailContent,
          replyTo: email,
        });

        if (error) {
          console.error('Resend error:', error);
          throw new Error('Failed to send email');
        }
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
      }
    } else {
      console.warn('Email credentials not configured; contact submission logged on server.');
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Please check your input fields.' },
        { status: 400 }
      );
    }

    console.error('Contact form error:', error);

    return NextResponse.json(
      { error: 'Failed to process your message. Please try again later.' },
      { status: 500 }
    );
  }
}
