import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { json } from "express";

dotenv.config();

function AuthenticationVerification(req, res) {
  const JWTSECRET = process.env.JWT_SECRET;
  let header = req.headers.authorization;
  let token = header.split(" ")[1];
  if (typeof token == "undefined" || token == "") {
    return res.status(401).json({ message: "Token is missing" });
  }
  try {
    let decoded = jwt.verify(token, JWTSECRET);
    if (decoded != "") {
      next();
    }
  } catch (err) {
    res.status(403).json({ message: "Not authorized to access the resource" });
  }
}

export default AuthenticationVerification;
