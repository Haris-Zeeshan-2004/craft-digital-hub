import React from "react";
import { IoLogoWhatsapp } from "react-icons/io5";
import webDev from "../assets/wb.avif";
import graphicDesign from "../assets/ggg-02.jpg";
import digitalMarketing from "../assets/digii.jpg";
import { Link } from "react-router-dom";

const Cards = () => {
  const services = [
    {
      id: 1,
      title: "Web Development",
      description:
        "We build responsive, high-performance websites with modern technologies.",
      img: webDev,
      duration: "3 Months",
      price: "$500",
      benefits: [
        "Responsive Websites",
        "React & Node.js Skills",
        "WordPress Integration",
      ],
    },
    {
      id: 2,
      title: "Graphic Design & Branding",
      description: "Stunning visuals, logos, and brand identities.",
      img: graphicDesign,
      duration: "2 Months",
      price: "$400",
      benefits: ["Logo Design", "Brand Guidelines", "Marketing Material"],
    },
    {
      id: 3,
      title: "Digital Marketing & SEO",
      description: "Grow your online presence with SEO and paid ads.",
      img: digitalMarketing,
      duration: "1.5 Months",
      price: "$300",
      benefits: ["SEO Optimization", "Social Media Ads", "Analytics Reports"],
    },
  ];

  return (
    <section className="py-15">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
        Our Training
      </h2>

      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md cursor-pointer hover:shadow-xl hover:scale-105 transform transition-all duration-300"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full object-cover rounded-t-2xl mb-6"
            />

            <h3 className="text-xl font-semibold text-center text-gray-800 mb-3">
              {service.title}
            </h3>

            <p className="text-gray-600 px-3 max-w-lg mb-4">{service.description}</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pb-10">
              <Link to={"/contactus"}>
                <button className="flex items-center gap-2 bg-green-500 text-white text-lg font-medium px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300">
                  <IoLogoWhatsapp /> Contact Us
                </button>
              </Link>
              <Link
                to={`/card/${service.id}`}
                className="bg-blue-500 text-white text-lg font-medium px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cards;
