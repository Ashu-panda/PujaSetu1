import { useEffect, useState } from "react";
import { motion } from "framer-motion";
 
const reviews = [
  {
    name: "Ramesh Kumar",
    rating: 5,
    text: "Pandit ji ne hamari shaadi mein aisa puja kiya, ki ghar mein shanti aur samriddhi aa gayi.",
    avatar: "https://i.pravatar.cc/100?img=1",
  },
  {
    name: "Meera Sahu",
    rating: 5,
    text: "Navagraha puja ke baad ghar ka mahaul positive ho gaya.",
    avatar: "https://i.pravatar.cc/100?img=2",
  },
  {
    name: "Anil Rathore",
    rating: 4,
    text: "Pandit ji ka vyavahar aur professionalism bahut accha hai.",
    avatar: "https://i.pravatar.cc/100?img=3",
  },
  {
    name: "Susama Thakur",
    rating: 5,
    text: "पंडित जी ने हमारे गृह प्रवेश में बहुत ही शुद्ध और विधि-विधान से पूजा कराई। पूरे घर में सकारात्मक ऊर्जा और शांति का अनुभव हुआ। हम बहुत संतुष्ट हैं।",
    avatar: "https://i.pravatar.cc/100?img=4"
  },
  {
    name: "Sunita Patel",
    rating: 5,
    text: "Unki preparation aur guidance bahut hi detailed thi.",
    avatar: "https://i.pravatar.cc/100?img=4",
  },
  {
    name: "Debashish & Priya",
    rating: 5,
    text: "ପଣ୍ଡିତ ସୁଶାନ୍ତ କୁମାର ପଣ୍ଡା ଆମ ବିବାହର ସମସ୍ତ ରୀତିନୀତି ବହୁତ ଯତ୍ନର ସହିତ କରିଥିଲେ। ତାଙ୍କର ଆଚରଣ ଏବଂ ଜ୍ଞାନ ଉଭୟ ଆଶ୍ଚର୍ଯ୍ୟଜନକ।",
    avatar: "https://i.pravatar.cc/100?img=3",
  },
  {
    name: "Rajesh Nanda",
    rating: 5,
    text: "Ved aur shastra ka unka gyaan bahut gehra hai.",
    avatar: "https://i.pravatar.cc/100?img=5",
  },
 
];
 
const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
 
  // 🔥 Auto scroll with pause
  useEffect(() => {
    if (paused) return;
 
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2500);
 
    return () => clearInterval(interval);
  }, [paused]);
 
  const getPosition = (i) => {
    const total = reviews.length;
    const pos = (i - index % total + total) % total;
 
    if (pos === 0) return "center";
    if (pos === 1) return "right";
    if (pos === total - 1) return "left";
    return "hidden";
  };
 
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>What Our Customers Say</h2>
 
      <div
        style={styles.carousel}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {reviews.map((review, i) => {
          const position = getPosition(i);
          if (position === "hidden") return null;
 
          return (
            <motion.div
              key={i}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.x < -50) setIndex((prev) => prev + 1);
                if (info.offset.x > 50) setIndex((prev) => prev - 1);
              }}
              animate={{
                x:
                  position === "center"
                    ? 0
                    : position === "left"
                    ? -320
                    : 320,
                scale: position === "center" ? 1.1 : 0.85,
                opacity: position === "center" ? 1 : 0.4,
              }}
              transition={{ duration: 0.6 }}
              style={{
                ...styles.card,
                zIndex: position === "center" ? 3 : 1,
                boxShadow:
                  position === "center"
                    ? "0 25px 60px rgba(0,0,0,0.7)"
                    : "0 10px 25px rgba(0,0,0,0.3)",
              }}
            >
              {/* Avatar */}
              <img src={review.avatar} style={styles.avatar} />
 
              {/* Stars */}
              <div style={styles.stars}>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>
 
              {/* Text */}
              <p style={styles.text}>{review.text}</p>
 
              {/* Name */}
              <p style={styles.name}>— {review.name}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
 
const styles = {
  section: {
    padding: "100px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    color: "#fff",
  },
 
  heading: {
    fontSize: "34px",
    marginBottom: "60px",
    letterSpacing: "1px",
  },
 
  carousel: {
    position: "relative",
    height: "280px",
    maxWidth: "900px",
    margin: "auto",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
 
  card: {
    position: "absolute",
    width: "280px",
    left: "50%",
    transform: "translateX(-50%)",
    padding: "25px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.2)",
  },
 
  avatar: {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    marginBottom: "10px",
    border: "2px solid #fff",
  },
 
  stars: {
    color: "#ffd700",
    marginBottom: "10px",
  },
 
  text: {
    fontSize: "14px",
    marginBottom: "10px",
  },
 
  name: {
    fontWeight: "bold",
    fontSize: "13px",
  },
};
 
export default Testimonials;