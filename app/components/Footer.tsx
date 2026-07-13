export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-2xl font-bold">
          Pôle Psychologique Rokia
        </h2>

        <p className="mt-3 text-gray-300">
          Ensemble vers un meilleur bien-être psychologique.
        </p>

        <p className="mt-8 text-sm text-gray-400">
          © {new Date().getFullYear()} Pôle Psychologique Rokia.
          Tous droits réservés.
        </p>

      </div>
    </footer>
  );
}