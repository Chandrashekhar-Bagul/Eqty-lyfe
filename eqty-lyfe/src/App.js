import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MyNavbar from './Components/Navbar';
import Footer from './Components/Footer';
import ScrollTo from './Components/ScrollTo';

// Pages
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';

function App() {
  return (
    <Router>
      <MyNavbar />
      <ScrollTo /> 
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/Leverage" element={<Page1/>} />
        <Route path="/TechSolution" element={<Page2 />} />
        <Route path="/case" element={<Page3/>} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
