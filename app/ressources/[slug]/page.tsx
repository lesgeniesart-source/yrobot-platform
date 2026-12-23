
"use client";

import { Suspense, useEffect, useState } from "react";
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

function ResourceDetailContent() {
  const params = useParams<{ slug: string }>();

  const [item, setItem] = useState<DigitalItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [buying, setBuying] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasPurchased, setHasPurchased] = useState(false);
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
        const currentItem = data as DigitalItem;
        setItem(currentItem);

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const { data: admin, error: adminError } = await supabase
            .from("admin_users")
            .select("user_id")
            .eq("user_id", user.id)
            .maybeSingle();

          if (!adminError) {
            setIsAdmin(Boolean(admin));
          }

          if (currentItem.access_level === "paid") {
            const { data: purchase, error: purchaseError } =
              await supabase
                .from("digital_purchases")
                .select("id")
                .eq("user_id", user.id)
                .eq("item_id", currentItem.id)
                .eq("status", "paid")
                .maybeSingle();

            if (!purchaseError) {
              setHasPurchased(Boolean(purchase));
            }
          }
        }
      }

      setLoading(false);
    }

    if (params.slug) {
      loadItem();
    }
  }, [params.slug]);

  // 1. Acheter un produit avec Stripe
  async function buyProduct() {
    if (!item || buying) return;

    setError("");
    setBuying(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw new Error(sessionError.message);
      }

      if (!session) {
        window.location.href = "/communaute/connexion";
        return;
      }

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          itemId: item.id,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Impossible de lancer le paiement."
        );
      }

      if (!result.url) {
        throw new Error("Lien de paiement Stripe introuvable.");
      }

      window.location.href = result.url;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue pendant le paiement."
      );

      setBuying(false);
    }
  }

  // 2. Télécharger le fichier via la route sécurisée
  async function downloadFile() {
    if (!item?.file_path || downloading) return;

    setError("");
    setDownloading(true);

    try {
      // Récupérer la session utilisateur
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw new Error(sessionError.message);
      }

      // Vérifier la connexion
      if (!session) {
        window.location.href = "/communaute/connexion";
        return;
      }

      // Appeler la route sécurisée du serveur
      const response = await fetch(
        `/api/digital-download?id=${encodeURIComponent(item.id)}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        }
      );

      const result = await response.json();

      // Vérifier la réponse du serveur
      if (!response.ok) {
        throw new Error(
          result.error ||
            "Impossible de télécharger cette ressource."
        );
      }

      if (!result.url) {
        throw new Error(
          "Le lien de téléchargement est introuvable."
        );
      }

      // Rediriger vers le lien temporaire sécurisé
      window.location.href = result.url;

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue pendant le téléchargement."
      );
    } finally {
      setDownloading(false);
    }
  }

  // 3. Chargement
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Chargement du contenu...
      </main>
    );
  }

  // 4. Erreur de chargement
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

  // 5. Contenu introuvable
  if (!item) {
    return (
      <main className="min-h-screen bg-white px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">
          Contenu introuvable
        </h1>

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
  const canDownload = !isPaid || isAdmin || hasPurchased;

  // 6. Affichage de la ressource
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
              <h2 className="text-xl font-bold">
                Vidéo associée
              </h2>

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

            <h2 className="text-xl font-bold">
              Fichier associé
            </h2>

            <p className="mt-3 text-gray-600">
              {isPaid
                ? `Produit numérique — ${item.price ?? 0} ${item.currency}`
                : "Ressource technique gratuite — téléchargement réservé aux membres connectés."}
            </p>

            {/* Bouton d'achat */}
            {isPaid && !canDownload && (
              <button
                type="button"
                onClick={buyProduct}
                disabled={buying}
                className="mt-5 bg-amber-600 px-7 py-4 font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
              >
                {buying
                  ? "Redirection vers Stripe..."
                  : `Acheter — ${item.price ?? 0} ${item.currency}`}
              </button>
            )}

            {/* Bouton de téléchargement */}
            {canDownload && (
              <button
                type="button"
                onClick={downloadFile}
                disabled={!item.file_path || downloading}
                className="mt-5 bg-green-700 px-7 py-4 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
              >
                {downloading
                  ? "Préparation du fichier..."
                  : "Télécharger le fichier"}
              </button>
            )}

            {/* Confirmation d'achat */}
            {isPaid && hasPurchased && (
              <p className="mt-4 text-sm font-semibold text-green-700">
                Achat confirmé : tu as accès à ce produit.
              </p>
            )}

            {/* Message d'erreur */}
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

export default function ResourceDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center">
          Chargement du contenu...
        </main>
      }
    >
      <ResourceDetailContent />
    </Suspense>
  );
}
