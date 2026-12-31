import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";

import { Toaster } from "react-hot-toast";
import { AppProvider } from "./context/AppContext";
import EmployerDashboard from "./pages/EmployerDashboard";
import SeekerDashboard from "./pages/SeekerDashboard";
import JobDetails from "./pages/JobDetails";
import EmployerProfile from "./pages/EmployerProfile";
import WhyUsPage from "./pages/Whyus";
import ResetPassword from "./pages/ResetPassword";
import EmployerPost from "./pages/EmployerPost";
import SuperAdminProfile from "./pages/SuperAdminProfile";
import SuperAdminDashboard from "./pages/SuperAdminPages/SuperAdminDashboard";
import GetAllSeeker from "./pages/SuperAdminPages/GetAllSeekers";
import GetAllEmployers from "./pages/SuperAdminPages/GetAllEmployer";
import GetAllApplications from "./pages/SuperAdminPages/GetAllApplications";
import GetAllJobs from "./pages/SuperAdminPages/GetAllJobs";


function App() {
  return (
    <AppProvider>
      {/* Toast notifications */}
      <Toaster position="top-center" />

      {/* Navbar */}
      <Navbar />

      {/* Main Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/employer-dashboard" element={<EmployerDashboard />} />
        <Route path="/employer-post" element={<EmployerPost />} />
        <Route path="/seeker-dashboard" element={<SeekerDashboard />} />
        
       
        <Route path="/employer-profile" element={<EmployerProfile />} />
        <Route path="/superAdmin-profile" element={<SuperAdminProfile/>}/>
        <Route path="/admin/seekers" element={<GetAllSeeker/>}/>
        <Route path="/admin/employers" element={<GetAllEmployers/>}/>
        <Route path="/admin/applications" element={<GetAllApplications/>}/>
        <Route path="/admin/jobs" element={<GetAllJobs/>}/>
        <Route path="/admin" element={<SuperAdminDashboard/>}/>

      </Routes>
    </AppProvider>
  );
}

export default App;
