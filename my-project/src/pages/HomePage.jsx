import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Folder,
  Layout,
  FileText,
  MessageSquare,
} from "lucide-react";
import Homeimg1 from "/homeImg1.jpeg";
import Homeimg2 from "/homeImg2.jpeg";
import Homeimg3 from "/homeImg3.jpeg"
import Homeimg4 from "/homeImg4.jpeg"


const HeroSection = () => {
  const [activeFeature, setActiveFeature] = useState(null);
  const [imgUrl, setImgUrl] = useState("");
  const [autoPlayDone, setAutoPlayDone] = useState(false);
  const [scrollY, setScrollY] = useState(0); // scroll position

  const features = [
    { name: "Project", icon: <Folder size={20} />, desc: "An integrated project space for tasks, docs, and communication.", img: Homeimg1 },
    { name: "Board", icon: <Layout size={20} />, desc: "An infinite canvas for diagrams, wireframes, and whiteboards.", img: Homeimg2 },
    { name: "Docs", icon: <FileText size={20} />, desc: "Clutter-free docs to align your team and move work forward.", img: Homeimg3 },
    { name: "Posts", icon: <MessageSquare size={20} />, desc: "A mindful approach to team communication free from noise.", img: Homeimg4 },
  ];

  // Auto-play features
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setActiveFeature(features[index].name);
      setImgUrl(features[index].img);
      index++;
      if (index >= features.length) {
        clearInterval(interval);
        setAutoPlayDone(true);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleFeatureClick = (feature) => {
    if (autoPlayDone) {
      setActiveFeature(feature.name);
      setImgUrl(feature.img);
    }
  };

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
const titleTransform = `translateY(${scrollY * 0.2}px) rotateX(${scrollY * 0.05}deg) scale(${1 + scrollY * 0.0005})`;
const subtitleTransform = `translateY(${scrollY * 0.15}px) rotateX(${scrollY * 0.03}deg) scale(${1 + scrollY * 0.0003})`;
const buttonTransform = `translateY(${scrollY * 0.1}px) scale(${1 + scrollY * 0.0004})`;


  return (
    <section
      className="relative text-center w-full min-h-[150vh] flex flex-col justify-center rounded-t-[800px] overflow-hidden mt-30"
      style={{
        backgroundImage: "url('/imghome.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="z-10 flex flex-col items-center justify-center h-full px-4">
        {/* Title */}
        <h2
          style={{ transform: titleTransform }}
          className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-6 transition-transform duration-200 ease-out"
        >
          The all-in-one<br /> workspace you'll love
        </h2>
        <h6
          style={{ transform: subtitleTransform }}
          className="text-white mb-8 transition-transform duration-200 ease-out"
        >
          Think it. Plan it. Build it. Without switching apps.
        </h6>

        
        <button
          style={{ transform: buttonTransform }}
          className="px-8 py-4 bg-purple-900 text-white font-bold rounded-lg shadow-lg hover:bg-purple-700 transition flex items-center gap-3 mx-auto"
        >
          Get Started Free <ArrowRight size={22} />
        </button>

        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.name}
              onClick={() => handleFeatureClick(feature)}
              className={`relative px-6 py-6 bg-white/90 backdrop-blur-md text-purple-900 font-semibold rounded-xl shadow-md cursor-pointer transition flex flex-col gap-2 
                ${activeFeature === feature.name ? "border-2 border-purple-600" : "hover:bg-purple-100"}`}
            >
              <div className="flex items-center gap-2">
                {feature.icon}
                <span>{feature.name}</span>
              </div>
              <p className="text-sm text-gray-600">{feature.desc}</p>

              {activeFeature === feature.name && (
                <div className="absolute bottom-0 left-0 h-1 bg-purple-600 animate-[growLine_2.8s_linear]" />
              )}
            </div>
          ))}
        </div>

       
        {imgUrl && (
          <div className="mt-12 w-[90%] md:w-[70%] mx-auto rounded-2xl overflow-hidden shadow-md border border-purple-200 bg-white transition transform hover:scale-[1.02]">
            <img src={imgUrl} alt={activeFeature} className="w-full h-[500px] object-cover" />
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes growLine {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}
      </style>
    </section>
  );
};

export default HeroSection;