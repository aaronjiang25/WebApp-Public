function Footer() {
  return (
    <footer
      class="py-3 my-4"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
      }}
    >
      {" "}
      <ul class="nav justify-content-center border-bottom pb-3 mb-3">
        {" "}
        <li class="nav-item">
          <a href="#" class="nav-link px-2 text-body-secondary">
            Home
          </a>
        </li>{" "}
        <li class="nav-item">
          <a href="#" class="nav-link px-2 text-body-secondary">
            Games
          </a>
        </li>{" "}
        <li class="nav-item">
          <a href="#" class="nav-link px-2 text-body-secondary">
            Review
          </a>
        </li>{" "}
        <li class="nav-item">
          <a href="#" class="nav-link px-2 text-body-secondary">
            Thread
          </a>
        </li>{" "}
      </ul>{" "}
      <p class="text-center text-body-secondary">© 2025 WiGames, Inc</p>{" "}
    </footer>
  );
}

export default Footer;
