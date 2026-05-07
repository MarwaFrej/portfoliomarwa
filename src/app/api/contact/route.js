import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env var: ${name}`);
  return value;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Champs requis manquants." },
        { status: 400 }
      );
    }

    if (message.length > 10_000) {
      return NextResponse.json(
        { ok: false, error: "Message trop long." },
        { status: 400 }
      );
    }

    const host = requiredEnv("SMTP_HOST");
    const port = Number(requiredEnv("SMTP_PORT"));
    const user = requiredEnv("SMTP_USER");
    const pass = requiredEnv("SMTP_PASS");
    const mailTo = requiredEnv("MAIL_TO");
    const mailFrom = process.env.MAIL_FROM || user;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: mailFrom,
      to: mailTo,
      replyTo: email,
      subject: `Nouveau message - Portfolio (${name})`,
      text: `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de l’envoi." },
      { status: 500 }
    );
  }
}

