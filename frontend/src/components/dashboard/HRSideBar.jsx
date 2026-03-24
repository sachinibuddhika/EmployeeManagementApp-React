import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaTachometerAlt,FaUsers,FaBuilding} from "react-icons/fa";
const HRSideBar = () => {
  return (
    <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 space-y-2 w-64">
        <div className="bg-teal-600 h-12 flex items-center justify-center">
        <h3 className='text-2xl text-center font-[Playfair_Display] '>Employee MS</h3>
        </div>

        <div>
        <NavLink to="/hr-dashboard"
           end
           className={({ isActive }) =>
         `${isActive ? "bg-teal-500" : ""} flex items-center space-x-4 py-2.5 px-4 rounded text-base`
          }>
            <FaTachometerAlt/>
            <span>Dashboard</span>
        </NavLink>
        <NavLink to="/hr-dashboard/employees"
        className={({ isActive }) =>
       `${isActive ? "bg-teal-500" : ""} flex items-center space-x-4 py-2.5 px-4 rounded text-base`
        }>
            <FaUsers/>
            <span>Employee</span>
        </NavLink>
        <NavLink to="/hr-dashboard/departments"
          className={({ isActive }) =>
         `${isActive ? "bg-teal-500" : ""} flex items-center space-x-4 py-2.5 px-4 rounded text-base`
          }>
            <FaBuilding/>
            <span>Department</span>
        </NavLink>
       </div>
    </div>
   
  )
}

export default HRSideBar