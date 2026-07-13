export default function Contact() {
  return (
    <section id="contact" className="bg-slate-100 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-blue-800 mb-5">
          Contact
        </h2>

        <p className="text-gray-600 mb-10">
          Prenez rendez-vous ou contactez-nous directement.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="font-bold text-blue-700 text-xl mb-3">
              📍 Adresse
            </h3>

            <p>Pôle Psychologique Rokia</p>

            <a
              href="https://maps.app.goo.gl/6Goh2emZ1eLHNiwB6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold underline mt-3 block"
            >
              Ouvrir dans Google Maps
            </a>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="font-bold text-blue-700 text-xl mb-3">
              📞 Téléphone
            </h3>

            <p>+212 617593290</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="font-bold text-blue-700 text-xl mb-3">
              ✉️ Email
            </h3>

            <p>polepsychologiquerokia@gmail.com</p>
          </div>

        </div>
      </div>
    </section>
  );
}