import Header2 from '../layouts/Header2'
import { Outlet } from 'react-router-dom'
import Footer from '../layouts/Footer'

const OrdersLayout = () => {
  return (
    <div>
        <Header2/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default OrdersLayout