export default function Services() {
  const services = [
    {
      title: "Psychothérapie",
      icon: "🧠",
      description:
        "Accompagnement psychologique personnalisé pour adultes et adolescents.",
    },
    {
      title: "Psychologie de l'enfant",
      icon: "👶",
      description:
        "Évaluation et suivi psychologique adaptés aux enfants.",
    },
    {
      title: "Thérapie de couple",
      icon: "❤️",
      description:
        "Amélioration de la communication et résolution des conflits.",
    },
    {
      title: "Thérapie familiale",
      icon: "👨‍👩‍👧",
      description:
        "Accompagnement des familles pour retrouver un équilibre durable.",
    },
    {
      title: "Bilan psychologique",
      icon: "📋",
      description:
        "Évaluation complète des capacités cognitives et émotionnelles.",
    },
    {
      title: "Développement personnel",
      icon: "🌱",
      description:
        "Renforcement de la confiance en soi et gestion du stress.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700 mb-4">
          Nos Services
        </h2>

        <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto">
          Nous proposons une prise en charge psychologique adaptée à chaque
          patient, dans un environnement professionnel et bienveillant.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-6">{service.icon}</div>

              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}