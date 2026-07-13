"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Comment prendre rendez-vous ?",
    answer:
      "Vous pouvez remplir le formulaire de réservation sur notre site ou nous contacter directement par téléphone ou WhatsApp.",
  },
  {
    question: "Les consultations sont-elles confidentielles ?",
    answer:
      "Oui. Toutes les consultations sont strictement confidentielles et respectent le secret professionnel.",
  },
  {
    question: "Prenez-vous en charge les enfants ?",
    answer:
      "Oui, nous accompagnons les enfants, les adolescents et les adultes.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Le paiement peut être effectué directement au cabinet selon les modalités proposées.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-800 mb-10">
          Questions fréquentes
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="mb-4 border rounded-xl bg-white shadow"
          >
            <button
              onClick={() =>
                setOpen(open === index ? null : index)
              }
              className="w-full text-left p-5 font-semibold flex justify-between"
            >
              <span>{faq.question}</span>
              <span>{open === index ? "-" : "+"}</span>
            </button>

            {open === index && (
              <div className="px-5 pb-5 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}