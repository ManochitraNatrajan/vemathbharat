import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import ContactUs from './pages/ContactUs';
import QuoteRequest from './pages/QuoteRequest';
// Individual Insurance Pages
import MotorInsurance from './pages/insurance/MotorInsurance';
import HealthInsurance from './pages/insurance/HealthInsurance';
import TravelInsurance from './pages/insurance/TravelInsurance';
import HomeInsurance from './pages/insurance/HomeInsurance';
import MarineInsurance from './pages/insurance/MarineInsurance';
import BurglaryInsurance from './pages/insurance/BurglaryInsurance';
import FireInsurance from './pages/insurance/FireInsurance';
import LifeInsurance from './pages/insurance/LifeInsurance';
// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ScrollToTop from './components/ScrollToTop';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="get-quote" element={<QuoteRequest />} />
          
          {/* General Insurance Pages */}
          <Route path="services/motor-insurance" element={<MotorInsurance />} />
          <Route path="services/health-insurance" element={<HealthInsurance />} />
          <Route path="services/travel-insurance" element={<TravelInsurance />} />
          <Route path="services/home-insurance" element={<HomeInsurance />} />
          <Route path="services/marine-insurance" element={<MarineInsurance />} />
          <Route path="services/burglary-insurance" element={<BurglaryInsurance />} />
          <Route path="services/fire-insurance" element={<FireInsurance />} />
          
          {/* Life Insurance */}
          <Route path="services/life-insurance" element={<LifeInsurance />} />
          
          {/* Admin */}
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <AnimatedRoutes />
      </Router>
    </HelmetProvider>
  );
}

export default App;
