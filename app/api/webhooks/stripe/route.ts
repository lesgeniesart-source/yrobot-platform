
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: NextRequest) {
  // 1. Vérifier la présence de la signature Stripe
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Signature Stripe manquante." },
      { status: 400 }
    );
  }

  // 2. Vérifier la configuration du webhook
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET est manquante.");

    return NextResponse.json(
      { error: "Configuration webhook incomplète." },
      { status: 500 }
    );
  }

  // 3. Vérifier l'authenticité de l'événement Stripe
  let event: Stripe.Event;

  try {
    const rawBody = await request.text();

    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      webhookSecret
    );
  } catch (error) {
    console.error("Signature webhook invalide :", error);

    return NextResponse.json(
      { error: "Signature invalide." },
      { status: 400 }
    );
  }

  // 4. Traiter les événements de paiement
  try {
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object as Stripe.Checkout.Session;

      // Vérifier que le paiement est effectivement confirmé
      if (session.payment_status !== "paid") {
        return NextResponse.json({ received: true });
      }

      // Récupérer les identifiants associés à l'achat
      const userId = session.metadata?.user_id;
      const itemId = session.metadata?.item_id;

      if (!userId || !itemId) {
        throw new Error(
          "Métadonnées utilisateur ou produit manquantes."
        );
      }

      // Vérifier si cet achat a déjà été enregistré
      const { data: existing, error: lookupError } =
        await supabaseAdmin
          .from("digital_purchases")
          .select("id")
          .eq("payment_reference", session.id)
          .maybeSingle();

      if (lookupError) {
        throw lookupError;
      }

      // Enregistrer l'achat uniquement s'il n'existe pas déjà
      if (!existing) {
        const { error: insertError } = await supabaseAdmin
          .from("digital_purchases")
          .insert({
            user_id: userId,
            item_id: itemId,
            payment_reference: session.id,
            status: "paid",
          });

        if (insertError) {
          throw insertError;
        }
      }
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error("Erreur webhook Stripe :", error);

    return NextResponse.json(
      { error: "Traitement du paiement impossible." },
      { status: 500 }
    );
  }
}
