
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "Identifiant manquant." },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json(
      { error: "Configuration serveur incomplète." },
      { status: 500 }
    );
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceKey);

  const { data: item, error } = await supabaseAdmin
    .from("digital_items")
    .select("title, file_path, item_type, status")
    .eq("id", id)
    .maybeSingle();

  if (error || !item || item.status !== "published") {
    return NextResponse.json(
      { error: "Ressource indisponible." },
      { status: 404 }
    );
  }

  // Cette route ne délivre que les ressources gratuites.
  if (item.item_type !== "resource" || !item.file_path) {
    return NextResponse.json(
      { error: "Téléchargement non autorisé." },
      { status: 403 }
    );
  }

  const { data, error: storageError } = await supabaseAdmin.storage
    .from("yrobot-digital")
    .createSignedUrl(item.file_path, 60);

  if (storageError || !data?.signedUrl) {
    return NextResponse.json(
      { error: "Impossible de générer le lien de téléchargement." },
      { status: 500 }
    );
  }

  return NextResponse.json({ url: data.signedUrl });
}
