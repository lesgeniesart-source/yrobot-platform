
"use client";

import { useState } from "react";

const chapters = [
  {
    title: "Introduction à l'automatique",
    lessons: [
      "Présentation générale",
      "Notions de systèmes automatisés",
      "Systèmes en boucle ouverte et fermée",
    ],
  },
  {
    title: "Modélisation des systèmes",
    lessons: [
      "Équations différentielles",
      "Fonction de transfert",
      "Représentation d'état",
    ],
  },
  {
    title: "Analyse des systèmes",
    lessons: [
      "Réponse temporelle",
      "Stabilité des systèmes",
      "Analyse fréquentielle",
    ],
  },
  {
    title: "Simulation numérique",
    lessons: [
      "Prise en main de MATLAB",
      "Introduction à Simulink",
      "Simulation d'un système dynamique",
    ],
  },
];

export default function InitiationAutomatiquePage() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);

  const currentLesson = chapters[activeChapter].lessons[activeLesson];

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="bg-slate-950 px-6 py-16 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-blue-400">
            YROBOT ACADEMY / AUTOMATIQUE
          </p>

          <h1 className="mt-6 text-4xl font-bold md:text-6xl">
            Initiation à l'automatique
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            Découvrez les fondamentaux de l'automatique à travers
            des cours, des leçons et des applications pratiques.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-16">
        <div className="grid gap-8 lg:grid-cols-3">

          <aside className="h-fit rounded-xl border border-slate-200 p-5">
            <h2 className="text-xl font-bold">Programme du cours</h2>

            <div className="mt-6 space-y-5">
              {chapters.map((chapter, chapterIndex) => (
                <div key={chapter.title}>
                  <button
                    onClick={() => {
                      setActiveChapter(chapterIndex);
                      setActiveLesson(0);
                    }}
                    className={`w-full text-left font-bold ${
                      activeChapter === chapterIndex
                        ? "text-blue-600"
                        : "text-slate-800"
                    }`}
                  >
                    <span className="mr-2 text-sm text-slate-400">
                      0{chapterIndex + 1}
                    </span>
                    {chapter.title}
                  </button>

                  {activeChapter === chapterIndex && (
                    <div className="mt-3 space-y-2 border-l-2 border-blue-500 pl-4">
                      {chapter.lessons.map((lesson, lessonIndex) => (
                        <button
                          key={lesson}
                          onClick={() => setActiveLesson(lessonIndex)}
                          className={`block w-full rounded-md px-3 py-2 text-left text-sm ${
                            activeLesson === lessonIndex
                              ? "bg-blue-50 font-semibold text-blue-700"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {lesson}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </aside>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold tracking-widest text-blue-600">
              CHAPITRE {activeChapter + 1} / LEÇON {activeLesson + 1}
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              {currentLesson}
            </h2>

            <div className="mt-7 aspect-video overflow-hidden rounded-xl bg-slate-950">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/C--0w4SNcqU"
                title="Représentation d'état"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold">
                Contenu de la leçon
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Le contenu pédagogique de cette leçon sera ajouté
                ici : explications théoriques, illustrations,
                démonstrations et applications pratiques.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 p-6">
              <h3 className="font-bold">Ressources associées</h3>
              <p className="mt-2 text-sm text-slate-500">
                Supports PDF, exercices et fichiers MATLAB/Simulink
                à ajouter.
              </p>
            </div>

            <div className="mt-8 flex justify-between gap-4">
              <button
                disabled={activeChapter === 0 && activeLesson === 0}
                onClick={() => {
                  if (activeLesson > 0) {
                    setActiveLesson(activeLesson - 1);
                  } else {
                    setActiveChapter(activeChapter - 1);
                    setActiveLesson(
                      chapters[activeChapter - 1].lessons.length - 1
                    );
                  }
                }}
                className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold disabled:opacity-30"
              >
                ← Précédent
              </button>

              <button
                onClick={() => {
                  if (
                    activeLesson <
                    chapters[activeChapter].lessons.length - 1
                  ) {
                    setActiveLesson(activeLesson + 1);
                  } else if (activeChapter < chapters.length - 1) {
                    setActiveChapter(activeChapter + 1);
                    setActiveLesson(0);
                  }
                }}
                disabled={
                  activeChapter === chapters.length - 1 &&
                  activeLesson ===
                    chapters[activeChapter].lessons.length - 1
                }
                className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-30"
              >
                Leçon suivante →
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
