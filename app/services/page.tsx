
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Conception CAO 2D / 3D",
    description:
      "Conception de pièces mécaniques, assemblages 3D et réalisation de dessins techniques.",
    tools: ["AutoCAD", "Fusion 360", "CAO 3D"],
  },
  {
    number: "02",
    title: "Modélisation et simulation",
    description:
      "Modélisation mathématique, simulation dynamique et analyse de systèmes physiques.",
    tools: ["MATLAB", "Simulink", "Simscape"],
  },
  {
    number: "03",
    title: "Automatique et commande",
    description:
      "Étude, modélisation et conception de systèmes de commande et de régulation.",
    tools: ["Automatique", "PID", "Représentation d'état"],
  },
  {
    number: "04",
    title: "Formations techniques",
    description:
      "Accompagnement et apprentissage pratique dans les domaines de l'ingénierie.",
    tools: ["Cours", "Exercices", "Projets pratiques"],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="bg-slate-950 px-6 py-24 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-blue-400">
            NOS SERVICES
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold md:text-7xl">
            De l'idée à la
            <br />
            réalisation technique.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Yrobot accompagne les étudiants, les passionnés et
            les professionnels dans leurs projets de conception,
            de modélisation et de simulation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-16">
        <div className="mb-12">
          <p className="font-bold tracking-widest text-blue-600">
            NOS DOMAINES D'INTERVENTION
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Nos prestations
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.number}
              className="rounded-xl border border-slate-200 p-8 transition hover:border-blue-500 hover:shadow-lg"
            >
              <span className="text-sm font-bold text-blue-600">
                {service.number} / SERVICE
              </span>

              <h3 className="mt-6 text-2xl font-bold">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Vous avez un projet ?
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-slate-600">
            Présentez votre besoin à Yrobot pour discuter
            d'une prestation ou d'un accompagnement technique.
          </p>

          <a
            href="mailto:contact@yrobot.fr"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Nous contacter
          </a>
        </div>
      </section>
    </main>
  );
}
