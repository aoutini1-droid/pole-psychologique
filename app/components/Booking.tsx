"use client";

import { useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function Booking() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name || !phone || !specialist || !date || !time || !reason) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "appointments"), {
        name,
        phone,
        email,
        specialist,
        date,
        time,
        reason,
        createdAt: serverTimestamp(),
      });

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          specialist,
          date,
          time,
          reason,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erreur");
      }

      alert("✅ Demande envoyée avec succès.");

      setName("");
      setPhone("");
      setEmail("");
      setSpecialist("");
      setDate("");
      setTime("");
      setReason("");
    } catch (error) {
      console.error(error);
      alert("❌ Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="booking"
      className="max-w-3xl mx-auto py-20 px-6"
    >
      <h2 className="text-4xl font-bold text-center text-blue-800 mb-10">
        Prendre rendez-vous
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-3xl p-8 space-y-5"
      >
        <select
          value={specialist}
          onChange={(e) => setSpecialist(e.target.value)}
          className="w-full border rounded-xl p-4"
        >
          <option value="">Choisissez un spécialiste</option>
          <option value="Rokia">
            Rokia - Psychologue / Psychothérapeute
          </option>
          <option value="Khawla">
            Khawla - Orthophoniste
          </option>
          <option value="Karima">
            Karima - Psychomotricienne
          </option>
        </select>

        <input
          type="text"
          placeholder="Nom complet"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="text"
          placeholder="Téléphone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-xl p-4"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-xl p-4"
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full border rounded-xl p-4"
          />
        </div>

        <textarea
          rows={5}
          placeholder="Motif de la consultation"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full border rounded-xl p-4"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl font-bold transition"
        >
          {loading
            ? "Envoi en cours..."
            : "Envoyer la demande"}
        </button>
      </form>
    </section>
  );
}