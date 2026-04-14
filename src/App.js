import logo from './logo.svg';
import './App.css';
import Login from "./pages/Login"
import Signup from "./pages/SignUp";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inbox from "./pages/Inbox";
import Compose from "./pages/Compose";
import Profile from "./pages/Profile";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/compose" element={<Compose />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
