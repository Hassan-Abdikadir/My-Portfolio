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
    const { message, sessionId = 'anon', roleLens = 'all' } = await req.json()
    const cleanMsg = String(message || '').trim().slice(0, 500)
    if (!cleanMsg) {
      return new Response(
        JSON.stringify({ success: false, message: 'Message text is required.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const lower = cleanMsg.toLowerCase()
    let intent = 'general'
    let botResponse =
      "Thanks for reaching out! I am Hassan's AI Assistant. Hassan is a B.Sc. Software Engineering graduate (3.96 GPA, Very Great Distinction) specializing in MERN, Next.js, PostgreSQL/Supabase, and Python Data Analytics."

    if (lower.includes('project') || lower.includes('work') || lower.includes('mashruuc')) {
      intent = 'projects'
      botResponse =
        'Hassan has built 20+ systems including FullStack Academy (1,200+ users, Socket.io, Redis, GPT-4 Mock Interviewer) and a Data Analytics Dashboard (97.4% forecast accuracy, 2,400+ queries/sec).'
    } else if (lower.includes('skill') || lower.includes('stack') || lower.includes('xirfad')) {
      intent = 'skills'
      botResponse =
        "Hassan's core stack includes React.js, Next.js, Three.js WebGL, Node.js, Express, MongoDB, PostgreSQL/Supabase, Python (Pandas/NumPy), Docker, and REST/WebSocket architectures."
    } else if (lower.includes('contact') || lower.includes('hire') || lower.includes('email') || lower.includes('shaqo')) {
      intent = 'contact'
      botResponse =
        'You can reach Hassan Abdikadir at hasanabdikadir15@gmail.com or WhatsApp (+252 63 6364115). He is available for remote roles & consulting with full EU/UK/MENA overlap (GMT+3).'
    } else if (lower.includes('experience') || lower.includes('gpa') || lower.includes('khibrad')) {
      intent = 'experience'
      botResponse =
        'Hassan has 3+ years of engineering & analytics experience and graduated from Admas University (Class of 2026) with Very Great Distinction (3.96 Major GPA) & Presidential Merit Award.'
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    await supabase.from('chat_history').insert([
      {
        session_id: String(sessionId).slice(0, 100),
        user_message: cleanMsg,
        bot_response: botResponse,
        intent_detected: intent,
        role_lens: String(roleLens).slice(0, 50),
      },
    ])

    return new Response(
      JSON.stringify({
        success: true,
        data: { userMessage: cleanMsg, botResponse, intentDetected: intent },
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, message: err instanceof Error ? err.message : 'Server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
