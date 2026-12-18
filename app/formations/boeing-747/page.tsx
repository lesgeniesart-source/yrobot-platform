
import Link from "next/link";

export default function Boeing747Page() {
  return (
    <main className="bg-white text-slate-950">
      <section className="px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-widest text-blue-600">
            YROBOT ACADEMY / AÉRONAUTIQUE
          </p>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold md:text-6xl">
            Modélisation 3D du Boeing 747
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Apprenez à concevoir et modéliser un avion
            emblématique de l'aéronautique à travers
            une formation technique et pratique.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#inscription"
              className="rounded-lg bg-blue-600 px-7 py-4 font-semibold text-white hover:bg-blue-700"
            >
              Rejoindre la formation
            </a>

            <a
              href="#programme"
              className="rounded-lg border border-slate-300 px-7 py-4 font-semibold hover:bg-slate-100"
            >
              Voir le programme
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div className="flex aspect-video items-center justify-center rounded-xl bg-slate-200">
            <p className="font-semibold text-slate-600">
              Image du Boeing 747 à ajouter
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold">
              À propos de la formation
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Une formation consacrée à la modélisation
              aéronautique, à la conception 3D et à la
              représentation technique d'un Boeing 747.
            </p>

            <ul className="mt-6 space-y-3 text-slate-700">
              <li>✓ Modélisation géométrique</li>
              <li>✓ Conception des différentes parties de l'avion</li>
              <li>✓ Méthodes de conception 3D</li>
              <li>✓ Application pratique</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="programme" className="px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold">
            Programme de la formation
          </h2>

          <div className="mt-8 space-y-4">
            {[
              "Introduction au Boeing 747",
              "Préparation de la conception",
              "Modélisation du fuselage",
              "Modélisation des ailes",
              "Modélisation des moteurs",
              "Assemblage et finalisation",
            ].map((chapter, index) => (
              <div
                key={chapter}
                className="rounded-lg border border-slate-200 p-5"
              >
                <span className="mr-3 font-bold text-blue-600">
                  0{index + 1}
                </span>
                {chapter}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="inscription"
        className="bg-slate-50 px-6 py-20 md:px-16"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold">
            Rejoindre la formation
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Accédez à la formation et développez vos compétences
            en modélisation aéronautique.
          </p>

          <p className="mt-8 text-sm text-slate-500">
            Tarif et modalités d'inscription à définir.
          </p>
        </div>
      </section>
    </main>
  );
}
