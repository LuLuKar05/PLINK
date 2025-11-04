import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Wrapped from './pages/Wrapped';
import Compare from './pages/Compare';
import DemoWrapped from './pages/DemoWrapped';
import DemoComparison from './pages/DemoComparison';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo" element={<DemoWrapped />} />
        <Route path="/demo-compare" element={<DemoComparison />} />
        <Route path="/wrapped/:steamId" element={<Wrapped />} />
        <Route path="/compare" element={<Compare />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

