"use client";

import { useEffect, useState } from "react";
import { auth, db } from "../../firebase";

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import {
  collection,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";

type Appointment = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  specialist?: string;
  date?: string;
  time?: string;
  reason: string;
};

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loggedIn, setLoggedIn] = useState(false);

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  async function loadAppointments() {
    const q = query(
      collection(db, "appointments"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    setAppointments(
      snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Appointment, "id">),
      }))
    );
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setLoggedIn(true);
        await loadAppointments();
      } else {
        setLoggedIn(false);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function login() {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
    } catch {
      alert("Email ou mot de passe incorrect");
    }
  }

  async function logout() {
    await signOut(auth);
  }

  async function removeAppointment(id: string) {
    if (!confirm("Supprimer ce rendez-vous ?")) return;

    await deleteDoc(doc(db, "appointments", id));

    loadAppointments();
  }

  const filteredAppointments = appointments.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.phone.includes(search)
  );

  if (loading) {
    return (
      <h2 className="text-center text-2xl mt-20">
        Chargement...
      </h2>
    );
  }

  if (!loggedIn) {
    return (
      <div className="max-w-md mx-auto mt-24 bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Administration
        </h2>

        <input
          type="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-xl p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded-xl p-3 mb-6"
        />

        <button
          onClick={login}
          className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl"
        >
          Se connecter
        </button>
      </div>
    );
  }  return (
    <div className="max-w-7xl mx-auto p-8">

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-blue-700">
          Tableau de bord
        </h1>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl"
        >
          Déconnexion
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="bg-blue-700 text-white rounded-2xl p-6">
          <p className="text-lg">Rendez-vous</p>
          <h2 className="text-4xl font-bold mt-2">
            {appointments.length}
          </h2>
        </div>

        <div className="bg-green-600 text-white rounded-2xl p-6">
          <p className="text-lg">Patients</p>
          <h2 className="text-4xl font-bold mt-2">
            {appointments.length}
          </h2>
        </div>

        <div className="bg-cyan-600 text-white rounded-2xl p-6">
          <p className="text-lg">Aujourd'hui</p>
          <h2 className="text-4xl font-bold mt-2">
            {
              appointments.filter(
                (a) =>
                  a.date ===
                  new Date().toISOString().split("T")[0]
              ).length
            }
          </h2>
        </div>

      </div>

      <input
        type="text"
        placeholder="Rechercher par nom ou téléphone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl p-4 mb-8"
      />

      <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">

        <table className="w-full">

          <thead className="bg-blue-700 text-white">

            <tr>
              <th className="p-4">Nom</th>
              <th className="p-4">Téléphone</th>
              <th className="p-4">Spécialiste</th>
              <th className="p-4">Date</th>
              <th className="p-4">Heure</th>
              <th className="p-4">Motif</th>
              <th className="p-4">Action</th>
            </tr>

          </thead>

          <tbody>

            {filteredAppointments.map((item) => (

              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{item.name}</td>

                <td className="p-4">{item.phone}</td>

                <td className="p-4">
                  {item.specialist || "-"}
                </td>

                <td className="p-4">
                  {item.date || "-"}
                </td>

                <td className="p-4">
                  {item.time || "-"}
                </td>

                <td className="p-4">
                  {item.reason}
                </td>

                <td className="p-4">
                  <button
                    onClick={() => removeAppointment(item.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                  >
                    Supprimer
                  </button>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}