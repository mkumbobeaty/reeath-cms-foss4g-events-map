import Navbar from '@/components/Navbar';
import Home from '@/index';

export default function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      <Navbar />
      <Home />
    </div>
  );
}
