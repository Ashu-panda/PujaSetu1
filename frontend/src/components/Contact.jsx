import { useState } from "react";
import useResponsive from "../hooks/useResponsive";
import axios from "axios";
import { FaPhoneAlt, FaUser, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";

const Contact = () => {
  const phoneNumber = "919348178321";
  const { isMobile } = useResponsive();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.name || !formData.phone || !formData.service || !formData.date) {
      toast.error("Please fill all required fields!");
      return false;
    }
    if (formData.phone.length !== 10) {
      toast.error("Enter valid phone number!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      await axios.post("http://127.0.0.1:8000/api/bookings/", formData);
      toast.success("Booking submitted successfully 🎉");

      const message = `Namaste 🙏, mera naam ${formData.name}\nPhone: ${formData.phone}\nPuja: ${formData.service}\nDate: ${formData.date}\nAddress: ${formData.address}`;
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank");
      setFormData({ name: "", phone: "", service: "", date: "", address: "" });
    } catch (error) {
      toast.error("Something went wrong!");
    }
    setLoading(false);
  };

  return (
    <section id="contact" className="min-h-screen bg-gradient-to-tr from-pink-50 to-orange-50 px-4 py-16 sm:px-6 md:px-10">
      <ToastContainer />

      <div className="mx-auto max-w-2xl rounded-3xl bg-white/80 p-8 shadow-2xl backdrop-blur">
        <div className="mb-8 inline-block rounded-full bg-white/80 px-6 py-2 text-lg font-bold text-slate-800 shadow-md">
          📿 Contact & Book Puja
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {[
            { icon: <FaUser />, name: "name", placeholder: "Your Name", type: "text" },
            { icon: <FaPhoneAlt />, name: "phone", placeholder: "Phone Number", type: "text" },
          ].map((field) => (
            <div key={field.name} className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white p-3">
              <span className="text-slate-500">{field.icon}</span>
              <input
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                type={field.type}
                placeholder={field.placeholder}
                className="w-full border-0 bg-transparent p-0 text-sm outline-none"
              />
            </div>
          ))}

          <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white p-3">
            <FaCalendarAlt className="text-slate-500" />
            <input
              name="date"
              value={formData.date}
              onChange={handleChange}
              type="date"
              className="w-full border-0 bg-transparent p-0 text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white p-3">
            <FaMapMarkerAlt className="text-slate-500" />
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
              rows={3}
              className="w-full border-0 bg-transparent p-0 text-sm outline-none"
            />
          </div>

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="rounded-xl border border-slate-300 bg-white p-3 text-sm outline-none"
          >
            <option value="">Select Puja</option>
            <option>Satyanarayan Puja</option>
            <option>Griha Pravesh</option>
            <option>Marriage Puja</option>
            <option>Navagraha Puja</option>
            <option>Rudrabhishek</option>
            <option>Thread Ceremony(Upanayanam)</option>
            <option>Sankranti Homam/Yagya</option>
            <option>Chandi Path</option>
            <option>Ganesh Puja</option>
            <option>Saraswati Puja</option>
            <option>Lakshmi Puja</option>
          </select>

          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3 text-white font-semibold shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-wait disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Book Now"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
