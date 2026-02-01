import './App.css';
import { Routes, Route } from 'react-router-dom';

// Import Pages
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';

// Import Layouts
import Layout from './components/Layout';

function App() {
  return (
    <Routes>
      {/* Routes without Navbar */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Register />} />

      {/* Routes with Navbar */}
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
