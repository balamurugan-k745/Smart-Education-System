import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageStudents from './pages/admin/ManageStudents';
import ManageVolunteers from './pages/admin/ManageVolunteers';
import ManageClasses from './pages/admin/ManageClasses';
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import ParentDashboard from './pages/parent/ParentDashboard';
import StudentRegister from './pages/parent/StudentRegister';
import VolunteerRegister from './pages/auth/VolunteerRegister';
import ParentRegister from './pages/auth/ParentRegister';
import EnrollClass from './pages/parent/EnrollClass';
import Attendance from './pages/volunteer/Attendance';
import ClassStudents from './pages/volunteer/ClassStudents';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register/volunteer" element={<VolunteerRegister />} />
        <Route path="/register/parent" element={<ParentRegister />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<ManageStudents />} />
        <Route path="/admin/volunteers" element={<ManageVolunteers />} />
        <Route path="/admin/classes" element={<ManageClasses />} />
        <Route path="/volunteer" element={<VolunteerDashboard />} />
        <Route path="/parent" element={<ParentDashboard />} />
        <Route path="/parent/register-student" element={<StudentRegister />} />
        <Route path="/parent/enroll" element={<EnrollClass />} />
        <Route path="/volunteer/attendance" element={<Attendance />} />
        <Route path="/volunteer/students" element={<ClassStudents />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;