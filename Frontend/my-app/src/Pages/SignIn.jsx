import { useNavigate } from "react-router-dom";
import "../cssFile/signin.css";
import { useState } from "react";
function SignIn() {
  let navigate = useNavigate();

  const baseAPIURL = process.env.REACT_APP_BASE_APIURL;

  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function onChange(e) {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  }

  async function OnSubmit(e) {
    e.preventDefault();

    if (formData.email === "" || formData.password === "") {
      return setErrorMessage("Either password or email is missing");
    }

    let apiUrl = `${baseAPIURL}auth/users/signin`;

    let response = await fetch(apiUrl, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(formData),
    });
    if (response.status === 200) {
      // redirect to main page and get the jwt token
      // add the token to session storage
      let token = await response.json();

      sessionStorage.setItem("token", token.jwt_token);

      navigate("/Home");
    } else if (response.status === 401) {
      // navigate to the sign up page

      navigate("/Signup");
    } else {
      setErrorMessage("Sign in failed! Please try again");
    }
  }

  return (
    <div class="tab-content signin-content">
      <h1>
        <span>Welcome </span>
        Back
      </h1>
      <div id="signin-form-contaier">
        <form onSubmit={OnSubmit}>
          <div class="signin-controls">
            <div class="signin-control">
              <label for="sigin-email">Email</label>
              <input
                onChange={onChange}
                name="email"
                id="signin-email"
                type="email"
                placeholder="Enter email"
              ></input>
            </div>
            <div class="signin-control mt-4">
              <label>Password</label>
              <input
                onChange={onChange}
                name="password"
                id="signin-password"
                type="password"
                placeholder="Password"
              ></input>
            </div>
          </div>
          <button type="submit" class="btn btn-primary ">
            Sign in
          </button>
        </form>
      </div>
      <div id="warningMessageBox">
        {errorMessage !== "" && <p>{errorMessage}</p>}
      </div>
    </div>
  );
}

export default SignIn;
