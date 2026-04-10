import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const navigate = useNavigate();

  const sectionIds = ["home", "services", "about", "contact"];

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActive(id);
    }
  };

  const handleNavClick = (id) => {
    handleScroll(id);
    if (menuOpen) setMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const scrollMiddle = window.scrollY + window.innerHeight / 2;

      sectionIds.forEach((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop - 100;
          const bottom = el.offsetTop + el.offsetHeight - 100;
          if (scrollMiddle >= top && scrollMiddle < bottom) {
            setActive(sec);
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleStorage = () => setToken(localStorage.getItem("token") || "");
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setToken("");
    setMenuOpen(false);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav
      className={`fixed top-0 z-50 w-full backdrop-blur transition-all duration-300 ${
        scrolled ? "bg-black/90 shadow-lg" : "bg-black/60"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <h2
          className="cursor-pointer text-lg font-bold text-white transition hover:text-green-300"
          onClick={() => {
            navigate("/");
            handleNavClick("home");
          }}
        >
          PujaSetu
        </h2>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-white/10 text-white transition hover:bg-white/20 md:hidden fixed right-4 top-4 z-50"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            <span className="text-2xl">{menuOpen ? "✕" : "☰"}</span>
          </button>

          <div className="hidden items-center gap-3 md:flex">
            {sectionIds.map((item) => (
              <span
                key={item}
                onClick={() => handleNavClick(item)}
                className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition-all ${
                  active === item
                    ? "border-emerald-400 bg-emerald-500/25 text-emerald-200"
                    : "border-white/20 text-white hover:border-white hover:bg-white/20"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </span>
            ))}

            {token ? (
              <span
                className="cursor-pointer rounded-full border border-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20"
                onClick={handleLogout}
              >
                Logout
              </span>
            ) : (
              <span
                className="cursor-pointer rounded-full border border-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20"
                onClick={() => navigate("/auth")}
              >
                Login / SignUp
              </span>
            )}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-auto max-w-7xl px-4 pb-4 md:hidden sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 rounded-xl border border-white/20 bg-black/90 p-3">
            {sectionIds.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${
                  active === item
                    ? "bg-emerald-500/30 text-emerald-200"
                    : "text-white hover:bg-white/20"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}

            {token ? (
              <button
                onClick={handleLogout}
                className="w-full rounded-lg border border-white/25 px-3 py-2 text-left text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/auth");
                }}
                className="w-full rounded-lg border border-white/25 px-3 py-2 text-left text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Login / SignUp
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
