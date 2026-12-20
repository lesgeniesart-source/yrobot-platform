
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

type DigitalItem = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  item_type: "resource" | "product";
  category: string | null;
  file_path: string | null;
  access_level: "account" | "paid";
  price: number | null;
  currency: string;
  video_url: string | null;
  status: string;
};

export default function ResourceDetailPage() {
  const params = useParams<{ slug: string }>();

  const [item, setItem] = useState<DigitalItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadItem() {
      const { data, error } = await supabase
        .from("digital_items")
        .select(
          "id, slug, title, description, item_type, category, file_path, access_level, price, currency, video_url, status"
        )
        .eq("slug", params.slug)
        .eq("status", "published")
        .maybeSingle();

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      if (data) {
        setItem(data as DigitalItem);
      }

      setLoading(false);
    }

    if (params.slug) loadItem();
  }, [params.slug]);

  async function downloadFile() {
    if (!item?.file_path || downloading) return;

    setError("");
    setDownloading(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) {
        throw new Error(authError.message);
      }

      if (!user) {
        window.location.href = "/communaute/connexion";
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError) {
        throw new Error(adminError.message);
      }

      const userIsAdmin = Boolean(admin);
      setIsAdmin(userIsAdmin);

      if (item.access_level === "paid" && !userIsAdmin) {
        throw new Error(
          "Ce produit est payant. Le téléchargement sera disponible après validation de ton paiement."
        );
      }

      const { data, error: storageError } = await supabase.storage
        .from("yrobot-digital")
        .createSignedUrl(item.file_path, 60, {
          download: true,
        });

      if (storageError || !data?.signedUrl) {
        throw new Error(
          storageError?.message || "Impossible de générer le lien."
        );
      }

      window.location.href = data.signedUrl;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setDownloading(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Chargement du contenu...
      </main>
    );
  }

  if (error && !item) {
    return (
      <main className="min-h-screen bg-white px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">
          Impossible de charger le contenu
        </h1>
        <p className="mt-4 text-gray-600">{error}</p>
        <Link
          href="/ressources"
          className="mt-8 inline-block text-green-700"
        >
          Retour à la bibliothèque
        </Link>
      </main>
    );
  }

  if (!item) {
    return (
      <main className="min-h-screen bg-white px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">Contenu introuvable</h1>
        <p className="mt-4 text-gray-600">
          Ce contenu n'existe pas ou n'est plus publié.
        </p>
        <Link
          href="/ressources"
          className="mt-8 inline-block text-green-700"
        >
          Retour à la bibliothèque
        </Link>
      </main>
    );
  }

  const isPaid = item.access_level === "paid";

  return (
    <main className="min-h-screen bg-[#F4F7F3] px-6 py-16 text-[#101812] md:px-16">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/ressources"
          className="font-semibold text-green-700 hover:underline"
        >
          ← Retour à la bibliothèque
        </Link>

        <article className="mt-8 border border-gray-200 bg-white p-8 shadow-sm md:p-12">
          <p className="text-sm font-bold tracking-widest text-green-700">
            BIBLIOTHÈQUE TECHNIQUE YROBOT
          </p>

          <div className="mt-5">
            <span
              className={`inline-block px-3 py-1 text-xs font-bold ${
                isPaid
                  ? "bg-amber-100 text-amber-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              {isPaid ? "PAYANT" : "GRATUIT"}
            </span>
          </div>

          <h1 className="mt-5 break-words text-3xl font-bold md:text-5xl">
            {item.title}
          </h1>

          {item.category && (
            <p className="mt-4 text-sm font-semibold text-gray-500">
              Catégorie : {item.category}
            </p>
          )}

          <p className="mt-8 whitespace-pre-wrap text-lg leading-8 text-gray-600">
            {item.description ||
              "Ressource technique publiée sur Yrobot."}
          </p>

          {item.video_url && (
            <div className="mt-10 border-t border-gray-200 pt-8">
              <h2 className="text-xl font-bold">Vidéo associée</h2>

              <a
                href={item.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex bg-[#101812] px-6 py-4 font-semibold text-white hover:bg-green-700"
              >
                Regarder la vidéo YouTube
              </a>
            </div>
          )}

          <div className="mt-10 border-t border-gray-200 pt-8">
            <h2 className="text-xl font-bold">Fichier associé</h2>

            <p className="mt-3 text-gray-600">
              {isPaid
                ? `Produit numérique — ${item.price ?? 0} ${item.currency}`
                : "Ressource technique gratuite — téléchargement réservé aux membres connectés."}
            </p>

            <button
              type="button"
              onClick={downloadFile}
              disabled={!item.file_path || downloading}
              className="mt-5 bg-green-700 px-7 py-4 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
            >
              {downloading
                ? "Préparation du fichier..."
                : isPaid
                  ? "Accéder au produit"
                  : "Télécharger le fichier"}
            </button>

            {error && (
              <p className="mt-4 border border-red-200 bg-red-50 p-3 text-red-700">
                {error}
              </p>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
