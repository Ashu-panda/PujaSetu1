import { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import jagaImg from "../assets/jaga.jpg";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

const Auth = () => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState(localStorage.getItem("username") || "");
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("username", username);
      axios.defaults.headers.common["Authorization"] = `Token ${token}`;
    }
  }, [token, username]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    if (!form.username || !form.email || !form.password) {
      return toast.error("Please fill username, email and password.");
    }
    if (form.password !== form.confirmPassword) {
      return toast.error("Password and confirm password must match.");
    }
    try {
      const { data } = await axios.post(`${API_BASE}/auth/signup/`, {
        username: form.username,
        email: form.email,
        password: form.password,
      });
      setToken(data.token);
      setUsername(data.username);
      toast.success(data.message || "Signup successful");
      window.location.href = "/#services";
    } catch (err) {
      const msg = err.response?.data?.error || "Signup failed";
      toast.error(msg);
    }
  };

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      return toast.error("Please enter username and password.");
    }
    try {
      const { data } = await axios.post(`${API_BASE}/auth/login/`, {
        username: form.username,
        password: form.password,
      });
      setToken(data.token);
      setUsername(data.username);
      toast.success(data.message || "Login successful");
      window.location.href = "/#services";
    } catch (err) {
      const msg = err.response?.data?.error || "Login failed";
      toast.error(msg);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE}/auth/logout/`);
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      setToken("");
      setUsername("");
      delete axios.defaults.headers.common["Authorization"];
      toast.success("Logout successful");
    } catch (err) {
      toast.error("Logout failed");
    }
  };


  return (
    <div style={styles.container}>
      <div style={styles.containerOverlay} />
      <ToastContainer position="top-right" autoClose={2500} />
      <div style={styles.card}>
        <h2 style={styles.heading}>Authentication</h2>
        {token ? (
          <>
            <p>Logged in as <strong>{username}</strong></p>
            <button style={styles.btn} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <div style={styles.tabContainer}>
              {['login', 'signup'].map((tab) => (
                <button
                  key={tab}
                  style={mode === tab ? {...styles.tab, ...styles.activeTab} : styles.tab}
                  onClick={() => setMode(tab)}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              style={styles.input}
              placeholder="Username"
            />

            {mode === 'signup' && (
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                style={styles.input}
                placeholder="Email"
              />
            )}

            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              style={styles.input}
              placeholder="Password"
            />

            {mode === 'signup' && (
              <input
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                style={styles.input}
                placeholder="Confirm Password"
              />
            )}

            <button
              style={styles.btn}
              onClick={mode === 'signup' ? handleSignup : handleLogin}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.btnHover)}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(237, 16, 123, 0.25)';
              }}
            >
              {mode === 'signup' ? 'Sign Up' : 'Login'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundImage: `url(${jagaImg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    padding: '20px',
  },
  containerOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.15)',
    zIndex: 1,
  },
  card: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: '440px',
    background: 'rgba(255, 255, 255, 0.10)',
    borderRadius: '24px',
    padding: '30px',
    boxShadow: '0 20px 45px rgba(0, 0, 0, 0.20)',
    textAlign: 'center',
    backdropFilter: 'blur(14px)',
    transition: 'transform 0.35s ease, box-shadow 0.35s ease',
    border: '1px solid rgba(255,255,255,0.4)',
  },
  heading: {
    marginBottom: '20px',
    color: '#1f2937',
  },
  tabContainer: {
    marginBottom: '18px',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
  },
  tab: {
    flex: 1,
    border: '1px solid #eab8c9',
    borderRadius: '10px',
    padding: '10px',
    background: '#ffebf4',
    cursor: 'pointer',
    color: '#7f1d6a',
    fontWeight: '700',
    transition: 'all 0.2s ease',
  },
  activeTab: {
    background: '#f472b6',
    color: '#fff',
    boxShadow: '0 6px 12px rgba(176, 0, 76, 0.25)',
  },
  input: {
    width: '100%',
    borderRadius: '10px',
    border: '1px solid #f9a8d4',
    padding: '12px 14px',
    margin: '10px 0',
    fontSize: '15px',
    boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.08)',
  },
  btn: {
    width: '100%',
    padding: '12px 14px',
    marginTop: '14px',
    borderRadius: '12px',
    border: 'none',
    color: '#fff',
    fontWeight: '700',
    background: 'linear-gradient(45deg, #fb7185, #ec4899)',
    cursor: 'pointer',
    boxShadow: '0 10px 20px rgba(237, 16, 123, 0.25)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  btnHover: {
    transform: 'translateY(-2px)',
    boxShadow: '0 14px 24px rgba(237, 16, 123, 0.35)',
  },
};

export default Auth;
