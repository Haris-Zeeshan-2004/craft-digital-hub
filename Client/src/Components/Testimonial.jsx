import React from "react";
import { FaComments, FaStar } from "react-icons/fa";
import ali from "../assets/profile_img_1.png"; 
import sarah from "../assets/profile_img_2.png";
import ayesha from "../assets/profile_img3.png";

const Testimonials = () => {
    const feedbacks = [
        {
            name: "Danish Khan",
            role: "SEO Student",
            message: "“Craft Digital Hub transformed my design skills! The mentors are professional, and the projects feel real-world ready.”",
            rating: 5,
            img: sarah,
        },
        {
            name: "Ali Raza",
            role: "Full Stack Developer",
            message: "“The best online learning experience I've had. Their React and Node.js courses helped me land a remote job.”",
            rating: 4,
            img: ali,
        },
        {
            name: "Ayesha Malik",
            role: "Digital Marketing",
            message: "“I loved how interactive and practical every lesson was. The community support is just amazing!”",
            rating: 5,
            img: ayesha,
        },
    ];

    return (
        <section className="bg-white pt-16 px-6 md:px-20">
            <div className="flex items-center justify-center gap-3 mb-12">
                <FaComments className="text-blue-600 w-8 h-8" />
                <h1 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900">
                    What Our Students Say
                </h1>
            </div>

            <div className="max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {feedbacks.map((fb, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-2xl p-6 flex flex-col cursor-pointer items-center text-center hover:shadow-5xl hover:scale-105 transition-all duration-300"
                    >
                        <img
                            src={fb.img}
                            alt={fb.name}
                            className="w-20 h-20 rounded-full mb-4  border-4 border-blue-400 object-cover"
                        />
                        <p className="text-gray-700 italic mb-4">{fb.message}</p>
                        <h3 className="text-xl font-bold text-gray-900">{fb.name}</h3>
                        <span className="text-blue-600 text-sm mb-2">{fb.role}</span>
                        <div className="flex mt-2">
                            {Array.from({ length: fb.rating }).map((_, i) => (
                                <FaStar key={i} className="text-yellow-400 w-5 h-5" />
                            ))}
                            {Array.from({ length: 5 - fb.rating }).map((_, i) => (
                                <FaStar key={i} className="text-gray-300 w-5 h-5" />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
