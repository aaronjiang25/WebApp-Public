
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import  Dashboard  from './pages/Dashboard';
import  Login from './pages/Login';
import  SignUp  from './pages/SignUp';

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element = {<Dashboard />}></Route>
        <Route path="Login" element={<Login />}></Route>
        <Route path="Signup" element={<SignUp />}></Route>
      </Routes>
    </BrowserRouter>
  );
}


export default App;
