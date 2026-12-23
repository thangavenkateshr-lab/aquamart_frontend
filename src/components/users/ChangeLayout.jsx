import Header2 from '../layouts/Header2'
import { Outlet } from 'react-router-dom'
const ChangesLayout = () => {
  return (
    <div>
        <Header2/>
        <Outlet/>
    </div>
  )
}

export default ChangesLayout