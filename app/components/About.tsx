import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center"
    >
      <Image
        src="/images/doctor.jpg"
        alt="Rokia"
        width={500}
        height={600}
        className="rounded-3xl shadow-xl object-cover"
      />

      <div>
        <h2 className="text-4xl font-bold text-blue-800 mb-6">
          À propos de nous
        </h2>

        <p className="text-gray-600 leading-8 text-lg mb-5">
          Le Pôle Psychologique Rokia est un centre spécialisé dans
          l'accompagnement psychologique des enfants, adolescents et adultes.
        </p>

        <p className="text-gray-600 leading-8 text-lg mb-5">
          Nous proposons un accompagnement professionnel dans un environnement
          calme, sécurisé et confidentiel afin d'améliorer le bien-être
          psychologique de chaque patient.
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="bg-cyan-50 p-5 rounded-xl">
            <h3 className="font-bold text-blue-800">Confidentialité</h3>
            <p className="text-sm text-gray-600 mt-2">
              Respect total de la vie privée.
            </p>
          </div>

          <div className="bg-cyan-50 p-5 rounded-xl">
            <h3 className="font-bold text-blue-800">Professionnalisme</h3>
            <p className="text-sm text-gray-600 mt-2">
              Une équipe qualifiée à votre écoute.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}