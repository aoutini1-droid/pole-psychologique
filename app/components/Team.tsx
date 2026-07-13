"use client";

import { useEffect, useState } from "react";
import { db } from "../../firebase";
import {
  collection,
  getDocs,
} from "firebase/firestore";

type Specialist = {
  id: string;
  name: string;
  job: string;
  active: boolean;
};

export default function Team() {
  const [specialists, setSpecialists] = useState<Specialist[]>([]);

  useEffect(() => {
    async function loadSpecialists() {
      const snapshot = await getDocs(
        collection(db, "specialists")
      );

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Specialist, "id">),
      }));

      setSpecialists(
        data.filter((item) => item.active)
      );
    }

    loadSpecialists();
  }, []);

  return (
    <section id="team" className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-800 mb-4">
          Notre équipe
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Une équipe multidisciplinaire à votre écoute.
        </p>

        <div className="grid md:grid-cols-3 gap-8">          {specialists.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              <div className="w-20 h-20 rounded-full bg-cyan-100 flex items-center justify-center text-4xl mx-auto mb-5">
                👩‍⚕️
              </div>

              <h3 className="text-2xl font-bold text-center text-blue-800">
                {item.name}
              </h3>

              <p className="text-center text-cyan-700 font-medium mb-6">
                {item.job}
              </p>

              <a
                href="#booking"
                className="block text-center bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition"
              >
                Prendre rendez-vous
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}