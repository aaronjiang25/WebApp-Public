import "../cssFile/signup.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  // use state for both form data and error messages
  const baseAPIURL = process.env.REACT_APP_BASE_APIURL;

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    repassword: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e) {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
    // TODO- check if the entered passwords match
  }

  async function OnSubmit(e) {
    e.preventDefault();
    debugger;
    if (
      formData.email === "" ||
      formData.password === "" ||
      formData.repassword === ""
    ) {
      return setErrorMessage("Either email or password is missing");
    }

    if (formData.password !== formData.repassword) {
      // maybe check
      return setErrorMessage("There is mismatch between entered passwords");
    }

    let apiUrl = `${baseAPIURL}auth/users/signup`;
    let response = await fetch(apiUrl, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(formData),
    });
    debugger;
    if (response.status === 201) {
      navigate("/Signin");
    } else if (response.status === 409) {
      setFormData((prev) => {
        return { email: "", password: "", repassword: "" };
      });
      setErrorMessage("The email already exsist! Please sign in");
    } else {
      setErrorMessage("Sign up failed! Please try again");
      //TODO- Show user the response
    }
    // use fetch send data to the backend
  }

  return (
    <div class="tab-content signup-content">
      <h1 className="ml-5">
        Lets Make An
        <span> Account</span>
      </h1>
      <div id="signup-form-contaier">
        <form id="sign-in" onSubmit={OnSubmit}>
          <div class="signup-controls">
            <div class="signup-control">
              <label for="signup-email">Email</label>
              <input
                id="signup-email"
                name="email"
                type="email"
                value={formData.email}
                placeholder="Enter email"
                onChange={handleChange}
              ></input>
            </div>
            <div class="signup-control mt-4">
              <label>Password</label>
              <input
                id="signup-password"
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              ></input>
            </div>
            <div class="signup-control mt-4">
              <label>Re-enter Password</label>
              <input
                id="signup-reenter-password"
                type="password"
                name="repassword"
                placeholder="Password"
                value={formData.repassword}
                onChange={handleChange}
              ></input>
            </div>
          </div>
          <button type="submit" class="btn btn-primary">
            Sign Up
          </button>
        </form>
      </div>
      <div id="warningMessageBox">
        {errorMessage && errorMessage !== "" && <p>{errorMessage}</p>}
      </div>
    </div>
  );
}

export default SignUp;
