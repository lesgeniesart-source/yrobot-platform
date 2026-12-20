
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Product = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: string | null;
  price: number | null;
  currency: string;
  video_url: string | null;
};

export default function ProduitsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase
        .from("digital_items")
        .select(
          "id, slug, title, description, category, price, currency, video_url"
        )
        .eq("item_type", "product")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setProducts((data ?? []) as Product[]);
      }

      setLoading(false);
    }

    loadProducts();
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#101812]">
      <section className="bg-[#101812] px-6 py-24 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-green-500">
            BOUTIQUE NUMÉRIQUE YROBOT
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold md:text-7xl">
            Des outils pour
            <br />
            aller plus loin.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
            Découvrez les ressources et produits numériques conçus
            pour accompagner vos projets techniques et votre apprentissage.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-16">
        <p className="text-sm font-bold tracking-widest text-green-700">
          CATALOGUE
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Nos produits numériques
        </h2>

        {loading ? (
          <p className="mt-10 text-gray-500">Chargement des produits...</p>
        ) : error ? (
          <p className="mt-10 border border-red-200 bg-red-50 p-5 text-red-700">
            Erreur : {error}
          </p>
        ) : products.length === 0 ? (
          <p className="mt-10 text-gray-500">
            Aucun produit publié pour le moment.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="flex flex-col border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-green-600 hover:shadow-lg"
              >
                <p className="text-sm font-bold tracking-widest text-green-700">
                  {product.category || "PRODUIT NUMÉRIQUE"}
                </p>

                <h3 className="mt-5 break-words text-2xl font-bold">
                  {product.title}
                </h3>

                <p className="mt-4 flex-1 leading-7 text-gray-600">
                  {product.description ||
                    "Produit numérique disponible sur Yrobot."}
                </p>

                <p className="mt-7 border-t border-gray-100 pt-5 text-xl font-bold">
                  {product.price !== null
                    ? `${product.price} ${product.currency}`
                    : "Prix sur demande"}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/ressources/${product.slug}`}
                    className="inline-flex bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
                  >
                    Voir le produit
                  </Link>

                  {product.video_url && (
                    <a
                      href={product.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex border border-gray-300 px-5 py-3 font-semibold hover:border-green-700 hover:text-green-700"
                    >
                      Voir la vidéo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
