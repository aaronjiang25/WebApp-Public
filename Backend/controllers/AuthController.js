import bcrypt from "bcrypt";
import pool from "../db/index.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SaltRound = 12;

const JWTSECRET = process.env.JWT_SECRET;

async function Signup(req, res) {
  var formbody = req.body;
  if (formbody.email == "" || formbody.password == "") {
    return res.status(400).json({ message: "Missing email or password" });
  }
  try {
    console.log(`SELECT * FROM public."User" WHERE Email = ${formbody.email}`);
    const result = await pool.query(
      `SELECT * FROM public."User" WHERE Email = '${formbody.email}'`
    );
    if (result.rows.length != 0) {
      res
        .status(409)
        .json({ message: "Email is already associated with an account" });
    } else {
      let hashsedPassword = await hashPassword(formbody.password);
      console.log(hashsedPassword);
      let result = await pool.query(
        `INSERT INTO public."User" (Email, Password) VALUES($1, $2) RETURNING Email, Password`,
        [formbody.email, hashsedPassword]
      );
      res.status(201).json(result.rows[0]);
    }
  } catch (err) {
    res.status(500).json({ message: err });
  }
}

async function Signin(req, res) {
  let formData = req.body;
  if (formData.email === "" || formData.password === "") {
    return res.status(400).json({ message: "Email or password is empty" });
  }
  try {
    let result = await pool.query(
      `SELECT Email, Password, UserId FROM public."User" WHERE Email = $1`,
      [formData.email]
    );
    if (result.rows.length == 0) {
      return res
        .status(401)
        .json({ message: "Password or email doesn't exist" });
    }

    let row = result.rows[0];
    console.log(row);
    let isPasswordSame = await ComparePassword(formData.password, row.password);
    console.log(isPasswordSame);
    if (isPasswordSame === true && formData.email === row.email) {
      let token = jwt.sign(
        { email: formData.email, userId: row.UserId },
        JWTSECRET,
        { expiresIn: "30m" }
      );
      console.log("token: ", token);
      res.status(200).json({ jwt_token: token });
    } else {
      res.status(401).json({ message: "Password or email doesn't match" });
    }
  } catch (err) {
    console.log("here");
    res.status(500).json({ message: err });
  }
}

async function hashPassword(password) {
  let hashedPassword = await bcrypt.hash(password, SaltRound);
  return hashedPassword;
}

async function ComparePassword(plainPassword, hashsedPassword) {
  let isMatch = await bcrypt.compare(plainPassword, hashsedPassword);
  return isMatch;
}
export { Signup, Signin };
