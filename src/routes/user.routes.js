import express from "express";
import {
  getRegister,
  postRegister,
  getLogin,
  postLogin,
  logout,
} from "../controllers/user.controller.js";

const router = express.Router();

//  PREVENT ACCESS IF ALREADY LOGGED IN
const isGuest = (req, res, next) => {
  if (req.session.user) {
    return res.redirect("/jobs"); // ✅ redirect if logged in
  }
  next();
};

// REGISTER
router.get("/register", isGuest, getRegister);
router.post("/register", postRegister);

// LOGIN
router.get("/login", isGuest, getLogin);
router.post("/login", postLogin);

// LOGOUT
router.get("/logout", logout);

export default router;
