import React from "react";
import { Link } from "react-router-dom";
import www from "../assets/wb.avif";
import ggg from "../assets/ggg-02.jpg";
import seo from "../assets/digii.jpg";
import Testimonials from "../Components/Testimonial";

const Course = () => {
  const courses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      description:
        "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB — all in one complete course.",
      img: www,
      price: "PKR 9,999",
      duration: "3 Months",
      benefits: [
        "Responsive Websites",
        "React & Node.js Skills",
        "MongoDB & Backend Integration",
      ],
    },
    {
      id: 2,
      title: "Graphic Design Masterclass",
      description:
        "Master Adobe Photoshop, Illustrator, and design principles for modern creative work.",
      img: ggg,
      price: "PKR 7,899",
      duration: "2 Months",
      benefits: ["Logo Design", "Brand Guidelines", "Marketing Material"],
    },
    {
      id: 3,
      title: "Digital Marketing & SEO",
      description:
        "Grow your business online with SEO, Google Ads, and social media marketing techniques.",
      img: seo,
      price: "PKR 4,499",
      duration: "1.5 Months",
      benefits: ["SEO Optimization", "Social Media Ads", "Analytics Reports"],
    },
  ];

  return (
    <section className="bg-white py-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-black">
        Explore Our Trainings
      </h2>

      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl shadow-lg cursor-pointer hover:shadow-xl hover:scale-105 transform transition-all duration-300"
          >
            <img
              src={course.img}
              alt={course.title}
              className="w-full object-cover rounded-t-2xl mb-6"
            />

            <h3 className="text-xl font-semibold px-3 text-gray-800 mb-3">
              {course.title}
            </h3>

            <p className="text-gray-600 px-3 mb-4">{course.description}</p>

            <div className="text-center  px-4 my-6 ">
              {/* <p className="text-blue-500 text-2xl font-bold">{course.price}</p> */}

              <Link
                to={`/card/${course.id}`}
                className="bg-blue-500 text-white text-lg font-medium px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        ))}
      </div>

      <Testimonials />
    </section>
  );
};

export default Course;
