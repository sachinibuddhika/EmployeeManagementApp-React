import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getDepartmentById, updateDepartment } from '../../api/department'

const EditDepartment = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [department, setDepartment] = useState({
    departmentName: '',
    departmentCode: ''
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        const response = await getDepartmentById(id);
        console.log('Department data:', response);
        
        if (response.success) {
          setDepartment({
            departmentName: response.data.departmentName,
            departmentCode: response.data.departmentCode
          });
        } else {
          setError('Failed to fetch department');
        }
      } catch (error) {
        console.error("Failed to fetch department:", error);
        setError('Error loading department');
      } finally {
        setLoading(false);
      }
    };
    
    fetchDepartment();
  }, [id]);

  const handleChange = (e) => {
    setDepartment({
      ...department,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const departmentData = {
        departmentId: parseInt(id),
        departmentName: department.departmentName,
        departmentCode: department.departmentCode
      };
      
      console.log("departmentData", departmentData);
      const response = await updateDepartment(departmentData);
      console.log('Update response:', response);
      
      if (response.success) {
        alert('Department updated successfully');
        navigate('/hr-dashboard/departments');
      } else {
        setError('Failed to update department');
      }
    } catch (error) {
      console.error("Failed to update department:", error);
      setError('Error updating department');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-5">Loading...</div>;
  if (error) return <div className="p-5 text-red-500">{error}</div>;

  return (
    <div className="p-5 max-w-md mx-auto">
      <h3 className="text-2xl font-bold mb-4">Edit Department</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Department Name</label>
          <input
            type="text"
            name="departmentName"
            value={department.departmentName}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>
        
        <div>
          <label className="block mb-1">Department Code</label>
          <input
            type="text"
            name="departmentCode"
            value={department.departmentCode}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>
        
        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Department'}
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/hr-dashboard/departments')}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditDepartment