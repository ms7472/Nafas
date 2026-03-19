// ── /api/host — Instructor Application Email ──────────────────────────────────
//  Receives form data from the Host a Session page and sends it to the admin
//  email via Resend.
//
//  Environment variables needed in .env.local:
//    RESEND_API_KEY  — from resend.com (free account)
//    ADMIN_EMAIL     — the email address that should receive applications
//
//  See .env.local.example for a template.
// ─────────────────────────────────────────────────────────────────────────────

import { Resend } from 'resend'

// Lazy init so build succeeds without env vars (Vercel only injects them at runtime)
function getResend() {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('RESEND_API_KEY is not configured')
  return new Resend(key)
}

export async function POST(request) {
  try {
    const body = await request.json()
    const {
      firstName, lastName, email,
      sessionType, duration, frequency, preferredDays, preferredTime,
      sessionLanguages, videoLink, bio,
    } = body

    // ── Build a clean HTML email ─────────────────────────────────────────
    const html = `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #333; background: #FDFCFA; padding: 40px;">

        <h2 style="color: #4A6044; font-weight: 400; margin-bottom: 4px;">New instructor application</h2>
        <p style="color: #6B6B65; font-size: 14px; margin-top: 0; margin-bottom: 32px;">Submitted via nafas.com</p>

        <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; width: 160px; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${firstName} ${lastName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);"><a href="mailto:${email}" style="color: #4A6044;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Session type</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${sessionType}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Duration</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${duration} min</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Frequency</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${frequency || '—'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Preferred days</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${(preferredDays || []).join(', ')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Preferred time</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${preferredTime}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Session language</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${(sessionLanguages || []).join(', ')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top; border-bottom: 1px solid rgba(0,0,0,0.06);">Video link</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.06);">${videoLink || '—'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6B6B65; vertical-align: top;">Bio</td>
            <td style="padding: 10px 0; line-height: 1.6;">${bio}</td>
          </tr>
        </table>

        <p style="margin-top: 40px; font-size: 13px; color: #6B6B65;">— Nafas community platform</p>
      </div>
    `

    await getResend().emails.send({
      // NOTE: Once you verify your own domain on resend.com, change this to
      // something like: 'Nafas <hello@yourdomain.com>'
      // Until then, 'onboarding@resend.dev' only works when sending to your
      // own verified Resend account email.
      from:    'Nafas <onboarding@resend.dev>',
      to:      [process.env.ADMIN_EMAIL],
      subject: `New instructor application — ${firstName} ${lastName}`,
      html,
    })

    return Response.json({ success: true })

  } catch (error) {
    // Log the error server-side but don't expose details to the client
    console.error('[/api/host] Email send failed:', error)
    return Response.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
