
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: NextRequest) {
  try {
    // 1. Vérifier l'identité de l'utilisateur
    const authorization = request.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Connexion requise." },
        { status: 401 }
      );
    }

    const token = authorization.substring(7);

    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Session utilisateur invalide." },
        { status: 401 }
      );
    }

    // 2. Récupérer l'identifiant du produit
    const body = await request.json();
    const itemId = body.itemId;

    if (typeof itemId !== "string" || !itemId) {
      return NextResponse.json(
        { error: "Produit invalide." },
        { status: 400 }
      );
    }

    // 3. Récupérer le produit depuis Supabase
    const { data: item, error: itemError } = await supabaseAdmin
      .from("digital_items")
      .select("id, slug, title, price, currency, access_level, status")
      .eq("id", itemId)
      .eq("status", "published")
      .maybeSingle();

    if (itemError || !item) {
      return NextResponse.json(
        { error: "Produit introuvable." },
        { status: 404 }
      );
    }

    if (
      item.access_level !== "paid" ||
      item.price === null ||
      Number(item.price) <= 0
    ) {
      return NextResponse.json(
        { error: "Ce produit ne peut pas être acheté." },
        { status: 400 }
      );
    }

    // 4. Vérifier si l'utilisateur possède déjà le produit
    const { data: existingPurchase, error: purchaseError } =
      await supabaseAdmin
        .from("digital_purchases")
        .select("id")
        .eq("user_id", user.id)
        .eq("item_id", item.id)
        .eq("status", "paid")
        .maybeSingle();

    if (purchaseError) {
      throw purchaseError;
    }

    if (existingPurchase) {
      return NextResponse.json(
        { error: "Tu possèdes déjà ce produit." },
        { status: 409 }
      );
    }

    // 5. Déterminer l'adresse de retour
    const siteUrl =
      process.env.NODE_ENV === "development"
        ? request.nextUrl.origin
        : process.env.NEXT_PUBLIC_SITE_URL;

    if (!siteUrl) {
      throw new Error("URL du site manquante.");
    }

    // 6. Créer la session Stripe
    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      customer_email: user.email ?? undefined,

      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: item.currency.toLowerCase(),
            unit_amount: Math.round(Number(item.price) * 100),
            product_data: {
              name: item.title,
            },
          },
        },
      ],

      metadata: {
        user_id: user.id,
        item_id: item.id,
      },

      success_url: `${siteUrl}/ressources/${item.slug}?payment=success`,
      cancel_url: `${siteUrl}/ressources/${item.slug}?payment=cancelled`,
    });

    if (!session.url) {
      throw new Error("Stripe n'a pas fourni de lien de paiement.");
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Erreur création paiement Stripe :", error);

    return NextResponse.json(
      { error: "Impossible de créer le paiement." },
      { status: 500 }
    );
  }
}
