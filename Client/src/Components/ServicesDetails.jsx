import { useParams, Link } from "react-router-dom";
import { CheckCircle, Star } from "lucide-react";
import { IoLogoWhatsapp } from "react-icons/io5";

const ServiceDetail = () => {
    const { id } = useParams();

    // Services data inside the component
    const SERVICES = [
        {
            id: 1,
            title: "Web Development",
            tagline: "Professional and responsive business websites.",
            description:
                "We build modern, responsive, and SEO-friendly websites to help your business grow online.",
            features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Custom CMS", "E-commerce Ready"],
            plans: [
                { name: "Monthly", price: "$60", details: ["5 Pages", "Basic Support", "Hosting Included"] },
                { name: "Yearly", price: "$600", details: ["Unlimited Pages", "Priority Support", "Hosting Included"] },
            ],
        },
        {
            id: 2,
            title: "Graphic Designing",
            tagline: "Branding, logos, posters, and social media designs.",
            description:
                "We create stunning graphics to enhance your brand identity and social media presence.",
            features: ["Logo Design", "Social Media Posts", "Banners", "Flyers", "Brand Guidelines"],
            plans: [
                { name: "Monthly", price: "$50", details: ["5 Designs/Month", "Basic Support"] },
                { name: "Yearly", price: "$500", details: ["Unlimited Designs", "Priority Support"] },
            ],
        },
        {
            id: 3,
            title: "SEO Services",
            tagline: "Rank your business higher and get organic traffic.",
            description:
                "We optimize your website to improve search engine ranking and attract organic visitors.",
            features: ["On-page SEO", "Off-page SEO", "Keyword Research", "Content Optimization", "Analytics Tracking"],
            plans: [
                { name: "Monthly", price: "$70", details: ["Basic Optimization", "5 Keywords"] },
                { name: "Yearly", price: "$700", details: ["Full Optimization", "Unlimited Keywords"] },
            ],
        },
        {
            id: 4,
            title: "Digital Marketing",
            tagline: "Grow your brand with targeted digital campaigns.",
            description:
                "We run effective digital marketing campaigns to increase leads and sales for your business.",
            features: ["Facebook Ads", "Google Ads", "Email Marketing", "Social Media Campaigns", "Analytics Reports"],
            plans: [
                { name: "Monthly", price: "$100", details: ["Basic Campaigns", "Monthly Reports"] },
                { name: "Yearly", price: "$1000", details: ["Advanced Campaigns", "Weekly Reports"] },
            ],
        },
        {
            id: 5,
            title: "Video Editing",
            tagline: "Professional video ads, promos, and social media reels.",
            description:
                "We create engaging videos to promote your business and increase audience engagement.",
            features: ["Promotional Videos", "Reels & Shorts", "Post-Production Editing", "Motion Graphics", "Subtitles & Captions"],
            plans: [
                { name: "Monthly", price: "$80", details: ["5 Videos/Month", "Basic Editing"] },
                { name: "Yearly", price: "$800", details: ["Unlimited Videos", "Advanced Editing"] },
            ],
        },
        {
            id: 6,
            title: "Social Media Management",
            tagline: "Complete Instagram, Facebook, and TikTok management.",
            description:
                "We manage your social media accounts to grow followers, engagement, and brand awareness.",
            features: ["Content Creation", "Posting & Scheduling", "Audience Engagement", "Analytics Reports", "Growth Strategy"],
            plans: [
                { name: "Monthly", price: "$90", details: ["2 Platforms", "Basic Support"] },
                { name: "Yearly", price: "$900", details: ["All Platforms", "Priority Support"] },
            ],
        },
    ];

    
    const service = SERVICES.find((s) => s.id === parseInt(id));

    if (!service) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
                    <Link to="/" className="text-[#00B0D0] underline">
                        Back to Services
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pt-30  pb-10 md:pt-25 px-6">
            <div className="max-w-6xl mx-auto">
                {/* About this Service */}
                <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">
                    <div className="flex items-center gap-3 mb-4">
                        <Star className="text-yellow-400" />
                        <h2 className="text-2xl font-semibold">{service.title}</h2>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-6">{service.description}</p>

                    <h3 className="text-xl font-semibold mb-3">What's included</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((f, i) => (
                            <li key={i} className="flex items-center gap-2 text-gray-700">
                                <CheckCircle className="text-[#00B0D0]" size={20} />
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Plans - 2 plans flex side by side */}
                <div className="flex flex-col md:flex-row gap-6">
                    {service.plans.map((plan, i) => (
                        <div
                            key={i}
                            className={`flex-1 rounded-2xl p-6 transition duration-300 
        ${i === 0 ? "border-2 border-blue-600 bg-blue-50" : "border-2 border-gray-200 cursor-pointer bg-white hover:border-blue-600 hover:bg-blue-50"}
      `}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h4 className={`text-xl font-bold ${i === 0 ? "text-blue-600" : "text-gray-800"}`}>
                                    {plan.name}
                                </h4>
                                {i === 0 && <span className="bg-blue-300 text-blue-600 text-xs px-2 py-1 rounded-full">Most popular</span>}
                            </div>

                            <p className="text-3xl font-bold mb-2">
                                {plan.price} <span className="text-base font-normal">/month</span>
                            </p>
                            <button className={`w-full py-2 rounded-lg font-semibold ${i === 0 ? "bg-blue-600 text-white cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 " : "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 "}`}>
                                Buy plan
                            </button>

                            <ul className="mt-4 space-y-2">
                                {plan.details.map((d, j) => (
                                    <li key={j} className="flex items-center gap-2 text-gray-700">
                                        <CheckCircle className="text-blue-500" size={18} />
                                        {d}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-10">
                                <button className="flex items-center gap-2 bg-green-500 text-white text-lg font-medium px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300">
                                    <IoLogoWhatsapp /> Contact Us
                                </button>
                                <button className="bg-blue-500 text-white text-lg font-medium px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300">
                                    Credit Card
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ServiceDetail;
