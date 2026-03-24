import React ,{useState, useEffect} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import DepartmentList from './DepartmentList'
import { createDepartment } from '../../api/department'

const AddDepartment = () => {

    const [department,setDepartment]=useState({
    departmentName:'',
    departmentCode:''
    })

    const navigate=useNavigate()
 
    const handleChange=(e)=>{
       const {name,value}=e.target;
       setDepartment({...department,[name]:value})
       console.log("name:", name, "value:", value); 
    }

    const handleSubmit=async (e)=>{
        e.preventDefault()
        try{
         const data=await createDepartment(department)
         console.log("department",department);
   
        if(data.success){
          navigate("/hr-dashboard/departments")
         }
        }
        catch(error){
          alert("Something went wrong!")
        }
    }

  return (
    <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96'>
        <div>
            <h3 className='text-2xl font-bold mb-6'>Add Department</h3> 
        </div>

        <form onSubmit={handleSubmit}>

          <div>
                <label htmlFor="departmentCode" className='text-sm font-medium text-gray-700'>Department Code</label>
                <input type="text"
                name='departmentCode'
                placeholder='Enter Dep Code'
                className='mt-1 w-full p-2 border border-gray-300 rounded-md' 
                onChange={handleChange}
                required
                
                />
            </div>

            <div>
                <label htmlFor="departmentName" className='text-sm font-medium text-gray-700'>Department Name</label>
                <input type="text" 
                name='departmentName'
                placeholder='Enter Dep Name'            
                className='mt-1 w-full p-2 border border-gray-300 rounded-md' 
                onChange={handleChange}
                required/>
            </div>

           
            <button className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'>Add Department</button>
        </form>
     
    </div>
  )
}

export default AddDepartment