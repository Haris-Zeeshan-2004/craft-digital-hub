import React from "react";
import { useParams, Link } from "react-router-dom";
import www from "../assets/Web-Development.jpeg";
import ggg from "../assets/SEO.jpg";
import seo from "../assets/ai2.png";


const BlogDetail = () => {
    const { id } = useParams();

    // src/data/blogsData.js
    const blogs = [
        {
            id: 1,
            title: "Top 10 Web Development Trends in 2025",
            date: "Dec 04, 2025",
            img: www,
            content: [
                "Stay ahead of the curve in web development by understanding the latest tools, frameworks, and best practices.",
                "1. React 18 & Concurrent Features  Improved rendering performance and suspense support.",
                "2. Serverless Architecture  Cost-effective, scalable backend solutions.",
                "3. AI-Powered Development  Tools like GitHub Copilot to accelerate coding.",
                "4. Progressive Web Apps (PWAs)  Apps that behave like native apps.",
                "5. Headless CMS  Flexibility for front-end developers.",
                "6. WebAssembly  Faster performance for complex web apps.",
                "7. Motion & Micro-interactions  Enhanced user experience.",
                "8. API-First Development  Easier integration and modular apps.",
                "9. Jamstack Approach  Secure and fast static sites with dynamic APIs.",
                "10. Cybersecurity & Privacy Compliance  Essential for trust and SEO."
            ],
            keyTakeaways: [
                "Learn which technologies are shaping the future of web development.",
                "Identify tools to boost productivity and app performance.",
                "Stay competitive in the job market or your own projects."
            ]
        },
        {
            id: 2,
            title: "Master UI/UX Design for Modern Apps",
            date: "Oct 16, 2025",
            img: ggg,
            content: [
                "A modern app is not just about functionality; it’s about how users feel and interact with it.",
                "1. User-Centered Design Principles  Understand the users’ needs before designing.",
                "2. Wireframing & Prototyping  Tools like Figma, Adobe XD, and Sketch.",
                "3. Visual Design  Color theory, typography, and consistency.",
                "4. Interaction Design  Smooth micro-interactions and animations.",
                "5. Accessibility & Usability  Making apps inclusive for everyone.",
                "6. Responsive & Adaptive Design  Designs that work across devices.",
                "7. Design Systems  Reusable components for faster design cycles.",
                "8. User Testing & Feedback Loops  Iterate based on real feedback."
            ],
            keyTakeaways: [
                "Create apps that delight users and increase engagement.",
                "Improve your portfolio with modern design techniques.",
                "Reduce development time with well-planned UX flows."
            ]
        },
        {
            id: 3,
            title: "Boost Your Brand with Digital Marketing",
            date: "Sep 08, 2025",
            img: seo,
            content: [
                "Digital marketing is no longer optional; it’s the backbone of growing any online business.",
                "1. SEO & Content Strategy  Rank higher on search engines with quality content.",
                "2. Social Media Marketing  Engage your audience across platforms like Instagram, LinkedIn, and Facebook.",
                "3. Paid Advertising  Google Ads, Meta Ads, and retargeting campaigns.",
                "4. Email Marketing Automation  Nurture leads and drive conversions.",
                "5. Analytics & Insights  Measure ROI and optimize campaigns.",
                "6. Brand Storytelling  Build an emotional connection with your audience.",
                "7. Influencer & Partnership Marketing  Expand reach through collaborations."
            ],
            keyTakeaways: [
                "Learn strategies that increase leads and sales.",
                "Understand which channels give the best ROI.",
                "Build a strong, recognizable online brand."
            ]
        }
    ];



    const blog = blogs.find((b) => b.id === parseInt(id));

    if (!blog) return <p className="text-center mt-20">Blog not found.</p>;

    return (
        <section className="  bg-white pt-30 sm:pt-25 pb-10 px-6 w-full">
            <div className="flex flex-col md:flex-row justify-between gap-5">
                <div>
                    <h1 className="text-4xl font-bold mb-4 text-gray-900">{blog.title}</h1>
                    <p className="text-gray-500 font-bold mb-6">{blog.date}</p>
                    <div className="text-gray-800 text-lg  space-y-4">
                        {blog.content.map((para, index) => (
                            <p key={index}>{para}</p>
                        ))}
                    </div>

                    <div className="mt-8">
                        <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                        <ul className="list-disc list-inside space-y-2 text-gray-800 text-lg ">
                            {blog.keyTakeaways.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>


                </div>
                <img
                    src={blog.img}
                    alt={blog.title}
                    className="md:max-w-md max-w-lg h-full  object-cover rounded-xl my-6"
                />
            </div>


        </section>
    );
};

export default BlogDetail;
