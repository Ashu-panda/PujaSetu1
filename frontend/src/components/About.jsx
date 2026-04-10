import { useEffect, useState } from "react";
import useResponsive from "../hooks/useResponsive";
import nana3 from "../assets/nana3.jpeg";
import nana2 from "../assets/nana2.jpeg";
import nana1 from "../assets/nana1.jpeg";
import gptNana from "../assets/gptNana.png";
import jaga_temple from "../assets/jaga_temple.webp";

const About = () => {
  const { isMobile } = useResponsive();
  const [lang, setLang] = useState("en");
  const [imageIndex, setImageIndex] = useState(0);
  const images = [nana3, nana2, nana1, gptNana];

  useEffect(() => {
    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [images.length]);

  const text = {
    en: {
      heading: "About Sri Pt. Susanta Kumar Panda:",
      paragraph1:
        "Pt. Susanta Kumar Panda is a highly respected Vedic pandit with over 25 years of experience in performing sacred Hindu rituals and pujas. Based in Odisha, he combines a deep understanding of Vedic scriptures with a compassionate approach, helping families create auspicious ceremonies for every life event.",
      paragraph2:
        "He has successfully performed pujas for thousands of families at auspicious occasions, bringing happiness, peace, and prosperity into their lives.",
      list: [
        "Over 25 years performing Satyanarayan, Griha Pravesh, Marriage, Navagraha, Rudrabhishek, and more",
        "Expert in Vedic chanting, mantra sadhana, and traditional homams",
        "Personalized puja planning and guidance for health, wealth, education, and family harmony",
        "Available for both in-home and temple ceremonies across Odisha and nearby regions",
        "Strong client trust, repeat bookings, and positive testimonials",
      ],
      paragraph3:
        "He believes in purity, devotion, and proper adherence to Vedic rituals. Every puja is designed to create harmony between mind, body, and spirit, with the purpose of bringing long-lasting peace and prosperity to your home.",
    },
    hi: {
      heading: "पंडित सुशांत कुमार पांडा जी के बारे में:-",
      paragraph1:
        "पंडित सुशांत कुमार पांडा एक अत्यंत अनुभवी और प्रतिष्ठित वैदिक पंडित हैं, जिनके पास 25+ वर्षों का समृद्ध अनुभव है। ओडिशा में स्थित, वे वेदों और शास्त्रों की गहरी समझ के साथ हर प्रकार की पूजा एवं धार्मिक अनुष्ठानों को पूर्ण विधि-विधान से संपन्न कराते हैं।",
      paragraph2:
        "उन्होंने हजारों परिवारों के लिए शुभ अवसरों पर सफलतापूर्वक पूजा-पाठ कराकर उनके जीवन में सुख, शांति और समृद्धि लाई है।",
      list: [
        "25+ वर्षों का अनुभव: सत्यनारायण पूजा, गृह प्रवेश, विवाह, नवग्रह पूजा, रुद्राभिषेक आदि",
        "वैदिक मंत्रोच्चारण, मंत्र साधना और पारंपरिक हवन/यज्ञ में विशेषज्ञ",
        "स्वास्थ्य, धन, शिक्षा और पारिवारिक सुख-शांति के लिए व्यक्तिगत पूजा मार्गदर्शन",
        "ओडिशा और आसपास के क्षेत्रों में घर एवं मंदिर दोनों स्थानों पर सेवा उपलब्ध",
        "ग्राहकों का गहरा विश्वास, बार-बार बुकिंग और सकारात्मक अनुभव",
      ],
      paragraph3:
        "पंडित जी का मानना है कि प्रत्येक पूजा शुद्धता, श्रद्धा और सही विधि से की जानी चाहिए। हर अनुष्ठान का उद्देश्य मन, शरीर और आत्मा के बीच संतुलन स्थापित करना है, जिससे आपके जीवन में स्थायी शांति, सफलता और समृद्धि आए।",
    },
    or: {
      heading: "ପଣ୍ଡିତ ସୁଶାନ୍ତ କୁମାର ପଣ୍ଡା ଜୀ ଙ୍କ ବିଷୟରେ: -",
      paragraph1:
        "ପଣ୍ଡିତ ସୁଶାନ୍ତ କୁମାର ପଣ୍ଡା ଜଣେ ଅତ୍ୟନ୍ତ ଅଭିଜ୍ଞ ଏବଂ ପ୍ରତିଷ୍ଠିତ ବୈଦିକ ପଣ୍ଡିତ ଯାହାଙ୍କର 25+ ବର୍ଷର ସମୃଦ୍ଧ ଅଭିଜ୍ଞତା ଅଛି। ଓଡ଼ିଶାରେ ଅବସ୍ଥାପିତ, ସେ ବେଦ ଏବଂ ଶାସ୍ତ୍ରଗୁଡ଼ିକର ଗଭୀର ଜ୍ଞାନ ସହିତ ସମ୍ପୂର୍ଣ୍ଣ ରୀତିନୀତି ସହିତ ସମସ୍ତ ପ୍ରକାରର ପୂଜା ଏବଂ ଧାର୍ମିକ ରୀତିନୀତି କରନ୍ତି।",
      paragraph2:
        "ସେ ହଜାର ହଜାର ପରିବାର ପାଇଁ ଶୁଭ ଅବସରରେ ସଫଳତାର ସହିତ ପୂଜା କରିଛନ୍ତି ଏବଂ ସେମାନଙ୍କ ଜୀବନରେ ସୁଖ, ଶାନ୍ତି ଏବଂ ସମୃଦ୍ଧି ଆଣିଛନ୍ତି।",
      list: [
        "୨୫+ ବର୍ଷର ଅଭିଜ୍ଞତା: ସତ୍ୟନାରାୟଣ ପୂଜା, ଗୃହ ପ୍ରବେଶ, ବିବାହ, ନବଗ୍ରହ ପୂଜା, ରୁଦ୍ରାଭିଷେକ, ଇତ୍ୟାଦି।",
        "ବୈଦିକ ଜପ, ମନ୍ତ୍ର ସାଧନା ଏବଂ ପାରମ୍ପରିକ ହବନ/ଯଜ୍ଞରେ ବିଶେଷଜ୍ଞ।",
        "ସ୍ୱାସ୍ଥ୍ୟ, ଧନ, ଶିକ୍ଷା ଏବଂ ପାରିବାରିକ ସୁଖ ଏବଂ ଶାନ୍ତି ପାଇଁ ବ୍ୟକ୍ତିଗତ ପୂଜା ମାର୍ଗଦର୍ଶନ।",
        "ଓଡ଼ିଶା ଏବଂ ଆଖପାଖ ଅଞ୍ଚଳର ଘର ଏବଂ ମନ୍ଦିର ଉଭୟରେ ଉପଲବ୍ଧ।",
        "ଦୃଢ଼ ଗ୍ରାହକ ବିଶ୍ୱାସ, ପୁନରାବୃତ୍ତି ବୁକିଂ ଏବଂ ସକାରାତ୍ମକ ଅଭିଜ୍ଞତା।",
      ],
      paragraph3:
        "ପଣ୍ଡିତଜୀ ବିଶ୍ୱାସ କରନ୍ତି ଯେ ପ୍ରତ୍ୟେକ ପୂଜା ପବିତ୍ରତା, ନିଷ୍ଠା ଏବଂ ସଠିକ୍ ପଦ୍ଧତିରେ କରାଯିବା ଉଚିତ। ପ୍ରତ୍ୟେକ ପୂଜାର ଉଦ୍ଦେଶ୍ୟ ହେଉଛି ମନ, ଶରୀର ଏବଂ ଆତ୍ମା ​​ମଧ୍ୟରେ ସନ୍ତୁଳନ ସ୍ଥାପନ କରିବା, ଯାହା ଆପଣଙ୍କ ଜୀବନରେ ସ୍ଥାୟୀ ଶାନ୍ତି, ସଫଳତା ଏବଂ ସମୃଦ୍ଧି ଆଣିଥାଏ।",
    },
  };

  const current = text[lang];

  return (
    <section
      id="about"
      className="min-h-screen bg-cover bg-center bg-no-repeat px-4 py-16 sm:px-8 md:py-24"
      style={{ backgroundImage: `url(${jaga_temple})` }}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-8 rounded-xl bg-black/40 px-4 py-8 shadow-2xl backdrop-blur sm:px-8 md:flex-row md:gap-10 md:px-10 md:py-12">
        <div className="flex w-full items-center justify-center">
          <div className="rounded-2xl bg-white/20 p-2 backdrop-blur-md">
            <img
              src={images[imageIndex]}
              alt={`Pandit image ${imageIndex + 1}`}
              className="h-[320px] w-full max-w-[360px] rounded-xl object-contain shadow-xl md:h-[360px]"
            />
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <div className="rounded-2xl bg-black/60 p-5 text-white shadow-lg md:p-7">
            <h2 className={`mb-4 text-center text-3xl font-extrabold text-white ${isMobile ? "text-2xl" : "text-4xl"}`}>
              {current.heading}
            </h2>

            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              {[
                { key: "en", label: "English" },
                { key: "hi", label: "Hindi" },
                { key: "or", label: "Odia" },
              ].map((btn) => (
                <button
                  key={btn.key}
                  onClick={() => setLang(btn.key)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    lang === btn.key
                      ? "bg-emerald-500 text-white"
                      : "bg-white/25 text-white hover:bg-white/40"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <p className={`text-base leading-relaxed ${isMobile ? "text-sm" : "text-base"}`}>
                {current.paragraph1}
              </p>
              <p className={`text-base leading-relaxed ${isMobile ? "text-sm" : "text-base"}`}>
                {current.paragraph2}
              </p>

              <ul className={`list-inside list-disc space-y-2 ${isMobile ? "text-sm" : "text-base"}`}>
                {current.list.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <p className={`text-base leading-relaxed ${isMobile ? "text-sm" : "text-base"}`}>
                {current.paragraph3}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
