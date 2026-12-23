
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type DigitalItem = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  item_type: "resource" | "product";
  category: string | null;
  access_level: "account" | "paid";
  price: number | null;
  currency: string;
  video_url: string | null;
};

type Domain = "engineering" | "autocad";

function getDomain(category: string | null): Domain {
  const value = (category ?? "").toLowerCase();

  if (
    value.includes("autocad") ||
    value.includes("cao") ||
    value.includes("dessin technique")
  ) {
    return "autocad";
  }

  return "engineering";
}

function ResourceCard({ item }: { item: DigitalItem }) {
  const isPaid = item.access_level === "paid";

  return (
    <article className="flex h-full flex-col border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-bold tracking-widest text-green-700">
          {item.category || "RESSOURCE NUMÉRIQUE"}
        </span>

        <span
          className={`px-3 py-1 text-xs font-bold ${
            isPaid
              ? "bg-amber-100 text-amber-800"
              : "bg-green-100 text-green-800"
          }`}
        >
          {isPaid ? "PAYANT" : "GRATUIT"}
        </span>
      </div>

      <h3 className="mt-5 break-words text-2xl font-bold text-[#101812]">
        {item.title}
      </h3>

      <p className="mt-4 flex-1 leading-7 text-gray-600">
        {item.description || "Contenu numérique disponible sur Yrobot."}
      </p>

      <div className="mt-7 border-t border-gray-100 pt-5">
        {isPaid ? (
          <p className="text-xl font-bold text-[#101812]">
            {item.price !== null
              ? `${Number(item.price).toFixed(2)} ${item.currency}`
              : "Prix indisponible"}
          </p>
        ) : (
          <p className="text-lg font-bold text-green-700">
            Accès gratuit
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={`/ressources/${item.slug}`}
            className="inline-flex bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            {isPaid ? "Voir le produit" : "Voir le contenu"}
          </Link>

          {item.video_url && (
            <a
              href={item.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex border border-gray-300 px-5 py-3 font-semibold transition hover:border-green-700 hover:text-green-700"
            >
              Voir la vidéo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function RessourcesPage() {
  const [activeTab, setActiveTab] = useState<Domain>("engineering");
  const [items, setItems] = useState<DigitalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadItems() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("digital_items")
        .select(
          "id, slug, title, description, item_type, category, access_level, price, currency, video_url"
        )
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setItems((data ?? []) as DigitalItem[]);
      }

      setLoading(false);
    }

    loadItems();
  }, []);

  const filteredItems = items.filter(
    (item) => getDomain(item.category) === activeTab
  );

  return (
    <main className="min-h-screen bg-white text-[#101812]">
      <section className="bg-[#101812] px-6 py-24 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-green-500">
            BIBLIOTHÈQUE TECHNIQUE YROBOT
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Des fichiers.
            <br />
            Des modèles.
            <br />
            Des outils pour concevoir.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
            Retrouvez des ressources techniques et des produits
            numériques pour vos travaux de conception, de
            modélisation et de simulation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-16">
        <div className="mb-10">
          <p className="text-sm font-bold tracking-[0.2em] text-green-700">
            BIBLIOTHÈQUE
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Ressources et produits numériques
          </h2>

          <p className="mt-4 text-gray-600">
            Retrouvez ici tous les contenus publiés sur Yrobot.
          </p>
        </div>

        <div className="grid grid-cols-2 border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveTab("engineering")}
            className={`border-b-4 px-3 py-5 text-center text-sm font-bold transition md:text-lg ${
              activeTab === "engineering"
                ? "border-green-600 text-green-700"
                : "border-transparent text-gray-500 hover:text-green-700"
            }`}
          >
            Automatique et mécatronique
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("autocad")}
            className={`border-b-4 px-3 py-5 text-center text-sm font-bold transition md:text-lg ${
              activeTab === "autocad"
                ? "border-green-600 text-green-700"
                : "border-transparent text-gray-500 hover:text-green-700"
            }`}
          >
            2D/3D AutoCAD
          </button>
        </div>

        <div className="pt-12">
          <p className="text-sm font-bold tracking-widest text-green-700">
            {activeTab === "engineering" ? "DOMAINE 01" : "DOMAINE 02"}
          </p>

          <h3 className="mt-3 text-3xl font-bold">
            {activeTab === "engineering"
              ? "Automatique et mécatronique"
              : "CAO 2D/3D – AutoCAD"}
          </h3>

          <p className="mt-4 max-w-3xl leading-7 text-gray-600">
            {activeTab === "engineering"
              ? "Scripts de calcul, modèles de simulation, données techniques et fichiers associés aux systèmes automatiques et mécatroniques."
              : "Pièces mécaniques, assemblages, modèles aéronautiques, dessins techniques et fichiers de conception."}
          </p>

          {loading ? (
            <p className="mt-10 text-gray-500">
              Chargement des contenus...
            </p>
          ) : error ? (
            <p className="mt-10 border border-red-200 bg-red-50 p-5 text-red-700">
              Erreur de chargement : {error}
            </p>
          ) : filteredItems.length === 0 ? (
            <p className="mt-10 text-gray-500">
              Aucun contenu publié dans cette catégorie pour le moment.
            </p>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <ResourceCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-[#F7F8F6] px-6 py-20 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-green-700">
              BESOIN D'UN FICHIER ?
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Vous recherchez un fichier particulier ?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              Contactez Yrobot pour une demande de modèle CAO,
              de fichier MATLAB ou de simulation Simulink.
            </p>
          </div>

          <a
            href="/services"
            className="inline-flex w-fit shrink-0 bg-[#101812] px-7 py-4 font-semibold text-white transition hover:bg-green-700"
          >
            Découvrir nos services →
          </a>
        </div>
      </section>
    </main>
  );
}
