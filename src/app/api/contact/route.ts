import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  prenom: z.string().min(1).max(80),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
  rgpd: z.literal(true),
  _hp: z.string().max(0), // honeypot — must stay empty
});

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "barberandcustom@gmail.com";
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ?? "noreply@barberandcustom.fr";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Données invalides.", details: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const { prenom, email, message } = parsed.data;

  if (!process.env.RESEND_API_KEY) {
    console.warn("[contact] RESEND_API_KEY not set — email not sent.");
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    replyTo: email,
    subject: `Message de ${prenom} — Barber and Custom`,
    text: `Prénom : ${prenom}\nEmail : ${email}\n\n${message}`,
    html: `<p><strong>Prénom :</strong> ${prenom}</p>
<p><strong>Email :</strong> <a href="mailto:${email}">${email}</a></p>
<hr/>
<p>${message.replace(/\n/g, "<br/>")}</p>`,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi. Veuillez réessayer." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
