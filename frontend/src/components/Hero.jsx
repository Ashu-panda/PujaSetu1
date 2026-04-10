import { useNavigate } from "react-router-dom";
import heroImg from "../assets/hero.png";
import pujavdo from "../assets/pujavdo.mp4";
import useResponsive from "../hooks/useResponsive";

const Hero = ({ onGuest }) => {
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const handleBookNow = () => {
    navigate("/auth");
  };

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-screen items-center justify-center overflow-hidden bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src={pujavdo}
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center sm:px-8">
        <h1 className={`font-bold leading-tight text-white ${isMobile ? "text-3xl" : "text-5xl"}`}>
          Book Trusted Pandit for Your Puja
        </h1>
        <p className={`mt-4 font-semibold text-white/90 ${isMobile ? "text-base" : "text-lg"}`}>
          <b>25+ years experienced Vedic Pandit from Odisha</b>
        </p>

        {token ? (
          <div className="mx-auto mt-6 max-w-md rounded-2xl bg-white/90 p-5 text-slate-900 shadow-lg">
            Logged in as <strong>{username || "User"}</strong>. Booking via dashboard.
          </div>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm">✓ Verified Pandits</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm">✓ Fast Booking</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm">✓ 2500+ Pujas Completed</span>
            </div>

            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={handleBookNow}
                className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-600 px-8 py-3 text-white transition hover:scale-105 hover:opacity-90"
              >
                Book Puja Now
              </button>
              <button
                onClick={onGuest}
                className="rounded-full border border-white/40 bg-white/10 px-8 py-3 text-white transition hover:bg-white/20"
              >
                Continue as Guest
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Hero;
