import React ,{useState, useEffect} from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom"; 
import { loginUser } from '../api/auth';

const Login = () => {

  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState(null)
  const {login}= useAuth()
  const navigate = useNavigate();
  
  const handleSubmit= async (e)=>{
    e.preventDefault()

    try{
     
      const data = await loginUser(email, password); 
      console.log(data.user);
   
     if (data.success && data.user) {
        login(data.user, data.token);
        localStorage.setItem("token", data.token);

        if (data.user.role === "HR") 
        {
         navigate("/hr-dashboard");
        }
    
        else{
        navigate("/employee-dashboard");
        }
      }   
    }catch(error){
      console.log(error)
       if(error.response && !error.response.data.success){
        setError(error.response.data.error)
      }else{
        setError("Server Error")
      }
     
    }
  };
 
  return (
    <div
    className='flex flex-col items-center h-screen justify-center bg-gradient-to-b from-teal-600 from-50% to-gray-100 to-50% space-7-6'
    >
      <h6 className='font-sans font-bold text-3xl text-white mb-4'>Employee Management System</h6>
      <div className='border shadow p-6 w-80 bg-white'> 
        <h2 className='text-2xl font-bold mb-4'>Login</h2>
       {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit}>  
        
        <div className='mb-4'>
          <label htmlFor="email" className='blcok text-gray-700'>Email</label>
          <input 
          type="email" 
          className='w-full px-3 py-2 border' 
          placeholder='Enter Email' 
          onChange={(e)=>setEmail(e.target.value)}
          required
          />   
        </div>

        <div className='mb-4'>
          <label htmlFor="password" className='blcok text-gray-700'>Password</label>
          <input 
          type="password" 
          placeholder='******' 
          className='w-full px-3 py-2 border'
           onChange={(e)=>setPassword(e.target.value)}
           required
          />   
        </div>

        <div className='mb-4'>
          <button className='w-full bg-teal-600 text-white py-2'>Login</button>
        </div>
       

      </form>
      </div>
    </div>
  )
}

export default Login