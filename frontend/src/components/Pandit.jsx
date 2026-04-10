import { useState } from "react";
import useResponsive from "../hooks/useResponsive";
import pandit3 from "../assets/nana3.jpeg";
import ommBg from "../assets/omm.webp";

const Pandit = () => {
  const { isMobile } = useResponsive();
  const [textHover, setTextHover] = useState(false);
  const [imageHover, setImageHover] = useState(false);

  return (
    <section
      id="pandit"
      className="min-h-screen mx-auto mb-16 w-full max-w-6xl rounded-2xl p-6 md:p-10"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.75), rgba(225, 235, 245, 0.65)), url(${ommBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className={`flex flex-col items-center gap-6 ${isMobile ? "" : "md:flex-row"}`}>
        <div className="flex w-full items-center justify-center">
          <img
            src={pandit3}
            alt="Pandit"
            onMouseEnter={() => setImageHover(true)}
            onMouseLeave={() => setImageHover(false)}
            className={`h-auto max-w-md rounded-2xl border-4 border-white/80 object-cover shadow-xl transition-all duration-300 ${
              imageHover ? "scale-105 shadow-2xl border-emerald-400" : ""
            }`}
          />
        </div>

        <div
          className={`w-full max-w-2xl rounded-2xl bg-white/85 p-5 shadow-lg transition-all duration-300 ${
            textHover ? "translate-y-[-3px] shadow-2xl" : ""
          }`}
          onMouseEnter={() => setTextHover(true)}
          onMouseLeave={() => setTextHover(false)}
        >
          <h2 className={`mb-4 font-bold text-slate-900 ${isMobile ? "text-2xl" : "text-4xl"}`}>
            Pt. Susanta Kumar Panda
          </h2>
          <p className={`text-base leading-relaxed text-slate-800 ${isMobile ? "text-sm" : "text-lg"}`}>
            25+ years experienced Vedic Pandit with deep knowledge of rituals, Vedic mantra's,
            puja and Vedic traditions. Trusted by many families.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pandit;
