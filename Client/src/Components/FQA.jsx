import React from 'react'
import { IoRocket } from 'react-icons/io5'

const FQA = () => {
    return (
        <section className='py-12'>
            <div className='flex flex-col items-center justify-center mt-10 mb-6'>
                <h1 className='text-3xl font-bold mb-4'>Ready To Start Your Digital Journey</h1>
                <p className="text-gray-600 text-lg sm:text-xl mb-4 max-w-2xl mx-auto text-center  ">
                    Whether You Want to Grow Your Business With Expert Services or Advance Your Career With Professional Training, We Provide Complete Solutions for Your Success
                </p>

                <button className='text-white flex text-lg items-center gap-1 bg-blue-600 px-6 py-4 cursor-pointer hover:bg-blue-700 rounded-full'>
                    <IoRocket className='text-2xl' /> Get Started Now
                </button>



            </div>

        </section>
    )
}

export default FQA