export const isAuth = (req, res, next) => {
  if (!req.session.user) {
    req.session.error = "Please login first";
    return res.redirect("/login");
  }
  next();
};
