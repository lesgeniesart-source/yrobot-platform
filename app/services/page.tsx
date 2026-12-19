
import Link from "next/link";

const whatsappLink = "https://wa.me/message/LU6ZJI3VKMYUP1";

const services = [
  {
    number: "01",
    category: "FORMATION NUMÉRIQUE",
    title: "Conception d'un Boeing 747",
    description:
      "Découvrez une formation complète consacrée à la conception 3D d'un Boeing 747. Apprenez à construire un modèle aéronautique à travers une démarche pratique.",
    topics: ["Formation complète", "Conception aéronautique", "CAO 3D"],
    action: "Accéder à la formation",
    url: "https://payhip.com/b/kHQL4",
    external: true,
  },
  {
    number: "02",
    category: "RESSOURCE TÉLÉCHARGEABLE",
    title: "Fichier 3D Boeing 747",
    description:
      "Obtenez le modèle 3D du Boeing 747 pour découvrir sa conception, l'exploiter dans vos projets ou l'utiliser comme support d'étude.",
    topics: ["Modèle 3D", "Aéronautique", "Fichier numérique"],
    action: "Télécharger le fichier 3D",
    url: "https://payhip.com/b/V6XcD",
    external: true,
  },
  {
    number: "03",
    category: "DÉVELOPPEMENT WEB",
    title: "Création de sites web sur commande",
    description:
      "Vous avez besoin d'un site web pour votre activité, votre entreprise ou votre projet ? Yrobot vous accompagne dans la conception et la réalisation de votre site.",
    topics: ["Site vitrine", "Site professionnel", "Projet personnalisé"],
    action: "Commander un site web",
    url: whatsappLink,
    external: true,
  },
  {
    number: "04",
    category: "ACCOMPAGNEMENT TECHNIQUE",
    title: "Automatique et mécatronique",
    description:
      "Bénéficiez d'un accompagnement technique pour la modélisation, la simulation et l'étude des systèmes dynamiques et des systèmes de commande.",
    topics: ["MATLAB", "Simulink", "Simscape", "Automatique"],
    action: "Demander un accompagnement",
    url: whatsappLink,
    external: true,
  },
  {
    number: "05",
    category: "ACCOMPAGNEMENT TECHNIQUE",
    title: "Conception et dessin avec AutoCAD",
    description:
      "Bénéficiez d'un accompagnement pratique en dessin technique 2D, conception 3D et réalisation de projets avec AutoCAD.",
    topics: ["AutoCAD 2D", "Modélisation 3D", "Dessin technique"],
    action: "Demander un accompagnement",
    url: whatsappLink,
    external: true,
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-[#101812]">
      {/* HERO */}
      <section className="bg-[#101812] px-6 py-24 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-green-500">
            NOS SERVICES
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold md:text-7xl">
            De l'idée à la
            <br />
            réalisation technique.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
            Yrobot propose des formations numériques, des ressources
            techniques et des prestations d'accompagnement en ingénierie
            et en développement web.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-500"
          >
            Discuter de votre projet →
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-16">
        <p className="text-sm font-bold tracking-[0.2em] text-green-700">
          NOS DOMAINES D'INTERVENTION
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Nos prestations
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-gray-600">
          Découvrez nos offres et choisissez la prestation correspondant
          à votre besoin.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="flex h-full flex-col border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-lg"
            >
              <span className="text-sm font-bold tracking-widest text-green-700">
                {service.number} / YROBOT SERVICE
              </span>

              <p className="mt-5 text-xs font-bold tracking-[0.15em] text-gray-400">
                {service.category}
              </p>

              <h3 className="mt-3 text-2xl font-bold text-[#101812]">
                {service.title}
              </h3>

              <p className="mt-4 flex-1 leading-7 text-gray-600">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.topics.map((topic) => (
                  <span
                    key={topic}
                    className="bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <a
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
              >
                {service.action}
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#101812] px-6 py-20 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.2em] text-green-500">
            PARLONS DE VOTRE PROJET
          </p>

          <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-5xl">
            Vous avez un besoin technique ou un projet à réaliser ?
          </h2>

          <p className="mt-6 max-w-2xl leading-7 text-gray-300">
            Contactez Yrobot sur WhatsApp pour présenter votre besoin,
            discuter de votre projet et définir les modalités de
            l'accompagnement.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex bg-green-600 px-7 py-4 font-semibold text-white transition hover:bg-green-500"
          >
            Nous contacter sur WhatsApp →
          </a>
        </div>
      </section>
    </main>
  );
}
