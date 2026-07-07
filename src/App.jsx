import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Landing from './pages/Landing';
import AISearch from './pages/AISearch';
import SearchResults from './pages/SearchResults';
import ConsultantProfile from './pages/ConsultantProfile';
import Booking from './pages/Booking';
import Webinars from './pages/Webinars';
import WebinarDetail from './pages/WebinarDetail';
import StudentDashboard from './pages/StudentDashboard';
import ConsultantDashboard from './pages/ConsultantDashboard';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/ai-search" element={<AISearch />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route path="/consultant/:id" element={<ConsultantProfile />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/webinars" element={<Webinars />} />
          <Route path="/webinar/:id" element={<WebinarDetail />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/consultant-dashboard" element={<ConsultantDashboard />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
