import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard.jsx";
import SignIn from "./Pages/SignIn.jsx";
import SignUp from "./Pages/SignUp.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import GameSearchPage from "./GameSearchPage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="Signin" element={<SignIn />}></Route>
        <Route path="Signup" element={<SignUp />}></Route>
        <Route path="/search" element={<GameSearchPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
