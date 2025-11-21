import React from 'react'
import hero from "../../../hero.png"

function Hero() {
    return (
        <div>
            {/* Light gray Hero box */}
            <div className=" absolute bg-[#f2f2f2] w-[25%] h-[80%] top-0 right-48 flex items-end">
                <img className=" w-96 h-72" src={hero} alt="" />
            </div>

            {/* Blue info floating card */}
            <div className=" absolute bg-[#001C34] w-[10%] h-[25%] top-0 right-32 flex justify-end items-start transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                {/* Circle Icon */}
                <div className="relative -top-3 -right-3 text-white font-black text-4xl rotate-180 rounded-full h-16 w-16 border-8 border-[#ffffff] flex justify-center items-center">
                    !</div>
                <div className="absolute bottom-0 left-0 pl-3 z-20">
                    <p className="text-xs font-semibold text-[#ffffffec]">
                        Anything else to<br />to know ?
                    </p>
                    <button className="my-2 cursor-pointer text-[#ffffffd7] text-xs font-semibold">
                        Contact Us →
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Hero