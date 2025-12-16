import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { IoIosHome } from "react-icons/io";
import { IoInformationCircleSharp } from "react-icons/io5";
import { BiSolidBookOpen } from "react-icons/bi";
import { MdOutlineMiscellaneousServices } from "react-icons/md";
import { IoMdMail } from "react-icons/io";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Icons, toast } from 'react-toastify';
import { HiMenuAlt2 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
import { AppContent } from '../Context/AppContext';
import { useContext } from 'react';
import axios from 'axios';
import logo from "../assets/Logo01.png"

const Navbar = () => {
    const [sidebar, setsidebar] = useState(false)
    const { isloggedin, setisloggedin, backendurl } = useContext(AppContent);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.post(`${backendurl}/api/auth/logout`);
            data.success && setisloggedin(false);
            toast.success("Logout Successfully ")

            navigate("/signup")

        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <div className='fixed w-full z-50 shadow-lg text-black'>
            <div className='flex justify-around items-center   py-4 bg-linear-to-r from-blue-100 to-blue-400 shadow-xl'>
                <NavLink to={"/"} className="cursor-pointer flex items-center">
                    <img
                        src={logo}
                        className="w-20 h-20 object-contain" // Logo ka size set kiya
                        alt="Craft Digital Hub Logo"
                    />
                    <span className="font-bold text-lg sm:text-2xl text-black">
                        Craft Digital Hub
                    </span>
                </NavLink>

                <ul className='hidden md:inline-flex  items-center text-lg gap-5 font-medium'>
                    <NavLink to="/" className="flex flex-col gap-1 items-center group" >
                        <span className='flex items-center gap-1 hover:text-blue-500 '>
                            <IoIosHome /><p>Home</p>

                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-500 transition-all duration-300"></span>
                    </NavLink>
                    <NavLink to="/course" className="flex flex-col gap-1 items-center group">
                        <span className='flex items-center gap-1  hover:text-blue-500'>
                            <BiSolidBookOpen />
                            <p>Training</p>
                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-500 transition-all duration-300"></span>
                    </NavLink>

                    <NavLink to="/services" className="flex flex-col gap-1 items-center group">
                        <span className='flex items-center gap-1 hover:text-blue-500'>
                            <MdOutlineMiscellaneousServices />

                            <p>Services</p>
                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-500 transition-all duration-300"></span>
                    </NavLink>
                    <NavLink to="/aboutus" className="flex flex-col gap-1 items-center group">
                        <span className='flex items-center gap-1 hover:text-blue-500'>
                            <IoInformationCircleSharp />
                            <p>About Us</p></span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-500 transition-all duration-300"></span>
                    </NavLink>

                    <NavLink to="/contactus" className="flex flex-col gap-1 items-center group">
                        <span className='flex items-center gap-1 hover:text-blue-500'>
                            <IoMdMail />
                            <p>Contact Us</p>
                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-500 transition-all duration-300"></span>
                    </NavLink>
                </ul>
                <div>
                    {isloggedin ? (
                        <button
                            onClick={handleLogout}
                            className="font-medium text-white py-3 px-6 cursor-pointer text-2xl  rounded-2xl bg-blue-500 hover:bg-blue-600 transform hover:scale-105 transition-transform duration-300"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link to={"/signup"}>
                            <button className=" font-medium text-white py-3 px-6 cursor-pointer text-2xl  rounded-2xl bg-blue-500 hover:bg-blue-600 transform hover:scale-105 transition-transform duration-300">
                                Sign Up
                            </button>
                        </Link>
                    )}
                </div>
                <div className="md:hidden px-2 flex items-center">
                    {!sidebar ? (
                        <HiMenuAlt2 size={48} className="text-white cursor-pointer" onClick={() => setsidebar(true)} />
                    ) : (
                        <AiOutlineClose size={28} className="text-white cursor-pointer" onClick={() => setsidebar(false)} />
                    )}
                </div>
            </div>

            <div
                className={`fixed top-0 left-0 h-screen w-72 bg-linear-to-r from-blue-100 to-blue-300 text-black z-50 transform ${sidebar ? "translate-x-0" : "-translate-x-full"
                    } transition-transform duration-300 shadow-xl`}
            >
                <div className="flex justify-between items-start px-4 pt-2 ">
                    <NavLink className="cursor-pointer">
                        <h1 className=" font-bold text-2xl ">
                            <p>Craft Digital Hub</p>
                        </h1>
                    </NavLink>
                </div>

                <ul className="mt-5 px-6  text-base font-normal">
                    <NavLink to="/" className="flex flex-col gap-1  group" >
                        <span className='flex items-center py-2 gap-1 hover:text-blue-500 '>
                            <IoIosHome /><p>Home</p>

                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-600 transition-all duration-300"></span>
                    </NavLink>
                    <NavLink to="/course" className="flex flex-col gap-1 group">
                        <span className='flex items-center  py-2 gap-1 hover:text-blue-500'>
                            <IoInformationCircleSharp />
                            <p>Training</p>
                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-600 transition-all duration-300"></span>
                    </NavLink>

                    <NavLink to="/aboutus" className="flex flex-col  py-2 gap-1  group">
                        <span className='flex items-center gap-1 hover:text-blue-500'>
                            <BiSolidBookOpen />
                            <p>About Us</p>
                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-600 transition-all duration-300"></span>
                    </NavLink>
                    <NavLink to="/services" className="flex flex-col gap-1  group">
                        <span className='flex items-center  py-2 gap-1 hover:text-blue-500'>
                            <MdOutlineMiscellaneousServices />
                            <p>Services</p></span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-600 transition-all duration-300"></span>
                    </NavLink>

                    <NavLink to="/contactus" className="flex flex-col gap-1  group">
                        <span className='flex items-center  py-2 gap-1 hover:text-blue-500'>
                            <IoMdMail />
                            <p>Contact Us</p>
                        </span>
                        <span className="block w-0 group-hover:w-full h-[1.5px] bg-blue-600 transition-all duration-300"></span>
                    </NavLink>

                </ul>

                <div className="mt-5 px-10 flex items-center mx-auto gap-2">
                    {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, index) => (
                        <div
                            key={index}
                            className="p-3 border rounded hover:bg-[#00B0D0] hover:text-white cursor-pointer transition"
                        >
                            <Icon size={16} />
                        </div>
                    ))}
                </div>
            </div>
            {sidebar && (
                <div
                    className="fixed inset-0 bg-opacity-40 backdrop-blur-xs z-40"
                    onClick={() => setsidebar(false)}
                ></div>
            )}



        </div>
    )
}

export default Navbar