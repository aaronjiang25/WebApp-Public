import { Link } from "react-router-dom";
import React from 'react';
import '../cssFile/footer.css'
function Footer() {
  return (
    <footer className="footer py-3">
      <ul className="nav justify-content-center border-bottom pb-3 mb-3">
        <li className="nav-item">
          <Link to="/Dashboard" className="nav-link px-2 text-white">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <a href="/games" className="nav-link px-2 text-white">Games</a>
        </li>
        <li className="nav-item">
          <a href="/games" className="nav-link px-2 text-white">Review</a>
        </li>
        <li className="nav-item">
          <a href="/games" className="nav-link px-2 text-white">Thread</a>
        </li>
      </ul>
      <p className="text-center text-white">© 2025 WiGames, Inc</p>
    </footer>
  );
}


export default Footer;
