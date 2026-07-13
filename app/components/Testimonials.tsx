"use client";

const testimonials = [
  {
    id: 1,
    name: "Fatima El Amrani",
    comment:
      "Très bon accueil et excellente prise en charge. Je recommande vivement le centre.",
    rating: 5,
  },
  {
    id: 2,
    name: "Youssef Benali",
    comment:
      "Une équipe professionnelle, à l'écoute et très compétente.",
    rating: 5,
  },
  {
    id: 3,
    name: "Khadija Idrissi",
    comment:
      "Le centre est calme, propre et les consultations sont de grande qualité.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-600">
          Témoignages
        </h2>

        <p className="text-center text-gray-500 mt-2 mb-12">
          Ce que disent nos patients
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition duration-300"
            >
              <div className="text-yellow-500 text-xl mb-4">
                {"⭐".repeat(item.rating)}
              </div>

              <p className="text-gray-600 italic leading-7">
                "{item.comment}"
              </p>

              <div className="mt-6">
                <h4 className="font-bold text-blue-600">
                  {item.name}
                </h4>

                <span className="text-sm text-gray-500">
                  Patient vérifié
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}