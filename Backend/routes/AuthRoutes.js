import express from "express";
import { Signup, Signin } from "../controllers/AuthController.js";

let authrouter = express.Router();

authrouter.post("/signup", Signup);

authrouter.post("/signin", Signin);

export default authrouter;
