import React from "react";
import { Link } from "react-router-dom";
import www from "../assets/Web-Development.jpeg";
import ggg from "../assets/SEO.jpg";
import seo from "../assets/ai2.png";
import { FaLaptopCode, FaPaintBrush, FaBullhorn } from "react-icons/fa";

const Blogs = () => {
    const blogs = [
        {
            id: 1,
            title: "Top 10 Web Development Trends in 2025",
            description:
                "Stay ahead of the curve by learning the latest web development technologies including React, Node.js, and more.",
            img: www,
            icon: <FaLaptopCode size={20} className="text-blue-500" />,
            date: "Dec 04, 2025",
        },
        {
            id: 2,
            title: "Master UI/UX Design for Modern Apps",
            description:
                "Enhance your design skills with expert guidance on Adobe Photoshop, Illustrator, and UI/UX principles.",
            img: ggg,
            icon: <FaPaintBrush size={20} className="text-purple-500" />,
            date: "Oct 16, 2025",
        },
        {
            id: 3,
            title: "Boost Your Brand With Digital Marketing",
            description:
                "Learn SEO, Google Ads, and social media marketing strategies to grow your online presence effectively.",
            img: seo,
            icon: <FaBullhorn size={20} className="text-red-500" />,
            date: "Sep 08, 2025",
        },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="text-center mb-16 px-4 md:px-0">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    Blog Highlights
                </h2>
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                    Explore the latest insights, trends, and strategies in web development,
                    design, and digital marketing to stay ahead in your career and business.
                </p>
            </div>

            <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
                {blogs.map((blog) => (
                    <div
                        key={blog.id}
                        className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
                    >
                        <img
                            src={blog.img}
                            alt={blog.title}
                            className="w-full h-64 object-cover transform transition-all duration-500 group-hover:scale-105"
                        />

                        {/* Date badge */}
                        <div className="absolute top-4 left-4 flex items-center gap-2 bg-white bg-opacity-80 px-3 py-1 rounded-full shadow-md text-sm font-medium">
                            {blog.icon}
                            <span>{blog.date}</span>
                        </div>

                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center px-4">
                            <h3 className="text-white text-xl font-semibold text-center mt-5 mb-2">
                                {blog.title}
                            </h3>
                            <p className="text-gray-200 text-center mb-4">
                                {blog.description.length > 100
                                    ? blog.description.slice(0, 100) + "..."
                                    : blog.description}
                            </p>
                            <Link
                                to={`/blogs/${blog.id}`}
                                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300"
                            >
                                Read More
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Blogs;
