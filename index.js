import express from "express";
import path from "path";
import ejsLayouts from "express-ejs-layouts";
import session from "express-session";
import cookieParser from "cookie-parser";

import jobRoutes from "./src/routes/job.routes.js";
import userRoutes from "./src/routes/user.routes.js";
import applicantRoutes from "./src/routes/applicant.routes.js";

import { lastVisitMiddleware } from "./src/middlewares/lastVisit.middleware.js";

const app = express();
const PORT = 5000;
// VIEW ENGINE
app.set("view engine", "ejs");
app.set("views", path.join(path.resolve(), "src", "views"));
// LAYOUT SETUP
app.use(ejsLayouts);
app.set("layout", "layouts/layout");

// MIDDLEWARES
// form data
app.use(express.urlencoded({ extended: true }));

// cookies
app.use(cookieParser());

// session
app.use(
  session({
    secret: "SecretKey",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  }),
);

// last visit tracking (must come after session)
app.use(lastVisitMiddleware);

// STATIC FILES
app.use(express.static("public"));

// GLOBAL VARIABLES (IMPORTANT)
app.use((req, res, next) => {
  // logged-in user
  res.locals.currentUser = req.session.user || null;

  // flash messages
  res.locals.success = req.session.success;
  res.locals.error = req.session.error;

  // clear flash messages after showing
  req.session.success = null;
  req.session.error = null;

  // last visit (GLOBAL FIX)
  res.locals.lastVisit = req.lastVisit || null;

  next();
});

// ROUTES

// auth routes
app.use("/", userRoutes);

// job routes
app.use("/jobs", jobRoutes);

// applicant routes
app.use("/", applicantRoutes);

// HOME PAGE
app.get("/", (req, res) => {
  res.render("index", {
    title: "Home",
  });
});

// 404 PAGE
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Not Found",
  });
});

// SERVER START
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
