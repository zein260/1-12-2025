import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { type, data } = await req.json()
    
    let emailContent = ''
    let subject = ''
    
    if (type === 'get-started') {
      subject = 'New Get Started Request - AllyFlow'
      emailContent = `
New Get Started Request

Email: ${data.email}
Automation Needs: ${data.needs}

Submitted at: ${new Date().toLocaleString()}
      `
    } else if (type === 'contact') {
      subject = 'New Contact Form Submission - AllyFlow'
      emailContent = `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Company: ${data.company || 'Not provided'}
Phone: ${data.phone || 'Not provided'}
Service Interest: ${data.service}
Message: ${data.message}

Submitted at: ${new Date().toLocaleString()}
      `
    }

    // Check if RESEND_API_KEY is available
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    if (!resendApiKey) {
      throw new Error('RESEND_API_KEY environment variable is not set')
    }

    // Use Resend API to send email
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        // Use onboarding@resend.dev as a fallback - this is always verified for testing
        from: 'AllyFlow <onboarding@resend.dev>',
        to: ['operations@allyflowai.com'],
        subject: subject,
        text: emailContent,
        // Add reply-to header to maintain contact flow
        reply_to: data.email || 'noreply@resend.dev',
      }),
    })

    const resendResult = await resendResponse.json()

    if (!resendResponse.ok) {
      console.error('Resend API error:', resendResult)
      throw new Error(`Resend API error: ${resendResponse.status} - ${JSON.stringify(resendResult)}`)
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Email sent successfully',
        id: resendResult.id 
      }),
      { 
        headers: { 
          'Content-Type': 'application/json',
          ...corsHeaders
        } 
      }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Failed to send email',
        details: error.message 
      }),
      { 
        status: 500,
        headers: { 
          'Content-Type': 'application/json',
          ...corsHeaders
        }
      }
    )
  }
})