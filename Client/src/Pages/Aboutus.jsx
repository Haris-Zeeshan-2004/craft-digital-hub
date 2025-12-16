import React from "react";
import { PiHandWavingFill } from "react-icons/pi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaUsers, FaStar, FaTrophy } from "react-icons/fa";
import { FaUsersGear } from "react-icons/fa6";
import team1 from "../assets/profile_img_1.png";
import team2 from "../assets/profile_img_2.png";
import team3 from "../assets/profile_img_3.png";
import graphic from "../assets/ggg-02.jpg"; 

export default function AboutUs() {
  return (
    <section className="relative bg-white py-20 overflow-hidden">
     
      <div className="absolute inset-0 -z-10 opacity-20  pointer-events-none">
        <img src={graphic} alt="bg graphic" className="w-full h-full rounded-full object-cover" />
      </div>
      
      <div className="container mx-auto px-6 mt-10 max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <p className="text-5xl text-yellow-400"><PiHandWavingFill /></p>
            <h1 className="text-4xl font-bold text-gray-900">Who We Are</h1>
          </div>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            Craft Digital Marketing is a full service digital marketing agency helping businesses grow through
            data driven strategies, brand storytelling, and cutting edge marketing solutions. Our experts deliver
            real results that boost visibility, engagement, and revenue.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed">
            Whether you're a startup or an established brand, we create tailored marketing campaigns that drive
            measurable success.
          </p>
        </div>

   
        <div className="flex justify-center">
          <img src={graphic} alt="Digital Marketing Graphic" className="w-full max-w-md drop-shadow-xl" />
        </div>
      </div>

  
      <div className="container mx-auto px-6 mt-20 max-w-7xl grid grid-cols-1 sm:grid-cols-2 gap-10">
        <div className="flex flex-col items-center justify-center p-10 bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 cursor-pointer transition-all duration-300">
          <h2 className="text-2xl font-bold mb-2 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 text-center">
            To provide powerful and result oriented digital marketing services including SEO, paid ads, content
            creation, branding and social media management.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center p-10 bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 cursor-pointer transition-all duration-300">
          <h2 className="text-2xl font-bold mb-2 text-gray-800">Our Vision</h2>
          <p className="text-gray-600 text-center">
            To become a globally recognized marketing agency delivering creative, innovative and effective
            marketing solutions that transform businesses.
          </p>
        </div>
      </div>

    
      <section className="max-w-6xl pt-24 mx-auto">
        <h2 className="text-3xl font-bold text-black mb-10 text-center">Meet Our Expert Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
          {[team1, team2, team3].map((t, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center">
              <img src={t} alt="Team Member" className="w-36 h-36 rounded-full object-cover mb-4 border-4 border-yellow-400" />

              <h3 className="text-xl font-bold text-gray-900">
                {i === 0 ? "Ahsan Ali" : i === 1 ? "Imran Khan" : "Bilal Ahmed"}
              </h3>

              <p className="text-gray-600 text-sm mt-2">
                {i === 0
                  ? "Digital Strategist | Social Media & Brand Growth Expert"
                  : i === 1
                    ? "SEO Specialist | Google Ranking & Web Optimization"
                    : "Ads Manager | Meta Ads & Creative Strategy"}
              </p>

              <div className="flex items-center gap-4 text-xl text-blue-600 pt-4">
                <FaFacebookF />
                <FaTwitter className="text-blue-400" />
                <FaLinkedinIn />
                <FaInstagram className="text-pink-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

     
      <section className="pt-20 max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-black text-center">Our Achievements</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          <div className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <FaTrophy className="text-6xl text-yellow-400" />
            <h2 className="text-2xl font-bold mt-4">150+ Campaigns</h2>
            <p className="text-gray-600 text-center">Successfully Executed</p>
          </div>

          <div className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <FaUsers className="text-6xl text-blue-500" />
            <h2 className="text-2xl font-bold mt-4">300+ Clients</h2>
            <p className="text-gray-600 text-center">Worldwide</p>
          </div>

          <div className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <FaStar className="text-6xl text-yellow-400" />
            <h2 className="text-2xl font-bold mt-4">4.9/5 Rating</h2>
            <p className="text-gray-600 text-center">Client Satisfaction</p>
          </div>

          <div className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <FaUsersGear className="text-6xl text-green-600" />
            <h2 className="text-2xl font-bold mt-4">5+ Years</h2>
            <p className="text-gray-600 text-center">Industry Experience</p>
          </div>
        </div>
      </section>
    </section>
  );
}





