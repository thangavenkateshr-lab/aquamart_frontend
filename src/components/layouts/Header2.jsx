import { useNavigate } from "react-router-dom"

const Header2 = () => {
  const nav = useNavigate();
  return (
    <div className="p-4 w-full shadow-lg bg-white fixed top-0 left-0 z-50">
        <p className="text-3xl font-semibold cursor-pointer" onClick={() => {nav('/')}}>Aqua<span className="text-blue-500">Mart</span></p>
    </div>
  )
}

export default Header2