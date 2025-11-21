import logo from "../../logo.svg"
import Hero from "../Home/Hero/Hero"

export default function Navbar() {
    return (
        <div className='navbar-container flex items-center justify-between font-medium text-sm mb-5 w-[65%] '>
            <div className='flex items-center gap-0'>
                <img src={logo} alt="" width={50} />XNimbus
            </div>
            <ul className='flex gap-8 z-10'>
                <li><a href="#">Home</a></li>
                <li><a href="#">Service</a></li>
                <li><a href="#">Our Solutions</a></li>
                <li><a href="#">Our Works</a></li>
                <li><a href="#">About Us</a></li>
            </ul>

            <Hero/>
        </div>
    )
}
