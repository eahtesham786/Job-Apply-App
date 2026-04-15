import User from "../models/user.model.js";

export const getRegister = (req, res) => {
  res.render("register", { title: "Register" });
};

export const postRegister = (req, res) => {
  const { name, email, password } = req.body;

  const user = User.register(name, email, password);

  if (!user) {
    req.session.error = "User already exists";
    return res.redirect("/register");
  }

  req.session.success = "Registered successfully";
  res.redirect("/login");
};

export const getLogin = (req, res) => {
  res.render("login", { title: "Login" });
};

export const postLogin = (req, res) => {
  const { email, password } = req.body;

  const user = User.login(email, password);

  if (!user) {
    req.session.error = "Invalid credentials";
    return res.redirect("/login");
  }

  req.session.user = user;
  res.redirect("/jobs");
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
};
