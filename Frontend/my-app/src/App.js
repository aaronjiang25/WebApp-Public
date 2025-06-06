import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import Header from "./components/Header";
import Footer from "./components/Footer";
import GameSearchPage from "./Pages/GameSearchPage";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="Signin" element={<SignIn />}></Route>
        <Route path="Signup" element={<SignUp />}></Route>
        <Route path="Search" element={<GameSearchPage />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
