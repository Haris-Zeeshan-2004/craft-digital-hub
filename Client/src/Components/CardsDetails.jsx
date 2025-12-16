import { useParams, useNavigate } from "react-router-dom";
import webDev from "../assets/wb.avif";
import graphicDesign from "../assets/ggg-02.jpg";
import digitalMarketing from "../assets/digii.jpg";

const CardsDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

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
                "MERN Stack Developer",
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

    const service = services.find((s) => s.id === parseInt(id));

    if (!service) return <p>Service not found</p>;

    return (
        <div className="pt-30 md:py-25 px-6 bg-white">
            <div className="flex flex-col md:flex-row gap-5 justify-between">
                <div>
                    <h1 className="text-4xl font-bold mb-1">{service.title}</h1>
                    <p className="mb-4 text-lg">{service.description}</p>
                    <p className="mb-2 text-lg">
                        <strong>Duration:</strong> {service.duration}
                    </p>
                    <p className="mb-2 text-lg font-medium">
                        <strong>Price:</strong> {service.price}
                    </p>
                    <div className="mb-4">
                        <strong>Benefits:</strong>
                        <ul className="list-disc text-lg list-inside">
                            {service.benefits.map((benefit, index) => (
                                <li key={index}>{benefit}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Enquiry Button */}
                    <button
                        onClick={() =>
                            navigate("/studentenquiry", { state: { course: service.title } })
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors mt-4"
                    >
                        Enquire Now
                    </button>
                </div>

                <img
                    src={service.img}
                    alt={service.title}
                    className="w-full max-w-lg md:max-w-md rounded-2xl mb-6"
                />
            </div>
        </div>
    );
};

export default CardsDetails;
