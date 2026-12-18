"use client";

import Link from "next/link";
import { useState } from "react";
const youtubeSearch = "https://www.youtube.com/results?search_query=";

const automaticCourses = [
  {
    number: "01",
    title: "Initiation à l'automatique",
    description:
      "Découvrir les systèmes automatisés, les boucles ouvertes et fermées, la modélisation et les principes fondamentaux de la commande.",
    topics: "Systèmes automatisés · Boucles · Modélisation",
    query: "Yrobot initiation automatique",
  },
  {
    number: "02",
    title: "Représentation d'état et linéarisation",
    description:
      "Apprendre à établir une représentation d'état, linéariser un système non linéaire et exploiter les modèles obtenus.",
    topics: "Matrices A B C D · Linéarisation · MATLAB",
    query: "Yrobot représentation état linéarisation",
  },
  {
    number: "03",
    title: "Modélisation par Bond Graph",
    description:
      "Comprendre la modélisation énergétique des systèmes physiques et construire des modèles Bond Graph avec Simulink.",
    topics: "Bond Graph · Modélisation · Simulink",
    query: "Yrobot modélisation Bond Graph",
  },
  {
    number: "04",
    title: "Systèmes non linéaires et Takagi-Sugeno",
    description:
      "Étudier la modélisation des systèmes non linéaires et leur représentation à partir de modèles locaux Takagi-Sugeno.",
    topics: "Non-linéarité · Takagi-Sugeno · Modèles TS",
    query: "Yrobot système non linéaire Takagi Sugeno",
  },
  {
    number: "05",
    title: "MATLAB et Simulink",
    description:
      "Modéliser des systèmes dynamiques, exploiter les outils MATLAB et construire des simulations sous Simulink.",
    topics: "MATLAB · Simulink · Simulation",
    query: "Yrobot MATLAB Simulink modélisation système dynamique",
  },
  {
    number: "06",
    title: "Processus aléatoires",
    description:
      "Découvrir les processus aléatoires, leurs propriétés statistiques et les notions fondamentales associées.",
    topics: "Variables aléatoires · Moments · Autocorrélation",
    query: "Yrobot processus aléatoires",
  },
  {
    number: "07",
    title: "Machines électriques et électrotechnique",
    description:
      "Comprendre les moteurs électriques, les circuits de commande et les composants utilisés dans les installations industrielles.",
    topics: "Moteurs · Contacteurs · Schémas électriques",
    query: "Yrobot moteurs électriques contacteurs schémas électriques",
  },
];

const autocadCourses = [
  {
    number: "01",
    title: "Formation complète AutoCAD",
    description:
      "Une formation progressive pour prendre en main AutoCAD et découvrir les commandes essentielles du dessin technique.",
    topics: "Interface · Commandes · Exercices",
    query: "Yrobot formation complète AutoCAD",
  },
  {
    number: "02",
    title: "Dessin technique 2D",
    description:
      "Réaliser des dessins techniques, exploiter les outils de dessin et de modification et construire des plans précis.",
    topics: "Dessin 2D · Cotation · Exercices",
    query: "Yrobot exercices AutoCAD dessin technique 2D",
  },
  {
    number: "03",
    title: "Mise en page et cartouche",
    description:
      "Préparer des documents techniques, organiser les présentations et réaliser une mise en page avec cartouche.",
    topics: "Présentation · Cartouche · Impression",
    query: "Yrobot mise en page cartouche AutoCAD",
  },
  {
    number: "04",
    title: "Modélisation 3D",
    description:
      "Créer des pièces et des objets tridimensionnels à partir des outils de modélisation d'AutoCAD.",
    topics: "Solides 3D · Modélisation · Assemblages",
    query: "Yrobot modélisation 3D AutoCAD",
  },
  {
    number: "05",
    title: "Exercices pratiques AutoCAD",
    description:
      "S'entraîner avec des exercices progressifs de dessin technique et de modélisation à partir de pièces mécaniques.",
    topics: "Exercices · Pièces mécaniques · Applications",
    query: "Yrobot meilleurs exercices AutoCAD débutant",
  },
  {
    number: "06",
    title: "Projets de conception 3D",
    description:
      "Découvrir des réalisations concrètes en conception 3D, notamment la modélisation d'un Boeing 747 et d'un conteneur.",
    topics: "Boeing 747 · Conteneur · Conception 3D",
    query: "Yrobot Boeing 747 AutoCAD conteneur 3D",
  },
  {
    number: "07",
    title: "AutoLISP et automatisation",
    description:
      "Découvrir AutoLISP et les possibilités d'automatisation de certaines opérations dans AutoCAD.",
    topics: "AutoLISP · Scripts · Automatisation",
    query: "Yrobot AutoLISP AutoCAD",
  },
];

type Course = {
  number: string;
  title: string;
  description: string;
  topics: string;
  query: string;
};

function CourseCard({
  course,
}: {
  course: Course;
}) {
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
        href={`${youtubeSearch}${encodeURIComponent(
          `${course.query} EliakimYAROU`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 inline-flex w-fit items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
      >
        Voir les tutoriels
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

        {/* BOUTONS DES ONGLETS */}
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
