import Message from "../Message/Message"
function Home() {
    return (
        <div className='landing flex justify-center'>

            <div className='left-content w-[40%]'>
                <Message />
                <div>
                    {/* Title */}
                    <h1 className='text-[#001C34] font-bold text-6xl pl-2'>Design Your</h1>
                    <h1 className='text-[#F04B1C] font-bold text-8xl mb-1 pl-1'>DREAM</h1>
                    <div className='text-[#194578] bg-[#1f4c7f25] font-bold text-5xl mb-2 py-[1px] px-[4px] border-2 border-[#1f4c7f] w-fit relative'>
                        <h1 className=''>From Us.</h1>
                        <div className='absolute -top-[5px] -right-[5px] h-2 w-2 border-2 border-[#070e14]'></div>
                        <div className='absolute -top-[5px] -left-[5px] h-2 w-2 border-2 border-[#070e14]'></div>
                        <div className='absolute -bottom-[5px] -left-[5px] h-2 w-2 border-2 border-[#070e14]'></div>
                        <div className='absolute -bottom-[5px] -right-[5px] h-2 w-2 border-2 border-[#070e14]'></div>
                    </div>
                </div>

                {/* Sub Title */}
                <p className='mt-6 ml-2'>Looking for a reliable development partner? <br />
                    Tell us your vision — we’ll engineer it with precision, <br />
                    performance, and accountability.
                </p>
                <button className='mt-12 ml-2 py-3 px-3 bg-[#EF4B1C] text-white'>
                    CONTACT US &nbsp; &rarr;
                </button>
            </div>


            {/* Background Typography */}
            <div className="right-content w-[60%] relative flex">
                <p className="absolute top-48 left-12
               text-[65px] text-gray-300 font-bold rotate-90 opacity-40">
                    XNimbus
                </p>
                <p className="absolute text-[#292929] rotate-90 text-[10px] font-semibold top-1/2 right-4">SCROLL -----&rarr;</p>
                <p className="absolute text-[#292929] text-[10px] font-semibold bottom-0 right-12">------- Kolkata, India</p>
            </div>

        </div>
    )
}

export default Home