import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Login from '../pages/auth/Login';
import Dashboard from '../pages/dashboard/Dashboard';
import AdminLayout from '../layouts/AdminLayout';

function AppRoutes() {
  return (
    <BrowserRouter>
    <Routes element= {<AdminLayout/>}>
     <Route path= "/" element={<Login/>} />
     <Route path= "/dashboard" element={<Dashboard/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes;