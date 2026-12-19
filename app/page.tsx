 "use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

type ShowcaseTab = "automatique" | "conception";

export default function Home() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("automatique");

  return (
    <main className="bg-white text-[#101812]">
      {/* HERO */}
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#101812] px-6 py-24 text-white md:min-h-[700px] md:px-16">
        <Image
          src="/images/yrobot-hero.png"
          alt="Robotique et ingénierie"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07100C] via-[#07100C]/90 to-[#07100C]/15" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-green-600 md:text-sm">
              <span className="h-[2px] w-10 bg-green-600" />
              Science · Engineering · Technology
            </p>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">
              Comprendre les systèmes.
              <span className="mt-2 block text-green-600">
                Les voir fonctionner.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
              Yrobot explore les sciences de l’ingénieur à travers des
              phénomènes physiques, des modèles mathématiques, des simulations
              numériques et des applications concrètes en automatique,
              robotique et conception mécanique.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/cours"
                className="inline-flex items-center bg-green-700 px-7 py-4 font-semibold text-white transition hover:bg-green-800"
              >
                Consulter les cours
              </Link>
              <Link
                href="/ressources"
                className="inline-flex items-center border border-white/60 px-7 py-4 font-semibold text-white transition hover:border-green-600 hover:text-green-600"
              >
                Accéder aux ressources
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-black/10" />
      </section>

      {/* INTRODUCTION ET ONGLETS */}
      <section className="bg-white px-6 py-20 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-green-700">
            Explorer les sciences de l’ingénieur
          </p>
          <h2 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            De la théorie aux systèmes réels.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Observer un système, comprendre son modèle, analyser son
            comportement et découvrir comment l’ingénieur agit sur lui :
            c’est l’approche présentée sur Yrobot.
          </p>

          {/* Les onglets changent le contenu sans faire défiler la page */}
          <div className="mt-12 flex flex-wrap gap-8 border-b border-gray-200">
            <button
              type="button"
              onClick={() => setActiveTab("automatique")}
              aria-pressed={activeTab === "automatique"}
              className={`border-b-2 px-1 pb-4 text-base font-semibold transition ${
                activeTab === "automatique"
                  ? "border-green-700 text-green-800"
                  : "border-transparent text-gray-500 hover:text-green-800"
              }`}
            >
              Automatique
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("conception")}
              aria-pressed={activeTab === "conception"}
              className={`border-b-2 px-1 pb-4 text-base font-semibold transition ${
                activeTab === "conception"
                  ? "border-green-700 text-green-800"
                  : "border-transparent text-gray-500 hover:text-green-800"
              }`}
            >
              2D 3D AutoCAD
            </button>
          </div>

          
          {/* CONTENU AUTOMATIQUE */}
          {activeTab === "automatique" && (
            <div className="pt-12">
              <div className="mb-12 max-w-4xl">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-green-700">
                  Ingénierie · Modélisation · Simulation
                </p>
                <h3 className="text-3xl font-bold md:text-5xl">
                  Modéliser, analyser et commander.
                </h3>
                <p className="mt-5 max-w-3xl leading-8 text-gray-600">
                  Des systèmes dynamiques aux commandes avancées, découvrez
                  comment les outils de l’automatique permettent de décrire,
                  prévoir et maîtriser le comportement des systèmes.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">

                {/* PROJET 01 : SUSPENSION ACTIVE */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <Image
                      src="/images/suspension-active.png"
                      alt="Modèle Simulink d'une suspension active automobile"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 01
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Mécatronique automobile
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      La suspension active
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Comment améliorer le confort des passagers et la tenue
                      de route d'un véhicule ? Ce projet porte sur la
                      modélisation dynamique d'une suspension active et l'étude
                      de son comportement sous l'effet des sollicitations
                      de la route. Il met en évidence le rôle de l'actionneur
                      et de la commande dans la maîtrise des mouvements
                      de la suspension.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        Dynamique du véhicule · Modélisation · Actionneurs · Commande
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 02 : BRAS ROBOTISE */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <video
                      src="/videos/bras-robotique.mp4"
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="h-full w-full object-contain p-3"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 02
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Robotique et mécatronique
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Le bras robotisé
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Comment décrire et programmer le mouvement d'un bras
                      robotisé ? Cette démonstration présente l'organisation
                      des articulations, les repères géométriques et l'étude
                      de la cinématique du robot. Elle permet de visualiser
                      le mouvement de ses articulations et le déplacement
                      de son effecteur.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        Robotique · Cinématique directe et inverse · Trajectoires
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 03 : COMMANDE H INFINI */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <Image
                      src="/images/commande-hinfini_.png"
                      alt="Architecture de commande H infini sous Simulink avec estimation des perturbations"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 03
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Automatique · Commande robuste
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      La commande H∞
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Comment maintenir les performances d'un système en
                      présence de perturbations et d'incertitudes ?
                      Ce travail présente une architecture de commande
                      intégrant un contrôleur, un estimateur de perturbations,
                      un répartiteur et des modèles du système. L'étude porte
                      sur la robustesse de la commande et l'analyse des
                      réponses du système.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        Commande H∞ · Robustesse · Perturbations · MATLAB/Simulink
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 04 : FREINAGE ABS */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <Image
                      src="/images/systeme-abs.png"
                      alt="Schéma Simulink du système de freinage ABS"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 04
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Automobile · Automatique
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Le système de freinage ABS
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Comment éviter le blocage des roues pendant un freinage ?
                      Ce projet étudie la dynamique longitudinale du véhicule,
                      le comportement du pneumatique à travers le modèle
                      de Pacejka et l'évolution du glissement de la roue.
                      La conception d'un correcteur PID permet d'étudier
                      la régulation du freinage autour d'un point de
                      fonctionnement optimal.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        Dynamique véhicule · Modèle de Pacejka · Linéarisation · PID
                      </p>
                      <p className="mt-2 text-xs text-gray-500">
                        MATLAB · Simulink
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 05 : COMMANDE CRONE */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <Image
                      src="/images/commande-crone.png"
                      alt="Illustration des trois générations de la commande CRONE"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 05
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Automatique · Commande avancée
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Les trois générations de la commande CRONE
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Comment concevoir des correcteurs robustes à partir
                      d'une approche fréquentielle ? Cette présentation
                      introduit la méthode CRONE (Commande Robuste d'Ordre
                      Non Entier), ses principes et l'évolution de ses trois
                      générations. Elle permet de découvrir les concepts
                      fondamentaux de cette méthode de commande robuste.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        CRONE · Ordre non entier · Analyse fréquentielle · Robustesse
                      </p>
                    </div>
                  </div>
                </article>

              </div>
            </div>
          )}


          
          {/* CONTENU 2D 3D AUTOCAD */}
          {activeTab === "conception" && (
            <div className="pt-12">
              <div className="mb-12 max-w-4xl">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-green-700">
                  Conception · Dessin technique · Modélisation
                </p>
                <h3 className="text-3xl font-bold md:text-5xl">
                  Du dessin technique aux modèles 3D.
                </h3>
                <p className="mt-5 max-w-3xl leading-8 text-gray-600">
                  Découvrez des réalisations conçues sur AutoCAD, de la
                  représentation technique 2D à la modélisation
                  tridimensionnelle de systèmes mécaniques et aéronautiques.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">

                {/* PROJET 01 : BOEING 747 */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <video
                      src="/videos/boeing-747.mp4"
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="h-full w-full object-contain p-3"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 01
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Aéronautique · Modélisation 3D
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Modélisation du Boeing 747
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Reconstruction en trois dimensions d'un avion
                      emblématique à partir de ses formes et de ses
                      proportions. Le travail met en valeur la construction
                      géométrique, la précision du dessin et l'organisation
                      d'un modèle 3D complexe dans AutoCAD.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        AutoCAD · Modélisation 3D · Aéronautique
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 02 : BOEING 777 */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <video
                      src="/videos/boeing-777.mp4"
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="h-full w-full object-contain p-3"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 02
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Aéronautique · Dessin et conception
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Modélisation du Boeing 777
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Un travail de modélisation aéronautique permettant
                      d'explorer les proportions d'un avion, ses grandes
                      formes géométriques et les méthodes de construction
                      d'un modèle tridimensionnel sous AutoCAD.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        AutoCAD · Géométrie 3D · Conception aéronautique
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 03 : DESSIN TECHNIQUE */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <Image
                      src="/images/autocad-dessin-mise-en-page.png"
                      alt="Dessin technique et mise en page réalisés sur AutoCAD"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 03
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Dessin technique · Documentation
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Dessins 2D et mises en page
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Réalisation de dessins techniques, cotation,
                      organisation des calques, préparation des feuilles
                      et mise en page de plans destinés à être lus
                      et exploités.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        AutoCAD · Plans 2D · Cotation · Présentation technique
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 04 : CESSNA 172 */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <video
                      src="/videos/AnimCessnaMultibody.mp4"
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="h-full w-full object-contain p-3"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 04
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Aéronautique · Simulation mécanique
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Modélisation du Cessna 172
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Modélisation tridimensionnelle d'un avion Cessna 172
                      et visualisation de son assemblage mécanique dans
                      un environnement de simulation multibody.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        Cessna 172 · Modélisation 3D · Simscape Multibody
                      </p>
                    </div>
                  </div>
                </article>

                {/* PROJET 05 : DRONE */}
                <article className="group overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden bg-[#F4F7F3]">
                    <video
                      src="/videos/drone.mp4"
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="h-full w-full object-contain p-3"
                    />
                    <span className="absolute left-4 top-4 bg-[#101812] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Projet 05
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Aéronautique · Conception 3D
                    </p>
                    <h4 className="mt-3 text-2xl font-bold">
                      Modélisation d'un drone
                    </h4>
                    <p className="mt-4 leading-7 text-gray-600">
                      Conception tridimensionnelle d'un drone à quatre
                      rotors. Cette réalisation présente la modélisation
                      de sa structure et de ses différents éléments
                      mécaniques sous AutoCAD.
                    </p>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <p className="text-xs font-semibold leading-6 text-gray-500">
                        AutoCAD · Modélisation 3D · Assemblage mécanique · Drone
                      </p>
                    </div>
                  </div>
                </article>

              </div>

              {/* AUTRES REALISATIONS */}
              <div className="mt-14 border-t border-gray-200 pt-10">
                <h4 className="mb-6 text-2xl font-bold">
                  Autres réalisations
                </h4>
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="border border-gray-200 p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                      Modélisation
                    </p>
                    <h4 className="mt-3 text-xl font-bold">
                      Pièces mécaniques
                    </h4>
                    <p className="mt-3 leading-7 text-gray-600">
                      Création de formes, volumes et composants à partir
                      de contraintes géométriques.
                    </p>
                  </div>
                  <div className="border border-gray-200 p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                      Assemblage
                    </p>
                    <h4 className="mt-3 text-xl font-bold">
                      Ensembles techniques
                    </h4>
                    <p className="mt-3 leading-7 text-gray-600">
                      Organisation des éléments et représentation de
                      systèmes mécaniques composés.
                    </p>
                  </div>
                  <div className="border border-gray-200 p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                      Communication graphique
                    </p>
                    <h4 className="mt-3 text-xl font-bold">
                      Plans et présentations
                    </h4>
                    <p className="mt-3 leading-7 text-gray-600">
                      Préparation de documents techniques clairs pour
                      présenter et transmettre un projet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          </div>
      </section>

      


      {/* RESSOURCES */}
      <section className="border-t border-gray-200 bg-[#F7F8F6] px-6 py-20 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Bibliothèque technique
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Les documents pour approfondir.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              Retrouvez des supports de cours, des fiches de synthèse,
              des modèles et des documents associés aux démonstrations
              publiées sur Yrobot.
            </p>
          </div>
          <Link
            href="/ressources"
            className="inline-flex w-fit shrink-0 bg-green-700 px-7 py-4 font-semibold text-white transition hover:bg-green-800"
          >
            Accéder aux ressources
          </Link>
        </div>
      </section>

      {/* YOUTUBE */}
      <section className="bg-white px-6 py-20 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Yrobot sur YouTube
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Les systèmes expliqués en vidéo.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              Des explications, des simulations et des applications pratiques
              pour relier les concepts scientifiques aux systèmes réels.
            </p>
          </div>
          <a
            href="https://www.youtube.com/channel/UCxR_e4HE9lVysDjVIWQOr2w"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 bg-[#101812] px-7 py-4 font-semibold text-white transition hover:bg-green-800"
          >
            Voir la chaîne YouTube ↗
          </a>
        </div>
      </section>

      <section className="bg-[#0D1711] px-6 py-24 text-white md:px-12">
        <div className="mx-auto flex max-w-[1480px] flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-green-500">
              YROBOT SERVICES
            </p>

            <h2 className="mb-6 text-4xl font-extrabold leading-tight md:text-5xl">
              Vous avez un projet d’ingénierie ?
            </h2>

            <p className="max-w-3xl text-lg leading-8 text-gray-300">
              Besoin d’une conception 2D/3D, d’une simulation MATLAB/Simulink
              ou d’un site web ? Yrobot vous accompagne dans la conception
              et la réalisation de vos projets techniques et numériques.
            </p>
          </div>

          <Link
            href="/services"
            className="shrink-0 bg-green-600 px-9 py-5 font-bold text-white transition-colors hover:bg-green-500"
          >
            Voir nos services
          </Link>
        </div>
      </section>
    </main>
  );
}