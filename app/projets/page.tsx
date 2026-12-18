
"use client";

import { useState } from "react";

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  tools: string[];
  status: string;
};

const engineeringProjects: Project[] = [
  {
    number: "01",
    category: "AUTOMATIQUE",
    title: "Système de freinage ABS",
    description:
      "Modélisation dynamique du système de freinage, étude du comportement du pneumatique avec le modèle de Pacejka et conception d'une commande ABS.",
    tools: ["MATLAB", "Simulink", "Pacejka", "PID"],
    status: "Modélisation, linéarisation et simulation",
  },
  {
    number: "02",
    category: "AÉRONAUTIQUE",
    title: "Simulateur de vol 6 degrés de liberté",
    description:
      "Développement d'un modèle de dynamique du vol intégrant les mouvements longitudinaux, latéraux et directionnels d'un aéronef.",
    tools: ["MATLAB", "Simulink", "Simscape"],
    status: "En développement",
  },
  {
    number: "03",
    category: "MÉCATRONIQUE",
    title: "Modélisation d'un moteur électrique",
    description:
      "Identification des paramètres, établissement du modèle mathématique et simulation du comportement dynamique d'un moteur à courant continu.",
    tools: ["MATLAB", "Simulink"],
    status: "Modélisation et commande",
  },
  {
    number: "04",
    category: "ROBOTIQUE",
    title: "Robot mobile autonome",
    description:
      "Étude d'un robot mobile QBot 3 capable de suivre le contour d'un environnement à l'aide d'une caméra de profondeur.",
    tools: ["QBot 3", "MATLAB", "Depth Camera"],
    status: "Projet technique",
  },
  {
    number: "05",
    category: "COMMANDE AVANCÉE",
    title: "Commande H∞",
    description:
      "Étude d'une architecture de commande intégrant un contrôleur H∞, une estimation des perturbations et une allocation de commande.",
    tools: ["MATLAB", "Simulink", "H∞"],
    status: "Étude et simulation",
  },
  {
    number: "06",
    category: "COMMANDE ROBUSTE",
    title: "Méthode CRONE",
    description:
      "Présentation des principes de la commande robuste d'ordre non entier et de ses trois générations.",
    tools: ["Commande CRONE", "Automatique"],
    status: "Étude théorique",
  },
  {
    number: "07",
    category: "MÉCANIQUE ET COMMANDE",
    title: "Suspension active",
    description:
      "Étude de la dynamique d'une suspension automobile, des excitations de la route et de l'action d'un système de commande.",
    tools: ["MATLAB", "Simulink", "Dynamique véhicule"],
    status: "Modélisation et simulation",
  },
  {
    number: "08",
    category: "MÉCATRONIQUE",
    title: "Pont roulant – Commande PDC",
    description:
      "Modélisation d'un pont roulant par approche Takagi-Sugeno et synthèse d'une commande PDC pour le suivi de position.",
    tools: ["MATLAB", "LMI", "PDC", "Takagi-Sugeno"],
    status: "Étude et simulation",
  },
];

const cadProjects: Project[] = [
  {
    number: "01",
    category: "AÉRONAUTIQUE",
    title: "Modélisation 3D du Boeing 747",
    description:
      "Conception tridimensionnelle d'un avion Boeing 747 sous AutoCAD.",
    tools: ["AutoCAD", "Modélisation 3D"],
    status: "Projet de conception",
  },
  {
    number: "02",
    category: "AÉRONAUTIQUE",
    title: "Modélisation 3D du Boeing 777",
    description:
      "Travail de conception et de modélisation tridimensionnelle d'un avion de ligne.",
    tools: ["AutoCAD", "Modélisation 3D"],
    status: "Projet de conception",
  },
  {
    number: "03",
    category: "AÉRONAUTIQUE",
    title: "Modélisation du Cessna 172",
    description:
      "Modélisation tridimensionnelle d'un avion Cessna 172 et visualisation de son assemblage mécanique dans un environnement multibody.",
    tools: ["AutoCAD", "Simscape Multibody"],
    status: "Modélisation et simulation",
  },
  {
    number: "04",
    category: "ROBOTIQUE",
    title: "Conception d'un drone",
    description:
      "Travail de conception et de visualisation d'un drone dans le cadre d'un projet de système embarqué.",
    tools: ["AutoCAD", "Modélisation 3D"],
    status: "Projet technique",
  },
  {
    number: "05",
    category: "DESSIN TECHNIQUE",
    title: "Dessins techniques et cotation",
    description:
      "Réalisation de dessins industriels, vues orthogonales, cotations et représentation de pièces mécaniques.",
    tools: ["AutoCAD", "Dessin 2D"],
    status: "Réalisations techniques",
  },
  {
    number: "06",
    category: "CONCEPTION MÉCANIQUE",
    title: "Pièces et assemblages mécaniques",
    description:
      "Conception de pièces mécaniques et représentation de leurs formes et assemblages en trois dimensions.",
    tools: ["AutoCAD", "Modélisation 3D"],
    status: "Réalisations techniques",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-green-700">
          {project.number}
        </span>

        <span className="text-right text-xs font-semibold tracking-wider text-gray-400">
          {project.category}
        </span>
      </div>

      <h3 className="mt-7 text-2xl font-bold text-[#101812]">
        {project.title}
      </h3>

      <p className="mt-4 flex-1 leading-7 text-gray-600">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <span
            key={tool}
            className="bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700"
          >
            {tool}
          </span>
        ))}
      </div>

      <p className="mt-7 border-t border-gray-100 pt-5 text-sm font-semibold text-gray-500">
        {project.status}
      </p>
    </article>
  );
}

export default function ProjetsPage() {
  const [activeTab, setActiveTab] = useState<
    "engineering" | "autocad"
  >("engineering");

  const displayedProjects =
    activeTab === "engineering"
      ? engineeringProjects
      : cadProjects;

  return (
    <main className="min-h-screen bg-white text-[#101812]">

      {/* BANDEAU DE PRÉSENTATION */}
      <section className="bg-[#101812] px-6 py-24 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-green-500">
            LABORATOIRE YROBOT
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold md:text-7xl">
            Des idées transformées
            <br />
            en systèmes réels.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
            Découvrez les travaux de conception, de modélisation
            et de simulation réalisés dans les domaines de
            l'ingénierie des systèmes et de la CAO.
          </p>
        </div>
      </section>

      {/* PROJETS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-16">

        <div className="mb-10">
          <p className="font-bold tracking-widest text-green-700">
            NOS RÉALISATIONS
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Projets techniques
          </h2>

          <p className="mt-4 text-gray-600">
            Explorez les projets par domaine d'ingénierie.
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

        {/* TITRE DU DOMAINE */}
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
              ? "Modélisation dynamique, simulation numérique, robotique et conception de lois de commande."
              : "Conception de pièces, modélisation tridimensionnelle, assemblages et dessin technique."}
          </p>
        </div>

        {/* CARTES DES PROJETS */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

      </section>

    </main>
  );
}
