
"use client";

import { useState } from "react";

type Resource = {
  number: string;
  title: string;
  description: string;
  formats: string[];
  fileName?: string;
  fileDescription?: string;
  download?: string;
};

const engineeringResources: Resource[] = [
  {
    number: "01",
    title: "Scripts MATLAB",
    description:
      "Scripts, fonctions et programmes pour les calculs numériques, la modélisation et l'analyse des systèmes.",
    formats: [".M", ".MAT", ".MLX"],
    fileName: "TP_1.m",
    fileDescription: "Script MATLAB — fichier source.",
    download: "/ressources/Matlab/TP_1.m",
  },
  {
    number: "02",
    title: "Modèles Simulink",
    description:
      "Modèles de simulation de systèmes dynamiques, schémas-blocs et systèmes de commande.",
    formats: [".SLX", ".MDL"],
  },
  {
    number: "03",
    title: "Modélisation et commande",
    description:
      "Fichiers associés à la modélisation, à l'analyse et à la commande des systèmes automatiques.",
    formats: [".M", ".SLX", ".MAT"],
  },
  {
    number: "04",
    title: "Données techniques",
    description:
      "Jeux de données, paramètres physiques et résultats numériques destinés aux simulations.",
    formats: [".CSV", ".TXT", ".MAT"],
  },
  {
    number: "05",
    title: "Électrotechnique",
    description:
      "Documents et fichiers techniques autour des moteurs électriques, circuits et systèmes électrotechniques.",
    formats: [".PDF", ".M", ".SLX"],
  },
  {
    number: "06",
    title: "Robotique et mécatronique",
    description:
      "Modèles et fichiers associés aux mécanismes, systèmes robotisés et applications mécatroniques.",
    formats: [".SLX", ".STEP", ".STL"],
  },
];

const cadResources: Resource[] = [
  {
    number: "01",
    title: "Pièces mécaniques 3D",
    description:
      "Modèles tridimensionnels de composants mécaniques réalisés dans le cadre d'exercices et de projets de conception.",
    formats: [".DWG", ".STEP", ".STL"],
  },
  {
    number: "02",
    title: "Assemblages mécaniques",
    description:
      "Ensembles de pièces et modèles destinés à l'étude et à la représentation de systèmes mécaniques.",
    formats: [".STEP", ".IGES", ".DWG"],
  },
  {
    number: "03",
    title: "Modèles aéronautiques",
    description:
      "Modèles 3D d'avions et de composants aéronautiques issus des travaux de conception.",
    formats: [".DWG", ".STEP", ".SAT", ".IGES"],
  },
  {
    number: "04",
    title: "Dessins techniques",
    description:
      "Plans de définition, vues orthogonales, cotations et documents de dessin industriel.",
    formats: [".DWG", ".DXF", ".PDF"],
  },
  {
    number: "05",
    title: "Mise en page et cartouches",
    description:
      "Documents de présentation technique et exemples de mise en page de plans.",
    formats: [".DWG", ".PDF"],
  },
  {
    number: "06",
    title: "Projets de conception 3D",
    description:
      "Fichiers associés aux réalisations AutoCAD : Boeing 747, Boeing 777 et autres projets de modélisation.",
    formats: [".DWG", ".STEP", ".SAT"],
  },
];

function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="flex h-full flex-col border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-lg">
      <p className="text-sm font-bold tracking-widest text-green-700">
        {resource.number} / RESSOURCE
      </p>

      <h3 className="mt-5 text-2xl font-bold text-[#101812]">
        {resource.title}
      </h3>

      <p className="mt-4 flex-1 leading-7 text-gray-600">
        {resource.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {resource.formats.map((format) => (
          <span
            key={format}
            className="border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-bold text-gray-600"
          >
            {format}
          </span>
        ))}
      </div>

      <div className="mt-7 border-t border-gray-100 pt-5">
        {resource.download ? (
          <>
            <p className="font-bold text-[#101812]">
              {resource.fileName}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {resource.fileDescription}
            </p>

            <a
              href={resource.download}
              download
              className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
            >
              Télécharger <span aria-hidden="true">↓</span>
            </a>
          </>
        ) : (
          <p className="text-sm font-semibold text-gray-400">
            Fichiers disponibles prochainement
          </p>
        )}
      </div>
    </article>
  );
}

export default function RessourcesPage() {
  const [activeTab, setActiveTab] = useState<
    "engineering" | "autocad"
  >("engineering");

  return (
    <main className="min-h-screen bg-white text-[#101812]">

      {/* BANDEAU DE PRÉSENTATION */}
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
            Retrouvez des fichiers techniques exploitables pour
            vos travaux de conception, de modélisation et de
            simulation numérique.
          </p>
        </div>
      </section>

      {/* BIBLIOTHÈQUE DE RESSOURCES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-16">

        <div className="mb-10">
          <p className="text-sm font-bold tracking-[0.2em] text-green-700">
            BIBLIOTHÈQUE
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Catégories de ressources
          </h2>

          <p className="mt-4 text-gray-600">
            Sélectionnez un domaine pour accéder aux fichiers correspondants.
          </p>
        </div>

        {/* ONGLETS */}
        <div className="grid grid-cols-2 border-b border-gray-200">
          <button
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

        {/* ONGLET AUTOMATIQUE */}
        {activeTab === "engineering" && (
          <div className="pt-12">
            <p className="text-sm font-bold tracking-widest text-green-700">
              DOMAINE 01
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              Automatique et mécatronique
            </h3>

            <p className="mt-4 max-w-3xl leading-7 text-gray-600">
              Scripts de calcul, modèles de simulation, données
              techniques et fichiers associés aux systèmes
              automatiques et mécatroniques.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {engineeringResources.map((resource) => (
                <ResourceCard key={resource.number} resource={resource} />
              ))}
            </div>
          </div>
        )}

        {/* ONGLET AUTOCAD */}
        {activeTab === "autocad" && (
          <div className="pt-12">
            <p className="text-sm font-bold tracking-widest text-green-700">
              DOMAINE 02
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              CAO 2D/3D – AutoCAD
            </h3>

            <p className="mt-4 max-w-3xl leading-7 text-gray-600">
              Pièces mécaniques, assemblages, modèles aéronautiques,
              dessins techniques et fichiers de conception.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cadResources.map((resource) => (
                <ResourceCard key={resource.number} resource={resource} />
              ))}
            </div>
          </div>
        )}

      </section>

      {/* CONTACT ET SERVICES */}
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
