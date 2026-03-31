import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import HomeAlt from './pages/HomeAlt';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Exam from './pages/Exam';
import ExamResults from './pages/ExamResults';
import Practice from './pages/Practice';
import Scenarios from './pages/Scenarios';
import Planner from './pages/Planner';
import Leaderboard from './pages/Leaderboard';
import Badges from './pages/Badges';
import Pricing from './pages/Pricing';
import Checkout from './pages/Checkout';
import Subscription from './pages/Subscription';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home-alt" element={<HomeAlt />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exam" element={<Exam />} />
        <Route path="/exam/results" element={<ExamResults />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/scenarios" element={<Scenarios />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/badges" element={<Badges />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;
