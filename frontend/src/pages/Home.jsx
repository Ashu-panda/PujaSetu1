import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import About from "../components/About";
import Testimonials from "./Testimonials";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const token = localStorage.getItem("token");
  const initialGuest = localStorage.getItem("isGuest") === "true";
  const [isGuest, setIsGuest] = useState(initialGuest);
  const navigate = useNavigate();

  const isAuthenticated = !!token || isGuest;

  useEffect(() => {
    document.body.style.overflow = isAuthenticated ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isAuthenticated]);

  const becomeGuest = () => {
    localStorage.setItem("isGuest", "true");
    setIsGuest(true);
  };

  return (
    <>
      <Hero onGuest={becomeGuest} />

      {!isAuthenticated && (
        <div className="mx-auto my-6 max-w-4xl overflow-hidden rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900 shadow-sm">
          <h2 className="text-center text-lg font-semibold">Do register for book your puja</h2>
          <p className="mt-1 text-center text-sm text-amber-700">
            Abhi login/signup kijiye ya guest ban ke book puja process shuru kijiye.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button
              onClick={() => navigate("/auth")}
              className="rounded-full bg-emerald-500 px-4 py-2 text-white transition hover:bg-emerald-600"
            >
              Login / Signup
            </button>
            <button
              onClick={becomeGuest}
              className="rounded-full border border-amber-400 bg-white px-4 py-2 text-amber-700 transition hover:bg-amber-100"
            >
              Continue as Guest
            </button>
          </div>
        </div>
      )}

      {isAuthenticated && (
        <>
          <div className="fixed bottom-4 left-1/2 z-50 w-auto -translate-x-1/2 rounded-full bg-orange-500 px-5 py-3 text-white shadow-lg sm:hidden">
            <button onClick={() => navigate("/auth")} className="font-semibold">
              Book Puja Now
            </button>
          </div>

          <section id="how" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <h2 className="mb-6 text-center text-3xl font-bold text-slate-900">How it works</h2>
            <div className="relative mx-auto max-w-3xl rounded-2xl border border-indigo-200 bg-white p-6 text-slate-800 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
              <div className="absolute -left-3 -top-3 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow">Quick Guide</div>
              <p className="text-base leading-relaxed sm:text-lg">
                1) Go to Contact Section, Fill your details. 2) Choose your Puja Services. 3) Select your Date & time. 4) Confirm your service through WhatsApp.  
                <span className="block mt-3 font-semibold text-indigo-600">Payment system is not added yet, do it through direct Convertation.</span>
              </p>
            </div>
          </section>

          <Services />
          <About />
          <Gallery />
          <Contact />
          <Testimonials />
        </>
      )}
    </>
  );
};

export default Home;