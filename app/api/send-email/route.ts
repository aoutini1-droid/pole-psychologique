import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const {
      name,
      phone,
      email,
      specialist,
      date,
      time,
      reason,
    } = await req.json();

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "aoutini1@gmail.com",
      subject: "📅 Nouvelle demande de rendez-vous",
      html: `
        <h2>Nouvelle demande de rendez-vous</h2>

        <p><strong>👤 Nom :</strong> ${name}</p>

        <p><strong>📞 Téléphone :</strong> ${phone}</p>

        <p><strong>📧 E-mail :</strong> ${email || "-"}</p>

        <p><strong>👩‍⚕️ Spécialiste :</strong> ${specialist}</p>

        <p><strong>📅 Date :</strong> ${date}</p>

        <p><strong>🕒 Heure :</strong> ${time}</p>

        <p><strong>📝 Motif :</strong></p>

        <p>${reason}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Demande envoyée avec succès.",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Erreur lors de l'envoi.",
      },
      {
        status: 500,
      }
    );
  }
}