import { FaSearch }  from 'react-icons/fa'
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
const Search = ({scrolled, setScrolled}) => {
  const nav = useNavigate();
  const location = useLocation();
  const [keyword, setKeyword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    nav(`/search/${keyword}`);
  }
  const eraseKeyword = () => {
    setKeyword("");
  }

  useEffect(() => {
    if(location.pathname == '/', '/menu'){
      eraseKeyword();
    }
  }, [location])
  return (
    <div className={`flex flex-row gap-1 w-45 md:w-60 lg:w-70 items-center font-semibold px-2 py-0.5 md:py-2 rounded-xl ${ scrolled  ? "border-blue-500 border text-black"  : "bg-white/20 text-white backdrop-blur"}`}>
    <form onSubmit={submitHandler} className='flex flex-row gap-2 rounded-xl items-center'>
      <p><FaSearch/></p>
      <input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} className='p-1 outline-0 border-0' placeholder='Search for fishes' />
    </form>
    </div>
  )
}

export default Search