import { FaLaptopCode, FaPaintBrush, FaSearch, FaBullhorn, FaVideo, FaUsers } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Services = () => {

    const Digital = [
        {
            id: 1,
            title: "Full Stack Web Development",
            purpose: "Build complete web applications using modern technologies.",
            icon: <FaLaptopCode size={60} className="text-white mx-auto mb-4" />,
            bg: "bg-gradient-to-br from-blue-500 to-cyan-400",
        },
        {
            id: 2,
            title: "Graphic Design Masterclass",
            purpose: "Create stunning visuals and professional designs.",
            icon: <FaPaintBrush size={60} className="text-white mx-auto mb-4" />,
            bg: "bg-gradient-to-br from-pink-500 to-rose-400",
        },
        {
            id: 3,
            title: "SEO",
            purpose: "Increase website visibility and attract more visitors.",
            icon: <FaSearch size={60} className="text-white mx-auto mb-4" />,
            bg: "bg-gradient-to-br from-purple-500 to-indigo-400",
        },
        {
            id: 4,
            title: "Digital Marketing",
            purpose: "Promote products and services effectively online.",
            icon: <FaBullhorn size={60} className="text-white mx-auto mb-4" />,
            bg: "bg-gradient-to-br from-orange-500 to-yellow-400",
        },
        {
            id: 5,
            title: "Video Editing",
            purpose: "Produce engaging videos for marketing and social media.",
            icon: <FaVideo size={60} className="text-white mx-auto mb-4" />,
            bg: "bg-gradient-to-br from-red-500 to-orange-400",
        },
        {
            id: 6,
            title: "Social Media Marketing",
            purpose: "Grow your brand and audience across social platforms.",
            icon: <FaUsers size={60} className="text-white mx-auto mb-4" />,
            bg: "bg-gradient-to-br from-green-500 to-emerald-400",
        },
    ];

    return (
        <section className="cursor-pointer py-25 bg-white">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-black">
                Our Digital Services
            </h2>
            <p className="text-lg text-center mb-14 text-gray-700">
                We provide complete digital solutions to help you grow your skill and your business
            </p>

            <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
                {Digital.map((service) => (
                    <Link
                        to={`/service/${service.id}`}
                        key={service.id}
                        className={`${service.bg} rounded-2xl shadow-xl text-white hover:shadow-2xl hover:scale-105 transform transition-all duration-300 p-6 flex flex-col items-center`}
                    >
                        {service.icon}
                        <h3 className="text-xl font-semibold text-center mb-3">{service.title}</h3>
                        <p className="text-white/90 text-center mb-6">{service.purpose}</p>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Services;
