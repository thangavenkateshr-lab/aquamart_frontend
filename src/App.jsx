import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './components/Home';
import { UserLayout } from './components/UserLayout';
import AllCategory from './components/layouts/AllCategory';
import { ToastContainer } from "react-toastify";
import { Menu } from './components/fishes/Menu';
import { SingleFish } from './components/fishes/SingleFish';
import Register from './components/users/Register';
import Login from './components/users/Login';
import FishSearch from './components/fishes/FishSearch';
import FishCategory from './components/fishes/FishCategory';
import store from './store'
import { myProfile } from "./actions/authAction";
import { useEffect } from "react";
import Profile from './components/users/Profile';
import Cart from './components/fishes/Cart';
import Wishlist from './components/fishes/WishList';
function App(){
  useEffect(() => {
    store.dispatch(myProfile());
  }, [])
  return (
    <BrowserRouter>
    <ToastContainer />
    <Routes>
      <Route element={<UserLayout/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='/menu' element={<Menu/>}/>
      <Route path="/fish/:id" element={<SingleFish/>}/>
      <Route path="/search/:keyword" element={<FishSearch/>} />
      <Route path='/categories' element={<AllCategory/>} />
      <Route path='/category/:category' element={<FishCategory/>}/>
      <Route path="/register" element={<Register/>} />
      <Route path='/login' element={<Login/>}/>
      <Route path='/myProfile' element={<Profile/>}/>
      <Route path='/cart' element={<Cart/>}/>
      </Route>
      <Route path='/wishlist' element={<Wishlist/>}/>
      <Route element={<></>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App;