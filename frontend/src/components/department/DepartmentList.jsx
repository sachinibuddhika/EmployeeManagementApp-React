import React, { useEffect, useState } from 'react'
import { Link,useNavigate} from 'react-router-dom'
import { getDepartments } from '../../api/department'
import { deleteDepartment } from '../../api/department'

const DepartmentList = () => {
  const [departments, setDepartments] = useState([])
  const navigate = useNavigate() 
  
const handleDelete = async (id) => {
  if (window.confirm('Are you sure you want to delete this department?')) {
    try {
      const response = await deleteDepartment(id);
      if (response.success) {
        alert('Department deleted successfully');
        const updatedDepartments = departments.filter(dept => dept.id !== id);
        setDepartments(updatedDepartments);
      } else {
        alert('Failed to delete department');
      }
    } catch (error) {
      console.error("Failed to delete department:", error);
      alert('Error deleting department');
    }
  }
};

  useEffect(() => {
    console.log('EmployeeList useEffect running');
    const fetchDepartments = async () => {
      try {
        const response = await getDepartments();
        console.log(response);
          if (Array.isArray(response)) {
          let sno = 1;
          const mappedData = response.map(dep => ({
            id: dep.departmentId,
            sno: sno++,
            dep_code:dep.departmentCode,
            dep_name: dep.departmentName
          }));
          setDepartments(mappedData);
        } 
   
      } catch (error) {
        console.error("Failed to fetch departments:", error);
      }
    };
    fetchDepartments();
  }, []);

  return (
    <div className='p-5'>
      <div className='text-center'>
        <h3 className='text-2xl font-bold'>Manage Departments</h3>
      </div>

      <div className='flex justify-between items-center mb-4'>   
        <Link to='/hr-dashboard/add-department' className='px-4 py-1 bg-teal-600 rounded text-white'>
          Add New Department
        </Link>
      </div>
      
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">S No</th>
            <th className="border p-2">Department Code</th>
            <th className="border p-2">Department Name</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td className="border p-2 text-center">{dept.sno}</td>
                 <td className="border p-2 text-center">{dept.dep_code}</td>
              <td className="border p-2">{dept.dep_name}</td>
              <td className="border p-2 text-center">
                <button className="bg-blue-500 text-white px-3 py-1 rounded mr-2" onClick={() => navigate(`/hr-dashboard/edit-department/${dept.id}`)}>Edit</button>
                <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={()=>handleDelete(dept.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DepartmentList