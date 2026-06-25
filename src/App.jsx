import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundAnimation from './components/BackgroundAnimation';

// Page Imports
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

// Construction Page Imports
import Construction from './pages/Construction/Construction';
import GeneralContracting from './pages/Construction/GeneralContracting';
import ConstructionConsultant from './pages/Construction/ConstructionConsultant';
import HouseRenovation from './pages/Construction/HouseRenovation';
import MetalRoofing from './pages/Construction/MetalRoofing';

// Payroll Page Imports
import PayrollHR from './pages/PayrollHR/PayrollHR';
import PayrollServices from './pages/PayrollHR/PayrollServices';
import PayrollAccountants from './pages/PayrollHR/PayrollAccountants';
import PayrollEducation from './pages/PayrollHR/PayrollEducation';

// Cleaning Page Imports
import Cleaning from './pages/Cleaning/Cleaning';
import WindowCleaning from './pages/Cleaning/WindowCleaning';
import EnhancedDeepCleaning from './pages/Cleaning/EnhancedDeepCleaning';
import JanitorialServices from './pages/Cleaning/JanitorialServices';
import FloorCleaning from './pages/Cleaning/FloorCleaning';

// Facilities Management Page Import
import FacilitiesManagement from './pages/FacilitiesManagement/FacilitiesManagement';

import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <BackgroundAnimation />
      <Navbar />
      
      {/* Page Content wrapper with padding for sticky navbar */}
      <main style={{ minHeight: 'calc(100vh - 80px)', paddingBottom: '40px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Construction routes */}
          <Route path="/services/construction" element={<Construction />} />
          <Route path="/services/construction/general-contracting" element={<GeneralContracting />} />
          <Route path="/services/construction/consultant" element={<ConstructionConsultant />} />
          <Route path="/services/construction/house-renovation" element={<HouseRenovation />} />
          <Route path="/services/construction/metal-roofing" element={<MetalRoofing />} />

          {/* Payroll & HR routes */}
          <Route path="/services/payroll-hr" element={<PayrollHR />} />
          <Route path="/services/payroll-hr/services" element={<PayrollServices />} />
          <Route path="/services/payroll-hr/accountants" element={<PayrollAccountants />} />
          <Route path="/services/payroll-hr/education" element={<PayrollEducation />} />

          {/* Cleaning routes */}
          <Route path="/services/cleaning" element={<Cleaning />} />
          <Route path="/services/cleaning/window-cleaning" element={<WindowCleaning />} />
          <Route path="/services/cleaning/deep-cleaning" element={<EnhancedDeepCleaning />} />
          <Route path="/services/cleaning/janitorial" element={<JanitorialServices />} />
          <Route path="/services/cleaning/floor-cleaning" element={<FloorCleaning />} />

          {/* Facilities Management route */}
          <Route path="/services/facilities-management" element={<FacilitiesManagement />} />

          {/* Legal routes */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
