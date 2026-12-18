
import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { message, history = [] } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Un message est nécessaire." },
        { status: 400 }
      );
    }

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: `
Tu es Yrobot AI, l'assistant technique de la plateforme Yrobot.

Tes domaines d'expertise sont :
- Automatique et automatique avancée.
- Robotique et mécatronique.
- MATLAB et Simulink.
- Aéronautique et mécanique du vol.
- Automobile et systèmes embarqués.
- CAO 2D/3D et AutoCAD.
- Électronique et systèmes industriels.

Tu réponds en français par défaut.
Tu expliques les notions progressivement, avec des équations
et des exemples lorsque cela est utile.
Tu vérifies les calculs et signales les hypothèses.
Tu ne prétends jamais avoir effectué une simulation ou un calcul
que tu n'as pas réellement effectué.
      `,
      input: [
        ...history,
        {
          role: "user",
          content: message,
        },
      ],
    });

    return NextResponse.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error("Erreur Yrobot AI :", error);

    return NextResponse.json(
      { error: "Impossible de contacter Yrobot AI pour le moment." },
      { status: 500 }
    );
  }
}
