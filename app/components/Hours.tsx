export default function Hours() {
  const hours = [
    { day: "Lundi", time: "09:00 - 18:00" },
    { day: "Mardi", time: "09:00 - 18:00" },
    { day: "Mercredi", time: "09:00 - 18:00" },
    { day: "Jeudi", time: "09:00 - 18:00" },
    { day: "Vendredi", time: "09:00 - 18:00" },
    { day: "Samedi", time: "09:00 - 13:00" },
    { day: "Dimanche", time: "Fermé" },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-800 mb-4">
          Horaires d'ouverture
        </h2>

        <p className="text-center text-gray-500 mb-10">
          Nos horaires de consultation
        </p>

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          {hours.map((item, index) => (
            <div
              key={index}
              className="flex justify-between px-8 py-4 border-b last:border-b-0"
            >
              <span className="font-semibold">{item.day}</span>
              <span className="text-blue-700">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}