export function lastVisitMiddleware(req, res, next) {
  const lastVisit = req.cookies.lastVisit;

  if (lastVisit) {
    req.lastVisit = lastVisit;
  }

  const now = new Date().toLocaleString();
  res.cookie("lastVisit", now, { maxAge: 1000 * 60 * 60 * 24 }); // 24 hours

  next();
}
