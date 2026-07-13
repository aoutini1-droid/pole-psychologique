export default function WhyChooseUs() {
  const features = [
    {
      icon: "🛡️",
      title: "Confidentialité",
      description:
        "Toutes vos consultations sont strictement confidentielles et respectent votre vie privée.",
    },
    {
      icon: "👩‍⚕️",
      title: "Équipe qualifiée",
      description:
        "Notre équipe est composée de psychologues et spécialistes expérimentés.",
    },
    {
      icon: "❤️",
      title: "Accompagnement personnalisé",
      description:
        "Chaque patient bénéficie d'un suivi adapté à ses besoins et à sa situation.",
    },
    {
      icon: "📅",
      title: "Rendez-vous rapides",
      description:
        "Prenez facilement rendez-vous en ligne avec une confirmation rapide.",
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-700">
            Pourquoi Choisir Notre Centre ?
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg">
            Nous mettons tout en œuvre pour offrir un accompagnement
            psychologique professionnel, humain et adapté à chaque patient.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center"
            >
              <div className="text-6xl mb-6">{feature.icon}</div>

              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}