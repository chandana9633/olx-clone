import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/Pages/Home/Home";
import Login from "./Components/Pages/Login/Login";
import Signup from "./Components/Pages/Signup/Signup";
import Sell from "./Components/Pages/Sell/Sell";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/sell" element={<Sell />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;