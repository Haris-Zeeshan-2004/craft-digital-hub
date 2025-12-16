import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'
import { Link } from 'react-router-dom'

const Hero02 = () => {
    return (
        <section className="relative min-h-screen pt-10 md:pt-20  text-white  flex items-center justify-center px-6">

            {/* Background Video */}
            <video
                className="absolute inset-0 w-full h-full object-cover"
                src="/bg-1.mp4"
                autoPlay
                loop
                muted
                playsInline
                webkit-playsinline="true"
                preload="auto"
                disablePictureInPicture
                controls={false}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[3px]"></div>

            {/* Content */}
            <div className="relative text-center max-w-3xl mx-auto">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                    <span className="text-white">Expertly Crafted Solutions for Sustainable Business Growth</span>

                </h1>

                <p className="text-gray-200 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
                    Helping Businesses Achieve Sustainable Growth Through Expertly Crafted Digital Solutions.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <Link to="/">
                        <button className="bg-[#00B0D0] hover:bg-linear-to-r hover:from-[#00B0D0] hover:to-[#0087a3] text-white cursor-pointer font-semibold py-3 px-6 rounded-2xl flex items-center gap-2 transition-transform duration-300 transform hover:scale-105 shadow-lg">
                            Get Your Free Consultation  <IoIosArrowForward />
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default Hero02
