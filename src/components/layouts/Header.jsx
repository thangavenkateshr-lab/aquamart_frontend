import { useEffect, useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { MdOutlineShoppingCart } from "react-icons/md";
import { HiOutlineShoppingBag } from "react-icons/hi2"
import { LiaHomeSolid } from "react-icons/lia";
import { FaBars, FaRegHeart, FaSearch, FaUser } from "react-icons/fa"
import { TbCategory } from "react-icons/tb";
import { FaRegCircleUser } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux"
import { getAllCarts } from '../../actions/cartAction';
import Search from "./Search"
import Sidebar1 from "./Sidebar1";

const Header = () => {
  const nav = useNavigate()
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticate } = useSelector((state) => state.authState);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <>
    <div
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md text-gray-900"
          : "bg-transparent text-white"
      }`}
    >
      <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-2 md:py-4 flex flex-row justify-between items-center">
        {/* Logo */}
        <div className="flex flex-row items-center gap-0.5 text-xl md:text-3xl font-extrabold">
          <p>Aqua<span className="text-blue-500">Mart</span></p>
        </div>
        <div
          className={`hidden lg:flex flex-row gap-8 font-semibold transition-colors duration-300 ${
            scrolled ? "text-gray-900" : "text-white"
          }`}
        >
          <NavLink className={({isActive})=>`relative pb-1 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-blue-500 after:transition-all after:duration-300 ${isActive ? "text-blue-500 after:w-full":"hover:text-blue-500 after:w-0 hover:after:w-full"}`} to="/"><p>Home</p></NavLink>
          <NavLink className={({isActive})=>`relative pb-1 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-blue-500 after:transition-all after:duration-300 ${isActive ? "text-blue-500 after:w-full":"hover:text-blue-500 after:w-0 hover:after:w-full"}`} to="/menu"><p>Menu</p></NavLink>
          <NavLink className={({isActive})=>`relative pb-1 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-blue-500 after:transition-all after:duration-300 ${isActive ? "text-blue-500 after:w-full":"hover:text-blue-500 after:w-0 hover:after:w-full"}`} to="/categories"><p>Categories</p></NavLink>
          <NavLink className={({isActive})=>`relative pb-1 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-blue-500 after:transition-all after:duration-300 ${isActive ? "text-blue-500 after:w-full":"hover:text-blue-500 after:w-0 hover:after:w-full"}`} to="/offers"><p >Offers</p></NavLink>
          <NavLink className={({isActive})=>`relative pb-1 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-blue-500 after:transition-all after:duration-300 ${isActive ? "text-blue-500 after:w-full":"hover:text-blue-500 after:w-0 hover:after:w-full"}`} to="/my-orders"><p >Orders</p></NavLink>
        </div>
        <div className="flex"><Search  scrolled={scrolled} setScrolled={setScrolled}/></div>
        {/* Right Side */}
        <div className="hidden lg:flex flex-row gap-5 items-center">
          <p onClick={() => nav('/cart')} className={`flex flex-row gap-1 items-center font-semibold px-2 py-2 rounded-4xl transition-all duration-300 ${
              scrolled
                ? "bg-blue-500 text-white"
                : "bg-blue-700 text-white"
            }`}>
            <span className={`p-2 rounded-full transition-colors duration-300 ${
                scrolled
                  ? "bg-white text-blue-500"
                  : "bg-white text-blue-700"
              }`}><HiOutlineShoppingBag /></span><span>View Cart (<span>0</span>)</span></p>
          {isAuthenticate ? <p className="font-semibold cursor-pointer hover:text-blue-500 transition-colors" onClick={() => nav('/myProfile')}>Profile</p> :<p onClick={() => nav('/login')} className="font-semibold cursor-pointer hover:text-blue-500 transition-colors">Login</p>}
        </div>

        {/* Mobile Menu */}
        <div className={`flex flex-row gap-6 lg:hidden text-xl transition-colors duration-300 ${scrolled ? "text-gray-900" : "text-white"}`}>
          <FaBars onClick={() => setSidebarOpen(!sidebarOpen)} />
        </div>

      </div>
    </div>
    <div className={`fixed bottom-0 left-0 w-full px-2 py-3 md:hidden flex flex-row justify-between z-50 text-xl bg-white text-black`}>
    <LiaHomeSolid className="cursor-pointer" onClick={() => nav('/')}/>
    <FaRegHeart className="cursor-pointer" onClick={() => nav('/wishlist')}/>
    <TbCategory className="cursor-pointer" onClick={() => nav('/categories')}/>
    <MdOutlineShoppingCart className="cursor-pointer" onClick={() => {nav('/cart')}}/>
    <FaRegCircleUser className="cursor-pointer" onClick={() => {isAuthenticate ? nav('/myProfile') : nav('/login')}}/>
    </div>
    <Sidebar1 isOpen={sidebarOpen} setIsOpen={setSidebarOpen}/>
    </>
  )
}

export default Header