"use client";

import Image from "next/image";
import SectionTitle from "./SectionTitle";
import GlowCard from "./GlowCard";
import ApplyButton from "./ApplyButton";

type Speaker = {
  name: string;
  initials: string;
  photo?: string;
  focus?: string;
  scale?: number;
  topic: string;
  detail?: string;
};

const speakers: Speaker[] = [
  {
    name: "Mateus Zaiatz",
    initials: "MZ",
    photo: "/speakers/mateus-zaiatz.jpg",
    topic: "VSL (Evergreen)",
    detail:
      "Cómo funciona el embudo de VSL más escalado de Brasil (y cómo implementarlo en habla hispana)",
  },
  {
    name: "Coral Mujaes",
    initials: "CM",
    photo: "/speakers/coral-mujaes.jpeg",
    topic: "Aprendizajes de 2026",
    detail:
      "Los aprendizajes de 2026 que me permitieron hacer lanzamientos de 2M USD",
  },
  {
    name: "Miguel Alvira",
    initials: "MA",
    photo: "/speakers/miguel-alvira.jpeg",
    topic: "50 millones de seguidores",
    detail: "Cómo crecí orgánicamente en Instagram, Facebook e YouTube",
  },
  {
    name: "Cris Urzua",
    initials: "CU",
    photo: "/speakers/cris-urzua-cara.jpg",
    topic: "Inteligencia Artificial",
    detail: "Cómo usar IA para aumentar tu ganancia y productividad",
  },
  {
    name: "Gislene Isquierdo",
    initials: "GI",
    photo: "/speakers/gislene-isquierdo.jpg",
    topic: "Pitch de ventas",
    detail: "Pitch de ventas de alta conversión",
  },
  {
    name: "Pancho Faraggi",
    initials: "PF",
    photo: "/speakers/pancho-faraggi.jpg",
    focus: "50% 20%",
    topic: "Oferta Irresistible",
    detail:
      "Explicando las ofertas de nuestros lanzamientos de +1M USD",
  },
  {
    name: "Viny Loureiro (Galaxy)",
    initials: "VL",
    photo: "/speakers/viny-loureiro.webp",
    focus: "50% 20%",
    topic: "Ecosistema de productos y embudos",
  },
  {
    name: "Lau Camacho y Kim Garcia",
    initials: "LK",
    photo: "/speakers/kim-lau.jpg",
    topic: "Inversiones en EE.UU",
    detail:
      "Cómo invertir en la bolsa de Estados Unidos desde cualquier país y convertir las ganancias de tus lanzamientos en patrimonio e ingresos pasivos.",
  },
  {
    name: "Eduardo Zaiatz",
    initials: "EZ",
    photo: "/speakers/eduardo-zaiatz.jpg",
    topic: "Lanzamiento Pago",
    detail:
      "Debriefing de un lanzamiento pago en el nicho de inglés — y cómo implementar en tu negocio",
  },
];

export default function SpeakersSection() {
  return (
    <section className="relative bg-black px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>Algunos de los speakers confirmados</SectionTitle>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {speakers.map((s, i) => (
            <GlowCard
              key={s.name}
              delay={(i % 6) * 0.08}
              className="flex flex-col items-center text-center"
            >
              {s.photo ? (
                <div className="relative h-20 w-20 overflow-hidden rounded-full ring-1 ring-gold/30">
                  <Image
                    src={s.photo}
                    alt={s.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                    style={{
                      objectPosition: s.focus ?? "50% 50%",
                      transform: s.scale ? `scale(${s.scale})` : undefined,
                    }}
                  />
                </div>
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full gold-gradient-bg font-heading text-xl font-semibold text-black">
                  {s.initials}
                </div>
              )}

              <h3 className="mt-5 font-heading text-lg font-semibold text-white">
                {s.name}
              </h3>

              <p className="mt-3 font-heading text-sm font-semibold uppercase tracking-wide text-gold">
                {s.topic}
              </p>
              {s.detail && (
                <p className="mt-2 font-body text-sm text-text-muted">
                  {s.detail}
                </p>
              )}
            </GlowCard>
          ))}
        </div>

        <div className="mt-16 text-center">
          <ApplyButton />
        </div>
      </div>
    </section>
  );
}
