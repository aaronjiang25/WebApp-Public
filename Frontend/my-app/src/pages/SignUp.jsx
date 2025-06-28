import "../cssFile/signup.css";
import React, { useEffect } from "react";
import { matchRoutes } from "react-router-dom";

function SignUp() {
  // use state for both form data and error message

  // use fetch send data to the backend

  return (
    <div class="tab-content signup-content">
      <h1 className="ml-5">
        Lets Make An
        <span> Account</span>
      </h1>
      <div id="signup-form-contaier">
        <form>
          <div class="signup-controls">
            <div class="signup-control">
              <label for="signup-email">Email</label>
              <input
                id="signup-email"
                type="email"
                placeholder="Enter email"
              ></input>
            </div>
            <div class="signup-control mt-4">
              <label>Password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="Password"
              ></input>
            </div>
            <div class="signup-control mt-4">
              <label>Re-enter Password</label>
              <input
                id="signup-reenter-password"
                type="password"
                placeholder="Password"
              ></input>
            </div>
          </div>
          <button type="submit" class="btn btn-primary ">
            Sign Up
          </button>
        </form>
      </div>
      <div id="warning Message Box">
        <p></p>
      </div>
    </div>
  );
}

export default SignUp;
