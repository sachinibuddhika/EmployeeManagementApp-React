import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createEmployee } from '../../api/employee'
import { getDepartments } from '../../api/department'

const AddEmployee = () => {
  const [departments, setDepartments] = useState([])
  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
    dob: '',
    age: '',
    salary: '',
    departmentId: '',
    contactNo: '',
    role: '',
    password: '' // Add password field
  })

  const navigate = useNavigate()

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await getDepartments();
        if (Array.isArray(response)) {
          setDepartments(response);
        } else if (response && response.success && Array.isArray(response.data)) {
          setDepartments(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch departments:", error);
      }
    };
    fetchDepartments();
  }, []);

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'dob') {
      const age = calculateAge(value);
      setEmployee({ 
        ...employee, 
        [name]: value,
        age: age
      });
    } else {
      setEmployee({ ...employee, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const employeeData = {
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        dob: employee.dob,
        age: parseInt(employee.age),
        salary: parseFloat(employee.salary),
        departmentId: parseInt(employee.departmentId),
        contactNo: employee.contactNo,
        role: employee.role,
        passwordHash: employee.password // Send password as passwordHash
      };
      
      console.log("employeeData", employeeData);
      const data = await createEmployee(employeeData);

      if (data.success) {
        navigate("/hr-dashboard/employees");
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert(error.message || "Something went wrong!");
    }
  };

  return (
    <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
      <div>
        <h3 className='text-2xl font-bold mb-6'>Add Employee</h3>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='grid grid-cols-2 gap-4'>
          <div>
            <label className='text-sm font-medium text-gray-700'>First Name</label>
            <input
              type="text"
              name='firstName'
              placeholder='Enter First Name'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className='text-sm font-medium text-gray-700'>Last Name</label>
            <input
              type="text"
              name='lastName'
              placeholder='Enter Last Name'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div>
          <label className='text-sm font-medium text-gray-700'>Email</label>
          <input
            type="email"
            name='email'
            placeholder='Enter Email'
            className='mt-1 w-full p-2 border border-gray-300 rounded-md'
            onChange={handleChange}
            required
          />
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <div>
            <label className='text-sm font-medium text-gray-700'>Password</label>
            <input
              type="password"
              name='password'
              placeholder='Enter Password'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className='text-sm font-medium text-gray-700'>Confirm Password</label>
            <input
              type="password"
              name='confirmPassword'
              placeholder='Confirm Password'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <div>
            <label className='text-sm font-medium text-gray-700'>Date of Birth</label>
            <input
              type="date"
              name='dob'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className='text-sm font-medium text-gray-700'>Age</label>
            <input
              type="number"
              name='age'
              value={employee.age}
              className='mt-1 w-full p-2 border border-gray-300 rounded-md bg-gray-100'
              readOnly
            />
          </div>
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <div>
            <label className='text-sm font-medium text-gray-700'>Salary</label>
            <input
              type="number"
              name='salary'
              placeholder='Enter Salary'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className='text-sm font-medium text-gray-700'>Contact No</label>
            <input
              type="text"
              name='contactNo'
              placeholder='Enter Contact Number'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <div>
            <label className='text-sm font-medium text-gray-700'>Department</label>
            <select
              name='departmentId'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              {departments.map(dept => (
                <option key={dept.departmentId} value={dept.departmentId}>
                  {dept.departmentName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className='text-sm font-medium text-gray-700'>Role</label>
            <select
              name='role'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="Employee">Employee</option>
              <option value="HR">HR</option>
            </select>
          </div>
        </div>

        <button className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'>
          Add Employee
        </button>
      </form>
    </div>
  )
}

export default AddEmployee