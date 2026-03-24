import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getEmployeeById, updateEmployee } from '../../api/employee'
import { getDepartments } from '../../api/department'

const EditEmployee = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  console.log('EditEmployee loaded with ID:', id); 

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
    passwordHash: ''
  })
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
     console.log('Fetching departments...');

    const fetchDepartments = async () => {
      try {
        const response = await getDepartments();
           console.log('Departments response:', response);

        if (Array.isArray(response)) {
          setDepartments(response);
        }
      } catch (error) {
        console.error("Failed to fetch departments:", error);
      }
    };
    fetchDepartments();
  }, []);

  useEffect(() => {
    const fetchEmployee = async () => {
      console.log('Fetching employee with ID:', id); 
      try {
        const response = await getEmployeeById(id);
        console.log('Employee data:', response);
        
        if (response.success) {
          setEmployee({
            firstName: response.data.firstName,
            lastName: response.data.lastName,
            email: response.data.email,
            dob: response.data.dob,
            age: response.data.age,
            salary: response.data.salary,
            departmentId: response.data.departmentId,
            contactNo: response.data.contactNo,
            role: response.data.role,
            passwordHash: response.data.passwordHash
          });
        } else {
          setError('Failed to fetch employee');
        }
      } catch (error) {
        console.error("Failed to fetch employee:", error);
        setError('Error loading employee');
      } finally {
        setLoading(false);
      }
    };
    
    fetchEmployee();
  }, [id]);


  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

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

  const handleDobChange = (e) => {
    const dob = e.target.value;
    const age = calculateAge(dob);
    setEmployee({
      ...employee,
      dob: dob,
      age: age
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const employeeData = {
      employeeId: parseInt(id),
      firstName: employee.firstName || '',
      lastName: employee.lastName || '',
      email: employee.email || '',
      dob: employee.dob || '',
      age: parseInt(employee.age) || 0,
      salary: parseFloat(employee.salary) || 0,
      departmentId: parseInt(employee.departmentId) || 0,
      contactNo: employee.contactNo || '',
      role: employee.role || '',
      passwordHash:employee.passwordHash || ''
};
      if (!employee.departmentId || employee.departmentId === '') {
  alert('Please select a department');
  setLoading(false);
  return;
}

if (!employee.role || employee.role === '') {
  alert('Please select a role');
  setLoading(false);
  return;
}
      console.log('Sending employee data:', employeeData); 
      console.log("employeeData", employeeData);
      const response = await updateEmployee(employeeData);
      console.log('Update response:', response);
      
      if (response.success) {
        alert('Employee updated successfully');
        navigate('/hr-dashboard/employees');
      } else {
        setError('Failed to update employee');
      }
    } catch (error) {
      console.error("Failed to update employee:", error);
      setError('Error updating employee');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-5">Loading...</div>;
  if (error) return <div className="p-5 text-red-500">{error}</div>;

  return (
    <div className="p-5 max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold mb-4">Edit Employee</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">First Name</label>
            <input
              type="text"
              name="firstName"
              value={employee.firstName}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          
          <div>
            <label className="block mb-1">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={employee.lastName}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
        </div>
        
        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={employee.dob}
              onChange={handleDobChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          
          <div>
            <label className="block mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={employee.age}
              className="w-full px-3 py-2 border rounded bg-gray-100"
              readOnly
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">Salary</label>
            <input
              type="number"
              name="salary"
              value={employee.salary}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          
          <div>
            <label className="block mb-1">Contact No</label>
            <input
              type="text"
              name="contactNo"
              value={employee.contactNo}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">Department</label>
            <select
              name="departmentId"
              value={employee.departmentId}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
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
            <label className="block mb-1">Role</label>
            <select
              name="role"
              value={employee.role}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            >
              <option value="">Select Role</option>
              <option value="Employee">Employee</option>
              <option value="HR">HR</option>
            </select>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Employee'}
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/hr-dashboard/employees')}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditEmployee