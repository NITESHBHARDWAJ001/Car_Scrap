import Home from './pages/Home';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 antialiased">
      <Navbar />
      <Home />
      <ScrollToTop />
    </div>
  );
}