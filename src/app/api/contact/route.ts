import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { validateContactForm } from '@/utils/validation';
import { apiClient } from '@/utils/api';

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
      Project Type: ${projectType || 'Not specified'}

      Message:
      ${message}

      ---
      Sent from portfolio contact form
    `;

    // Send email using Resend
    if (resend && process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      try {
        const { data, error } = await resend.emails.send({
          from: 'portfolio@resend.dev', // Replace with your verified domain
          to: process.env.CONTACT_EMAIL,
          subject: `New Contact: ${name} - Portfolio Message`,
          text: emailContent,
          replyTo: email,
        });

        if (error) {
          console.error('Resend error:', error);
          throw new Error('Failed to send email');
        }

        console.log('Email sent successfully:', data);
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Continue with response even if email fails
      }
    } else {
      console.warn('Email credentials not configured, logging only');
      console.log('Contact form submission:', { name, email, message, projectType });
    }

    // Optionally save to database if you have Prisma set up
    // try {
    //   await prisma.contactSubmission.create({
    //     data: {
    //       name,
    //       email,
    //       message,
    //       projectType,
    //     },
    //   });
    // } catch (dbError) {
    //   console.error('Database save failed:', dbError);
    // }

    return NextResponse.json({
      success: true,
      message: 'Thank you for your message! I\'ll get back to you soon.',
    });

  } catch (error) {
    console.error('Contact form error:', error);

    // Handle validation errors
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to process your message. Please try again later.' },
      { status: 500 }
    );
  }
}
