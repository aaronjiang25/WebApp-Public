import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Header from "./components/Header";
import Footer from "./components/Footer";
import GameSearchPage from "./pages/GameSearchPage";
import Games from "./pages/Games"
function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="Dashboard" element={<Dashboard />} />
            <Route path="Signin" element={<SignIn />} />
            <Route path="Signup" element={<SignUp />} />
            <Route path="Search" element={<GameSearchPage />} />
            <Route path="Games" element={<Games />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}


export default App;
