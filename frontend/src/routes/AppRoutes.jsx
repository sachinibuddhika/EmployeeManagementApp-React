import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Login from "../pages/Login.jsx";
import HRDashboard from "../pages/HRDashboard.jsx";
import EmployeeDashboard from "../pages/EmployeeDashboard.jsx";
import DepartmentList from "../components/department/DepartmentList.jsx";
import AddDepartment from "../components/department/AddDepartment.jsx";
import EditDepartment from "../components/department/EditDepartment.jsx";
import EmployeeList from "../components/employee/EmployeeList.jsx";
import AddEmployee from "../components/employee/AddEmployee.jsx";
import EditEmployee from "../components/employee/EditEmployee.jsx";

const AppRoutes = () => {
  return (
   <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/hr-dashboard"
        element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <HRDashboard />
          </ProtectedRoute>
        }
      >
         <Route path="departments" element={<DepartmentList/>} />
         <Route path="add-department" element={<AddDepartment/>} />
         <Route path="edit-department/:id" element={<EditDepartment/>} />

         <Route path="employees" element={<EmployeeList/>} />
         <Route path="add-employee" element={<AddEmployee/>} />
         <Route path="edit-employee/:id" element={<EditEmployee/>} />
      </Route>

      <Route
        path="/employee-dashboard"
        element={
          <ProtectedRoute allowedRoles={["Employee", "HR"]}>
            <EmployeeDashboard />
            
         </ProtectedRoute>
        }
      >
     
      </Route>
      <Route path="*" element={<Login />} />
    </Routes>
  )
}

export default AppRoutes