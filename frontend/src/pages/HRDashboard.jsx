import React from 'react'
import { useAuth } from '../context/AuthContext';
import HRSideBar from '../components/dashboard/HRSideBar';
import Navbar from '../components/dashboard/Navbar';
import { Outlet } from "react-router-dom";

const HRDashboard = () => {

  const {user}= useAuth()
  return (
      <div className="flex">
      <HRSideBar/>
      <div className='flex-1 ml-64 bg-gray-100 h-screen'>
        <Navbar/>
        <Outlet />
      </div>
      </div>
  )
}

export default HRDashboard