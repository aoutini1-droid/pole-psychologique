import Image from "next/image";

const images = [
  "/images/office1.jpg",
  "/images/office2.jpg",
  "/images/office3.jpg",
  "/images/office4.jpg",
];

export default function Gallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-800 mb-4">
          Galerie
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Découvrez notre centre et nos espaces d'accueil.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition duration-300"
            >
              <Image
                src={image}
                alt={`Salle ${index + 1}`}
                width={400}
                height={300}
                className="w-full h-64 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}