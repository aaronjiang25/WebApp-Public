import { Link } from "react-router-dom";

function Header() {
  return (
    <header class="p-3 text-white" style={{ background: "#b88bdf" }}>
      <div class="container-fluid">
        <div class="d-flex flex-wrap align-items-center  justify-content-between  ">
          <ul class="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
            <li>
              <Link to="/Dashboard" class="nav-link px-2 text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/Games" class="nav-link px-2 text-white">
                Games
              </Link>
            </li>
            <li>
              <a href="#" class="nav-link px-2 text-white">
                Review
              </a>
            </li>
            <li>
              <a href="#" class="nav-link px-2 text-white">
                Thread
              </a>
            </li>
            <li>
              <Link to="/Search" class="nav-link px-2 text-white">
                Search
                </Link>
            </li>
          </ul>

          <div class="text-end">
            <button
              type="button"
              class="btn btn-outline-light me-2"
              onClick={(event) => (window.location.href = "/SignIn")}
            >
              Sign-in
            </button>
            <button
              type="button"
              class="btn btn btn-outline-light me-2"
              onClick={(event) => (window.location.href = "/SignUp")}
            >
              Sign-up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
