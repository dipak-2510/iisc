import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Analyzer from './pages/Analyzer';
import Results from './pages/Results';
import BatchMode from './pages/BatchMode';
import CoachMode from './pages/CoachMode';
import QuickGap from './pages/QuickGap';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analyze" element={<Analyzer />} />
        <Route path="/results" element={<Results />} />
        <Route path="/batch" element={<BatchMode />} />
        <Route path="/coach" element={<CoachMode />} />
        <Route path="/quick" element={<QuickGap />} />
      </Routes>
    </BrowserRouter>
  );
}
