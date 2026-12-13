import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { name, email, subject, message } = await req.json()

    const cleanName = String(name || '').trim()
    const cleanEmail = String(email || '').trim().toLowerCase()
    const cleanSubject = String(subject || 'Portfolio Inquiry').trim().slice(0, 200)
    const cleanMessage = String(message || '').trim()

    if (cleanName.length < 2 || cleanName.length > 100 || /[0-9]/.test(cleanName)) {
      return new Response(
        JSON.stringify({ success: false, message: 'Name must be 2–100 characters without numbers.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(cleanEmail)) {
      return new Response(
        JSON.stringify({ success: false, message: 'Please provide a valid email address.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (cleanMessage.length < 5 || cleanMessage.length > 5000) {
      return new Response(
        JSON.stringify({ success: false, message: 'Message must be 5–5000 characters.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    const { error: insertErr } = await supabase
      .from('contact_messages')
      .insert([{ name: cleanName, email: cleanEmail, subject: cleanSubject, message: cleanMessage }])

    if (insertErr) {
      throw new Error(insertErr.message)
    }

    // Optional Resend email notification if RESEND_API_KEY secret is set
    const resendKey = Deno.env.get('RESEND_API_KEY')
    if (resendKey) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Hassan Portfolio <onboarding@resend.dev>',
          to: ['hasanabdikadir15@gmail.com'],
          reply_to: cleanEmail,
          subject: `New Portfolio Inquiry: ${cleanSubject}`,
          text: `From: ${cleanName} (${cleanEmail})\n\n${cleanMessage}`,
        }),
      }).catch(() => {})
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Message saved & delivered successfully.' }),
      { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, message: err instanceof Error ? err.message : 'Server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
