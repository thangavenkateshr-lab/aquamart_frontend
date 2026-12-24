import React from 'react'
import AdminSidebar from './AdminSidebar'
import MetaData from '../layouts/MetaData'
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className='flex flex-row'>
    <MetaData title={"Admin Panel"}/>
        <AdminSidebar/>
        <Outlet/>
    </div>
  )
}

export default AdminLayout