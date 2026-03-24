import React from 'react'
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';



const Navbar = () => {
    const {user, logout}=useAuth();
    const navigate = useNavigate();

    if (!user) return null;

   const handleLogout = () => {
    console.log("logout called")
        logout();
        navigate('/login');
  };
  return (
    <div className='flex justify-between h-12 mt-5 bg-teal '>
        <p className=" pl-5 text-Black font-medium text-sm md:text-base truncate">Welcome {user.fname}!</p>
        <button className='px-4 py-1 bg-teal-700 hover:bg-teal-800 rounded mr-5' onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Navbar