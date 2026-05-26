import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { LanguageProvider } from './context/LanguageContext';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Companies from './pages/Companies';
import Individuals from './pages/Individuals';
import Resources from './pages/Resources';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="App flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow" style={{ paddingTop: '180px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/individuals" element={<Individuals />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
