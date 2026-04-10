import { useState } from "react";
import useResponsive from "../hooks/useResponsive";
import grishPrabes from "../assets/grihaPrabes.jpeg";
import marriage from "../assets/marriage.jpeg";
import navagraha from "../assets/navagraha-homa-package.jpg";
import rudrabhisekh from "../assets/rudrabhisekh.jpeg";
import satyanarayan from "../assets/Satyanarayan.jpeg";
import chandipath from "../assets/Chandipath.jpeg";
import homam from "../assets/homam.jpg";
import threadCeremony from "../assets/ThreadCeremony.jpeg";
import laxmi from "../assets/laxmi.jpg";
import pujapath from "../assets/pujapath.avif";
import pathImg from "../assets/path.jpg";
import pooja from "../assets/pooja.avif";
import mandal1 from "../assets/mandal1.jpeg";
import mandal2 from "../assets/mandal2.jpeg";

const Gallery = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const { isMobile } = useResponsive();

  const galleryData = [
    { img: grishPrabes, title: "Griha Pravesh" },
    { img: marriage, title: "Marriage Ceremony" },
    { img: navagraha, title: "Navagraha Puja" },
    { img: rudrabhisekh, title: "Rudrabhishek" },
    { img: satyanarayan, title: "Satyanarayan Puja" },
    { img: chandipath, title: "Chandi Path" },
    { img: homam, title: "Homam" },
    { img: threadCeremony, title: "Thread Ceremony" },
    { img: laxmi, title: "Laxmi Puja" },
    { img: pujapath, title: "Puja Path" },
    { img: pathImg, title: "Path Ritual" },
    { img: pooja, title: "Pooja Ritual" },
    { img: mandal1, title: "Mandal" },
    { img: mandal2, title: "Mandal2" },
  ];

  return (
    <section id="gallery" className="min-h-screen bg-gradient-to-br from-pink-100 to-orange-100 p-6 sm:p-10 md:p-14">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className={`mb-8 text-3xl font-bold text-slate-700 ${isMobile ? "text-2xl" : "text-4xl"}`}>
          Our Puja Gallery
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryData.map((item, index) => {
            const isHover = hoveredIndex === index;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative overflow-hidden rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className={`${isMobile ? "h-44" : "h-56"} w-full object-cover transition-all duration-500 ${
                    isHover ? "scale-105" : ""
                  }`}
                />
                <div className={`absolute inset-0 flex items-end justify-center bg-black/30 text-center transition-all duration-300 ${isHover ? "opacity-100" : "opacity-0"}`}>
                  <p className="w-full bg-black/60 p-2 text-sm font-semibold text-white">{item.title}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
