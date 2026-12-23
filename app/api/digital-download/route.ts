
import { NextRequest, NextResponse, connection } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: NextRequest) {
  await connection();

  try {
    // 1. Vérifier l'identifiant du produit
    const id = request.nextUrl.searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Identifiant du produit manquant." },
        { status: 400 }
      );
    }

    // 2. Vérifier la session utilisateur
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

    // 3. Récupérer la ressource publiée
    const { data: item, error: itemError } = await supabaseAdmin
      .from("digital_items")
      .select("id, title, file_path, access_level, status")
      .eq("id", id)
      .eq("status", "published")
      .maybeSingle();

    if (itemError) {
      console.error("Erreur récupération contenu :", itemError);

      return NextResponse.json(
        { error: "Impossible de récupérer cette ressource." },
        { status: 500 }
      );
    }

    if (!item || !item.file_path) {
      return NextResponse.json(
        { error: "Ressource indisponible." },
        { status: 404 }
      );
    }

    // 4. Vérifier si l'utilisateur est administrateur
    const { data: admin, error: adminError } = await supabaseAdmin
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError) {
      console.error("Erreur vérification administrateur :", adminError);

      return NextResponse.json(
        { error: "Impossible de vérifier les autorisations." },
        { status: 500 }
      );
    }

    const isAdmin = Boolean(admin);

    // 5. Vérifier l'achat pour les produits payants
    if (item.access_level === "paid" && !isAdmin) {
      const { data: purchase, error: purchaseError } =
        await supabaseAdmin
          .from("digital_purchases")
          .select("id")
          .eq("user_id", user.id)
          .eq("item_id", item.id)
          .eq("status", "paid")
          .maybeSingle();

      if (purchaseError) {
        console.error("Erreur vérification achat :", purchaseError);

        return NextResponse.json(
          { error: "Impossible de vérifier ton achat." },
          { status: 500 }
        );
      }

      if (!purchase) {
        return NextResponse.json(
          {
            error: "Tu dois acheter ce produit avant de le télécharger.",
          },
          { status: 403 }
        );
      }
    }

    // 6. Générer un lien temporaire de téléchargement
    const { data, error: storageError } =
      await supabaseAdmin.storage
        .from("yrobot-digital")
        .createSignedUrl(item.file_path, 60, {
          download: true,
        });

    if (storageError || !data?.signedUrl) {
      console.error("Erreur génération lien :", storageError);

      return NextResponse.json(
        { error: "Impossible de générer le lien de téléchargement." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      url: data.signedUrl,
    });

  } catch (error) {
    console.error("Erreur téléchargement numérique :", error);

    return NextResponse.json(
      { error: "Une erreur interne est survenue." },
      { status: 500 }
    );
  }
}
