import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import WorkerRegister from './components/worker/WorkerRegister';
import WorkerLogin from './components/worker/WorkerLogin';
import WorkerDashboard from './components/worker/WorkerDashboard';
import SkillTest from './components/worker/SkillTest';
import JobMatches from './components/worker/JobMatches';
import WorkerProfile from './components/worker/WorkerProfile';
import ReviewSubmission from './components/worker/ReviewSubmission';
import BusinessRegister from './components/business/BusinessRegister';
import BusinessLogin from './components/business/BusinessLogin';
import BusinessDashboard from './components/business/BusinessDashboard';
import PostJob from './components/business/PostJob';
import MatchedWorkers from './components/business/MatchedWorkers';
import WorkerProfileView from './components/business/WorkerProfileView';
import ReviewWorker from './components/business/WorkerReview';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import ManageWorkers from './components/admin/ManageWorkers';
import ManageBusiness from './components/admin/ManageBusiness';
import ManageCategories from './components/admin/ManageCategories';
import ManageSkillTests from './components/admin/ManageSkillTests';
import Reports from './components/admin/Reports';
import ChatList from './components/chat/ChatList';
import ChatWindow from './components/chat/ChatWindow';
import AIHelpBot from './components/AIHelpBot';
import BusinessNavbar from './components/business/BusinessNavbar';
import AdminEditProfile from './components/admin/AdminEditProfile';
import AboutPag from './components/about';
import WorkerView from "./components/admin/WorkerView";
import BusinessView from './components/admin/BusinessView';
import ViewQuestion from "./components/admin/ViewQuestion";
import EditQuestion from "./components/admin/EditQuestion";
import AdminForgotPassword from './components/admin/AdminForgotPassword';
import WorkerForgotPassword from './components/worker/WorkerForgotPassword';
import BusinessForgotPassword from './components/business/BusinessForgotPassword';
import BusinessJobPosts from './components/business/BusinessJobPosts';
import HireRequests from "./components/worker/HireRequests";
import AdminManageJob from './components/admin/AdminManageJob';
import EditWorkerProfile from './components/worker/EditWorkerProfile';
import WorkerReviews from './components/worker/WorkerReviews';
import BusinessWorkerRequests from './components/business/BusinessWorkerRequests';
import BusinessJobDetails from './components/business/BusinessJobDetails';
import BusinessEditPost from './components/business/BusinessEditPost';
import BusinessProfile from './components/business/BusinessProfile';



export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPag />} />
          
          {/* Worker Routes */}
          <Route path="/worker/register" element={<WorkerRegister />} />
          <Route path="/worker/login" element={<WorkerLogin />} />
          <Route path="/worker/dashboard" element={<WorkerDashboard />} />
          <Route path="/worker/skill-test" element={<SkillTest />} />
          <Route path="/worker/job-matches" element={<JobMatches />} />
          <Route path="/worker/profile" element={<WorkerProfile />} />
          <Route path="/worker/review" element={<ReviewSubmission />} />
          <Route path="/worker/forgot-password" element={<WorkerForgotPassword />} />
          <Route path="/worker/hire-requests" element={<HireRequests />} />
          <Route path="/worker/review/:id" element={<ReviewSubmission />} />
          <Route path="/worker/profile/edit" element={<EditWorkerProfile />} />
          <Route path="/worker/reviews" element={<WorkerReviews />} />

          {/* Business Routes */}
          <Route path="/business/register" element={<BusinessRegister />} />
          <Route path="/business/login" element={<BusinessLogin />} />
          <Route path="/business/dashboard" element={<BusinessDashboard />} />
          <Route path="/business/post-job" element={<PostJob />} />
          <Route path="/business/matched-workers" element={<MatchedWorkers />} />
          <Route path="/business/worker-profile/:id" element={<WorkerProfileView />} />
          <Route path="/business/review-worker/:id" element={<ReviewWorker />} />
        
          <Route path="/business/businessNavbar" element={<BusinessNavbar />} />
          <Route path="/business/forgot-password" element={<BusinessForgotPassword />} />
          <Route path="/business/job-posts" element={<BusinessJobPosts />} />
          <Route path="/business/worker-requests" element={<BusinessWorkerRequests/>} />       
         <Route path="/business/job-details" element={<BusinessJobDetails/>} />
         <Route path="/business/edit-job/:id" element={<BusinessEditPost />} />
         <Route path="/business/profile" element={<BusinessProfile />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/manage-workers" element={<ManageWorkers />} />
          <Route path="/admin/manage-business" element={<ManageBusiness />} />
          <Route path="/admin/manage-categories" element={<ManageCategories />} />
          <Route path="/admin/manage-skill-tests" element={<ManageSkillTests />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/edit-profile/:id" element={<AdminEditProfile />} />     
          <Route path="/admin/worker/:id" element={<WorkerView />} />
          <Route path="/admin/business/:id" element={<BusinessView />} />
          <Route path="/admin/view-question/:id" element={<ViewQuestion />} />
          <Route path="/admin/edit-question/:id" element={<EditQuestion />} />
          <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
          <Route path="/admin/manage-jobs" element={<AdminManageJob />} />
         <Route path="/business/review-worker/:id" element={<ReviewWorker />} />
          
       {/* Business Chat */}
<Route path="/business/chat" element={<ChatList />} />
<Route path="/business/chat/:id" element={<ChatWindow />} />

{/* Worker Chat */}
<Route path="/worker/chat" element={<ChatList />} />
<Route path="/worker/chat/:id" element={<ChatWindow />} />



        </Routes>
        
        <AIHelpBot />
      </div>
    </Router>
  );
}
