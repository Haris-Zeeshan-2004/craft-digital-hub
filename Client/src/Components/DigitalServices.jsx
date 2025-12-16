import { Link } from "react-router-dom";
import {
    FaLaptopCode,
    FaPaintBrush,
    FaSearch,
    FaBullhorn,
    FaVideo,
    FaUsers,
} from "react-icons/fa";

const DigitalServices = () => {
    const services = [
        {
            id: 1,
            title: "Web Development",
            purpose: "Professional and responsive business websites.",
            icon: <FaLaptopCode size={60} className="text-[#00B0D0] mx-auto mb-4" />,
        },
        {
            id: 2,
            title: "Graphic Designing",
            purpose: "Branding, logos, posters, and social media designs.",
            icon: <FaPaintBrush size={60} className="text-[#00B0D0] mx-auto mb-4" />,
        },
        {
            id: 3,
            title: "SEO Services",
            purpose: "Rank your business higher and get organic traffic.",
            icon: <FaSearch size={60} className="text-[#00B0D0] mx-auto mb-4" />,
        },
        {
            id: 4,
            title: "Digital Marketing",
            purpose: "Grow your brand with targeted digital campaigns.",
            icon: <FaBullhorn size={60} className="text-[#00B0D0] mx-auto mb-4" />,
        },
        {
            id: 5,
            title: "Video Editing",
            purpose: "Professional video ads, promos, and social media reels.",
            icon: <FaVideo size={60} className="text-[#00B0D0] mx-auto mb-4" />,
        },
        {
            id: 6,
            title: "Social Media Management",
            purpose: "Complete Instagram, Facebook, and TikTok management.",
            icon: <FaUsers size={60} className="text-[#00B0D0] mx-auto mb-4" />,
        },
    ];

    return (
        <section className="py-12 bg-white">
            <h2 className="text-3xl font-bold text-center mb-4">Our Digital Services</h2>
            <p className="text-center text-gray-600 mb-10">
                We provide professional digital solutions to grow your business.
            </p>

            <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
                {services.map((service) => (
                    <Link
                        to={`/service/${service.id}`}
                        key={service.id}
                        className="bg-white rounded-2xl shadow-xl hover:scale-105 transition-all p-6 text-center"
                    >
                        {service.icon}
                        <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                        <p className="text-gray-600">{service.purpose}</p>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default DigitalServices;
