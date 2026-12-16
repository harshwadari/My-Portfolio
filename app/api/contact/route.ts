import { contactSchema } from "../../contact-schema"
import { z } from "zod"

const schema = contactSchema.extend({ token: z.string().min(1).max(2048) })

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return new Response(null, { status: 400 })
  const { RESEND_API_KEY, CONTACT_FROM, TURNSTILE_SECRET_KEY } = process.env
  if (!RESEND_API_KEY || !CONTACT_FROM || !TURNSTILE_SECRET_KEY || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)
    return new Response(null, { status: 503 })

  const { token, name, email, subject, message } = parsed.data
  try {
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token }),
    })
    if (!check.ok || !(await check.json()).success) return new Response(null, { status: 403 })
    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(10000),
      headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM, to: ["harshwadari@gmail.com"], reply_to: email, subject,
        text: name + " <" + email + ">\n\n" + message,
      }),
    })
    return new Response(null, { status: delivery.ok ? 204 : 502 })
  } catch {
    return new Response(null, { status: 502 })
  }
}
