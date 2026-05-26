import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Placeholder imports for pages
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/Services';
import Portfolio from './pages/Portfolio';
import GlobalOperations from './pages/GlobalOperations';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-brand-black text-brand-white font-sans">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/global-operations" element={<GlobalOperations />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
