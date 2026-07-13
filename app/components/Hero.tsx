import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cyan-600 via-blue-700 to-indigo-900 text-white">
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Texte */}
        <div>
          <span className="inline-block bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Bienvenue au Pôle Psychologique Rokia
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Votre bien-être <br />
            mental est notre priorité.
          </h1>

          <p className="text-lg md:text-xl text-blue-100 leading-9 mb-10">
            Nous accompagnons les enfants, adolescents et adultes grâce
            à une prise en charge psychologique professionnelle,
            bienveillante et personnalisée.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#booking"
              className="bg-white text-blue-800 px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-100 hover:scale-105 transition duration-300"
            >
              📅 Prendre rendez-vous
            </a>

            <a
              href="#services"
              className="border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-800 transition duration-300"
            >
              Découvrir nos services
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <div className="bg-white rounded-3xl p-6 shadow-2xl animate-pulse">
            <Image
              src="/images/logo.jpg"
              alt="Pôle Psychologique Rokia"
              width={380}
              height={380}
              priority
              className="rounded-2xl object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}