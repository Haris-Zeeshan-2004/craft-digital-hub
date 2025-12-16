import { useState, useEffect } from "react";
import coding from "../assets/coding.webp";
import lap from "../assets/laptop-11.jpg";
import team from "../assets/team-01.jpg";
import ai from "../assets/ggg-2.jpg";

export default function Hero() {
    const slides = [
        { img: coding, title: "Websites that Derive sales", description: "Professional Websites Crafted to Maximize Conversions and Boost Sales" },
        { img: lap, title: "Position Your Brand at the Forefront of Google Search", description: "Helping Your Business Achieve Top Google Rankings and Maximum Online Visibility" },
        { img: team, title: "Results that grow your business", description: "Providing Targeted Solutions That Maximize Your Growth and Brand Visibility" },
        { img: ai, title: "Transforming Ideas Into Visual Excellence", description: "Professional Websites Crafted to Maximize Conversions and Boost Sales." },
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((i) => (i + 1) % slides.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[400px] sm:h-[620px] mb-10 overflow-hidden rounded-xl">

            {slides.map((slide, i) => (
                <div
                    key={i}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100 z-20" : "opacity-0 z-10"}`}
                    style={{
                        backgroundImage: `url(${slide.img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backfaceVisibility: "hidden",
                        transform: "translateZ(0)",
                        animation: i === index ? "zoomIn 5s ease forwards" : "none",
                    }}
                >

                    <div className="absolute inset-0 bg-black/50 z-15"></div>


                    <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
                        <h2 className={`text-2xl sm:text-4xl font-bold text-white drop-shadow-lg transition-all duration-1000 ease-out ${i === index ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                            {slide.title}
                        </h2>
                        <p className={`mt-4 text-sm sm:text-2xl text-white drop-shadow-lg transition-all duration-1000 ease-out ${i === index ? "translate-y-0 opacity-100 delay-300" : "translate-y-6 opacity-0"}`}>
                            {slide.description}
                        </p>
                    </div>
                </div>
            ))}


            <button onClick={() => setIndex(index === 0 ? slides.length - 1 : index - 1)} className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/60 text-white p-4 rounded-full shadow-lg z-30">❮</button>
            <button onClick={() => setIndex((index + 1) % slides.length)} className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/60 text-white p-4 rounded-full shadow-lg z-30">❯</button>


            <div className="absolute bottom-4 w-full flex justify-center gap-3 z-30">
                {slides.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-3 h-3 rounded-full cursor-pointer transition ${index === i ? "bg-white" : "bg-gray-500"}`}
                    ></div>
                ))}
            </div>


            <style>{`
        @keyframes zoomIn {
          0% { transform: scale(1); }
          100% { transform: scale(1.18); }
        }
      `}</style>
        </div>
    );
}
