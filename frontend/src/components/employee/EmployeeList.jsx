import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getEmployees, deleteEmployee } from '../../api/employee'

const EmployeeList = () => {
  const [employees, setEmployees] = useState([])
  const navigate = useNavigate()

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        const response = await deleteEmployee(id);
        if (response.success) {
          alert('Employee deleted successfully');
          const updatedEmployees = employees.filter(emp => emp.id !== id);
          setEmployees(updatedEmployees);
        } else {
          alert('Failed to delete employee');
        }
      } catch (error) {
        console.error("Failed to delete employee:", error);
        alert('Error deleting employee');
      }
    }
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await getEmployees();
        console.log(response);
        if (Array.isArray(response)) {
          let sno = 1;
          const mappedData = response.map(emp => ({
            id: emp.employeeId,
            sno: sno++,
            firstName: emp.firstName,
            lastName: emp.lastName,
            email: emp.email,
            dob: emp.dob,
            age: emp.age,
            salary: emp.salary,
            departmentId: emp.departmentId,
            contactNo: emp.contactNo,
            role: emp.role
          }));
          setEmployees(mappedData);
        }
      } catch (error) {
        console.error("Failed to fetch employees:", error);
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div className='p-5'>
      <div className='text-center'>
        <h3 className='text-2xl font-bold'>Manage Employees</h3>
      </div>

      <div className='flex justify-between items-center mb-4'>
        <Link to='/hr-dashboard/add-employee' className='px-4 py-1 bg-teal-600 rounded text-white'>
          Add New Employee
        </Link>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">S No</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Contact No</th>
              <th className="border p-2">DOB</th>
              <th className="border p-2">Age</th>
              <th className="border p-2">Salary</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td className="border p-2 text-center">{emp.sno}</td>
                <td className="border p-2">{emp.firstName} {emp.lastName}</td>
                <td className="border p-2">{emp.email}</td>
                <td className="border p-2">{emp.contactNo}</td>
                <td className="border p-2">{emp.dob}</td>
                <td className="border p-2 text-center">{emp.age}</td>
                <td className="border p-2 text-right">Rs.{emp.salary}</td>
                <td className="border p-2">{emp.role}</td>
                <td className="border p-2 text-center">
                  <button 
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2" 
                    onClick={() => navigate(`/hr-dashboard/edit-employee/${emp.id}`)}
                  >
                    Edit
                  </button>
                  <button 
                    className="bg-red-500 text-white px-3 py-1 rounded" 
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default EmployeeList