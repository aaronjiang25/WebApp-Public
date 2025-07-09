import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="py-3 my-4"
      style={{
        backgroundColor: "#transparent",
        textAlign: "center",
      }}
    >
      <ul className="nav justify-content-center border-bottom pb-3 mb-3">
        <li className="nav-item">
          <Link to="/Dashboard" className="nav-link px-2 text-body-secondary">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <a href="#" className="nav-link px-2 text-body-secondary">Games</a>
        </li>
        <li className="nav-item">
          <a href="#" className="nav-link px-2 text-body-secondary">Review</a>
        </li>
        <li className="nav-item">
          <a href="#" className="nav-link px-2 text-body-secondary">Thread</a>
        </li>
      </ul>
      <p className="text-center text-body-secondary">© 2025 WiGames, Inc</p>
    </footer>
  );
}


export default Footer;
