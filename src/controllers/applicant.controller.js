import Job from "../models/job.model.js";

// SHOW APPLY PAGE
export const getApply = (req, res) => {
  const job = Job.getById(req.params.id); // ✅ get real job

  if (!job) {
    return res.redirect("/jobs"); // ✅ safety
  }

  res.render("applicants/apply", {
    title: "Apply Job", // ✅ FIX (main issue)
    job,
  });
};

// HANDLE APPLY
export const postApply = (req, res) => {
  const applicant = {
    name: req.body.name,
    email: req.body.email,
    contact: req.body.contact,
    resumePath: req.file ? `/uploads/${req.file.filename}` : "",
  };

  Job.addApplicant(req.params.id, applicant);

  req.session.success = "Applied successfully";
  res.redirect("/jobs");
};
