
"use client";

import Link from "next/link";
import { useState } from "react";

type Course = {
  number: string;
  title: string;
  description: string;
  topics: string;
  url: string;
};

const automaticCourses: Course[] = [
  {
    number: "01",
    title: "Commande par retour d'état",
    description:
      "Étudier la représentation d'état d'un système mécanique à deux masses et trois ressorts, puis déterminer un gain de commande par retour d'état.",
    topics: "Représentation d'état · Calcul du gain · MATLAB/Simulink",
    url: "https://youtu.be/APOxSveu02g",
  },
  {
    number: "02",
    title: "Linéarisation et représentation d'état",
    description:
      "Construire la représentation d'état linéarisée d'un système multitechnologique associant notamment un moteur et une vanne papillon.",
    topics: "Point d'équilibre · Matrices A, B, C et D",
    url: "https://youtu.be/C--0w4SNcqU",
  },
  {
    number: "03",
    title: "Modélisation par Bond Graph",
    description:
      "Découvrir la modélisation énergétique des systèmes physiques, les éléments R, C et I, les sources et les jonctions à travers des exemples électriques et mécaniques.",
    topics: "Bond Graph · Éléments R, C, I · Jonctions",
    url: "https://youtu.be/qpat5B0yQfI",
  },
  {
    number: "04",
    title: "Systèmes non linéaires – Takagi-Sugeno",
    description:
      "Découvrir l'approximation des systèmes non linéaires par des modèles de Takagi-Sugeno et aborder leur analyse de stabilité.",
    topics: "Systèmes non linéaires · Modèles TS · Stabilité",
    url: "https://youtu.be/u0klZW97ECs",
  },
  {
    number: "05",
    title: "Modélisation et simulation avec MATLAB/Simulink",
    description:
      "Mettre en œuvre les équations d'un système dynamique dans MATLAB/Simulink et construire un modèle de simulation à partir de ses équations.",
    topics: "Équations dynamiques · Intégrateurs · Simulation",
    url: "https://youtu.be/NxWKfC4ASGg",
  },
  {
    number: "06",
    title: "Introduction aux processus aléatoires",
    description:
      "Aborder les variables aléatoires et les processus aléatoires, leurs caractéristiques statistiques et les notions d'espérance.",
    topics: "Variables aléatoires · Espérance · Statistiques",
    url: "https://youtu.be/EYvH4-u2asA",
  },
  {
    number: "07",
    title: "Bobinage d'un moteur électrique",
    description:
      "Découvrir le rebobinage d'un moteur de ventilateur, l'organisation des enroulements et le principe des différentes vitesses.",
    topics: "Moteur électrique · Enroulements · Trois vitesses",
    url: "https://youtu.be/9YPSdr0hNS0",
  },
];

const autocadCourses: Course[] = [
  {
    number: "01",
    title: "Formation complète AutoCAD A à Z",
    description:
      "Retrouver une formation organisée en playlist pour découvrir et approfondir l'utilisation d'AutoCAD.",
    topics: "AutoCAD · Formation progressive · Tutoriels",
    url: "https://youtube.com/playlist?list=PL1RLrRdDPhUKoReysTWAusng3CgROWBLg",
  },
  {
    number: "02",
    title: "Mise en page et cartouche AutoCAD",
    description:
      "Préparer une présentation technique, organiser une mise en page, réaliser un cartouche et découvrir une commande personnalisée en AutoLISP.",
    topics: "Présentation · Cartouche · Impression PDF · AutoLISP",
    url: "https://youtu.be/j3fsM_SlAGI",
  },
  {
    number: "03",
    title: "Modélisation 3D d'un conteneur",
    description:
      "Réaliser la modélisation tridimensionnelle d'un conteneur en construisant ses différentes formes et ses détails.",
    topics: "AutoCAD 3D · Solides · Conception",
    url: "https://youtu.be/Ri5NC-XrvxM",
  },
  {
    number: "04",
    title: "Modélisation 3D d'une pièce mécanique",
    description:
      "Passer d'un dessin technique coté à une pièce mécanique en trois dimensions à l'aide des outils de modélisation.",
    topics: "Dessin technique · Cotation · Modélisation 3D",
    url: "https://youtu.be/gfPGPK26bqQ",
  },
];

function CourseCard({ course }: { course: Course }) {
  return (
    <article className="flex h-full flex-col border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-lg">
      <span className="text-sm font-bold tracking-widest text-green-700">
        {course.number} / YROBOT ACADEMY
      </span>

      <h3 className="mt-5 text-2xl font-bold text-[#101812]">
        {course.title}
      </h3>

      <p className="mt-4 flex-1 leading-7 text-gray-600">
        {course.description}
      </p>

      <p className="mt-5 text-sm font-medium leading-6 text-gray-500">
        {course.topics}
      </p>

      <a
        href={course.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 inline-flex w-fit items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
      >
        Voir le tutoriel
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

export default function CoursPage() {
  const [activeTab, setActiveTab] = useState<"automatique" | "autocad">(
    "automatique"
  );

  return (
    <main className="min-h-screen bg-white text-[#101812]">
      {/* HERO */}
      <section className="bg-[#101812] px-6 py-24 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-green-500">
            YROBOT ACADEMY
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold md:text-7xl">
            Apprenez.
            <br />
            Pratiquez.
            <br />
            Progressez.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
            Des tutoriels techniques et des applications pratiques
            pour développer vos compétences en automatique,
            mécatronique et conception assistée par ordinateur.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="https://www.youtube.com/@EliakimYAROU/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-500"
            >
              Voir les vidéos →
            </a>

            <Link
              href="/services"
              className="border border-white/30 px-6 py-3 font-semibold text-white transition hover:border-green-500 hover:text-green-400"
            >
              Voir nos services →
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-16">
        <p className="text-sm font-bold tracking-[0.2em] text-green-700">
          APPRENDRE AVEC YROBOT
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Nos domaines de formation
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-gray-600">
          Retrouvez les contenus pédagogiques organisés par
          domaine, à partir des tutoriels et des réalisations
          disponibles sur la chaîne Yrobot.
        </p>
      </section>

      {/* ONGLETS DES DOMAINES */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-16">
        <div className="grid grid-cols-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("automatique")}
            className={`border-b-4 px-3 py-5 text-center text-sm font-bold transition md:text-lg ${
              activeTab === "automatique"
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

        {/* CONTENU AUTOMATIQUE */}
        {activeTab === "automatique" && (
          <div className="pt-12">
            <p className="text-sm font-bold tracking-widest text-green-700">
              DOMAINE 01
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Automatique et mécatronique
            </h2>

            <p className="mt-4 max-w-3xl leading-7 text-gray-600">
              Modélisation des systèmes, automatique, simulation numérique,
              robotique, machines électriques et méthodes de commande.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {automaticCourses.map((course) => (
                <CourseCard key={course.number} course={course} />
              ))}
            </div>
          </div>
        )}

        {/* CONTENU AUTOCAD */}
        {activeTab === "autocad" && (
          <div className="pt-12">
            <p className="text-sm font-bold tracking-widest text-green-700">
              DOMAINE 02
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              CAO 2D/3D – AutoCAD
            </h2>

            <p className="mt-4 max-w-3xl leading-7 text-gray-600">
              Dessin technique, conception mécanique, modélisation
              tridimensionnelle et réalisation de projets pratiques avec AutoCAD.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {autocadCourses.map((course) => (
                <CourseCard key={course.number} course={course} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* CHAÎNE YOUTUBE */}
      <section className="bg-[#101812] px-6 py-16 text-white md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-green-500">
              YROBOT SUR YOUTUBE
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Retrouvez tous les tutoriels.
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-300">
              Accédez aux vidéos, aux séries pédagogiques
              et aux playlists de la chaîne Yrobot.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@EliakimYAROU"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-green-600 px-7 py-4 font-semibold text-white transition hover:bg-green-500"
          >
            Visiter Yrobot →
          </a>
        </div>
      </section>
    </main>
  );
}
