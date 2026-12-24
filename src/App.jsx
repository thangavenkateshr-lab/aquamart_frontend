import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from "react-helmet-async";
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
import AddressCheckout from "./components/orders/AddressCheckout";
import PaymentCheckout from "./components/orders/PaymentCheckout";
import ReviewOrder from "./components/orders/ReviewOrder";
import OrdersLayout from "./components/orders/OrdersLayout";
import OrderSuccess from "./components/orders/OrderSuccess";
import MyOrders from './components/users/MyOrders';
import ProfileUpdate from './components/users/ProfileUpdate';
import PasswordUpdate from './components/users/PasswordUpdate';
import ForgotPassword from './components/users/ForgotPassword';
import ResetPassword from './components/users/ResetPassword';
import AdminLayout from './components/admin/AdminLayout';
import DashBoard from './components/admin/DashBoard'
import FishTable from './components/admin/FishTable';
import CreateFish from './components/admin/CreateFish';
import UsersTable from './components/admin/UserTable';
import OrdersTable from './components/admin/OrdersTable';
function App(){
  useEffect(() => {
    store.dispatch(myProfile());
  }, [])
  return (
    <HelmetProvider>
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
      <Route path='/my-orders' element={<MyOrders/>}/>
      </Route>

      <Route element={<OrdersLayout/>}>
        <Route path='/myprofile/update' element={<><ProfileUpdate/></>}/>
        <Route path='/password/update' element={<><PasswordUpdate/></>}/>
        <Route path='/password/forgot' element={<><ForgotPassword/></>}/>
        <Route path='password/reset/:token' element={<><ResetPassword/></>}/>
      </Route>

      <Route path='/wishlist' element={<Wishlist/>}/>

      <Route path="/checkout" element={<OrdersLayout/>}>
      <Route path="/checkout/address" element={<AddressCheckout />}/>
      <Route path="/checkout/payment" element={<PaymentCheckout />}/>
      <Route path="/checkout/review" element={<ReviewOrder />}/>
      </Route>

      <Route path="/order-success/:id" element={<OrderSuccess />}/>

      <Route element={<AdminLayout/>}>
      <Route path='/admin/dashboard' element={<DashBoard/>}/>
      <Route path='/admin/fishes' element={<FishTable/>}/>
      <Route path='/admin/create/fish' element={<CreateFish/>}/>
      <Route path='admin/users' element={<UsersTable/>}/>
      <Route path='/admin/orders' element={<OrdersTable/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </HelmetProvider>
  )
}

export default App;