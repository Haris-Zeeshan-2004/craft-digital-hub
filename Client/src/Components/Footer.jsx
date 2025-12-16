import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";

const Footer = () => {
    return (
        <footer className="bg-blue-400 w-full   px-5 sm:px-10 md:px-16 lg:px-36">
            <div className="flex flex-col md:flex-row gap-10 md:gap-32 py-10 border-b border-white/30">
                <div className="flex flex-col items-center md:items-start text-center md:text-left w-full">
                    <Link to="/" className="cursor-pointer">
                        <h1 className="font-bold text-2xl sm:text-3xl">
                            <span>
                                Craft Digital Hub
                            </span>
                        </h1>
                    </Link>
                    <p className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-900 ">
                        We provide complete digital solution to help you grow your skill and your bussines
                    </p>
                    <div className="flex items-center gap-5 cursor-pointer text-2xl  text-white pt-3">
                        <FaFacebookF className="hover:text-blue-700" />
                        <FaTwitter className="hover:text-blue-700" />
                        <FaLinkedinIn className="hover:text-blue-700" />
                        <FaInstagram className="hover:text-blue-700" />
                    </div>
                </div>

                {/* Company Links */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left w-full">
                    <h2 className="font-semibold text-white mb-4 sm:mb-5">Company</h2>
                    <ul className="flex flex-col gap-2 text-sm sm:text-base text-white/80">
                        <li>
                            <a href="#" className="hover:text-white transition">Home</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition">About us</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition">Contact us</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition">Privacy policy</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition">FAQs</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition">Blogs</a>
                        </li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left w-full">
                    <h2 className="font-semibold text-black text-3xl  mb-4 sm:mb-5">
                        Get In Touch
                    </h2>
                    <div className="flex flex-col gap-4">
                        <p className="flex items-center gap-2 text-lg">
                            <FaLocationDot /> Lahore, Pakistan
                        </p>
                        <p className="flex items-center gap-2 text-lg">
                            <IoMdMail /> info@craftdigitalhub.com
                        </p>
                        <p className="flex items-center gap-2 text-lg">
                            <FaPhoneAlt /> +92 300 1234567
                        </p>
                    </div>



                </div>
            </div>

            {/* Footer bottom */}
            <p className="py-4 text-center text-xs sm:text-sm text-balck">
                Copyright 2025 © CraftDigitalHub. All Rights Reserved.
            </p>

        </footer>
    );
};

export default Footer;
