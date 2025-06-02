import { useNavigate } from "react-router-dom";
import "../cssFile/signin.css";
function SignIn() {
  return (
    <div class="tab-content signin-content">
      <h1>
        <span>Welcome </span>
        Back
      </h1>
      <div id="signin-form-contaier">
        <form>
          <div class="signin-controls">
            <div class="signin-control">
              <label for="sigin-email">Email</label>
              <input
                id="signin-email"
                type="email"
                placeholder="Enter email"
              ></input>
            </div>
            <div class="signin-control mt-4">
              <label>Password</label>
              <input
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
      <div id="warning Message Box">
        <p></p>
      </div>
    </div>
  );
}

export default SignIn;
