import { useState } from "react";
import useResponsive from "../hooks/useResponsive";

const services = [
  { title: "Satyanarayan Puja", desc: "For prosperity and happiness in family" },
  { title: "Griha Pravesh", desc: "House warming rituals with proper Vedic process" },
  { title: "Marriage Puja", desc: "Complete wedding rituals with experienced pandit" },
  { title: "Navagraha Puja", desc: "Remove planetary doshas and bring positivity" },
  { title: "Rudrabhishek", desc: "Powerful puja for Lord Shiva blessings" },
  { title: "Thread Ceremony (Upanayanam)", desc: "Sacred thread ceremony performed with Vedic rituals" },
  { title: "Sankranti Homam / Yagya", desc: "Special homam for prosperity and spiritual growth" },
  { title: "Chandi Path", desc: "Powerful recitation for protection and divine blessings" },
  { title: "Ganesh Puja", desc: "Remove obstacles and bring success in new beginnings" },
  { title: "Saraswati Puja", desc: "For knowledge, wisdom and academic success" },
  { title: "Lakshmi Puja", desc: "For wealth, prosperity and financial growth" },
];

const Services = () => {
  const [hoverCard, setHoverCard] = useState(null);
  const { isMobile } = useResponsive();

  return (
    <section id="services" className="min-h-screen bg-gradient-to-br from-orange-50 to-rose-50 p-6 sm:p-10 md:p-14">
      <div className="mx-auto max-w-6xl text-center">
        <div
          className="mx-auto inline-block mb-8 text-center"
          onMouseEnter={() => setHoverCard(-1)}
          onMouseLeave={() => setHoverCard(null)}
        >
          <h2 className={`mb-4 inline-block text-3xl font-bold text-slate-700 ${isMobile ? "text-2xl" : "text-4xl"}`}>
            Our Services
          </h2>
          <div className={`mx-auto h-1 rounded-full transition-all ${hoverCard === -1 ? "w-56 bg-emerald-500" : "w-40 bg-emerald-400"}`}></div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const isHover = hoverCard === index;
            return (
              <article
                key={index}
                onMouseEnter={() => setHoverCard(index)}
                onMouseLeave={() => setHoverCard(null)}
                className={`relative overflow-hidden rounded-2xl border p-6 text-left shadow transition transform ${
                  isHover
                    ? "z-10 border-emerald-400 bg-white text-slate-900 shadow-2xl scale-[1.01]"
                    : "bg-white/85 border-slate-200 text-slate-800 hover:shadow-xl"
                }`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.2),_transparent)] opacity-0 transition opacity-100"></div>
                <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-700">{service.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
