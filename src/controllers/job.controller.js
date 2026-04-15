import Job from "../models/job.model.js";

// GET ALL JOBS
export const getJobs = (req, res) => {
  let jobs = Job.getAll();

  // 🔍 SEARCH
  const search = req.query.search;
  if (search) {
    jobs = jobs.filter((j) =>
      j.jobdesignation.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // 📄 PAGINATION (ADD THIS)
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const start = (page - 1) * limit;

  const paginatedJobs = jobs.slice(start, start + limit);

  res.render("jobs/list", {
    title: "Jobs",
    jobs: paginatedJobs,
    currentPage: page,
    totalPages: Math.ceil(jobs.length / limit),
  });
};

// SHOW CREATE PAGE
export const getCreateJob = (req, res) => {
  res.render("jobs/create", { title: "Create Job" });
};

// 🔥 CREATE JOB (FIXED HERE)
export const createJob = (req, res) => {
  // ✅ VALIDATION
  if (!req.body.jobdesignation || !req.body.companyname) {
    req.session.error = "All fields required";
    return res.redirect("/jobs/create");
  }

  // ✅ ADD userId (VERY IMPORTANT)
  Job.create({
    ...req.body,
    userId: req.session.user.id,
  });

  req.session.success = "Job created";
  res.redirect("/jobs");
};

// GET JOB DETAILS
export const getJobDetails = (req, res) => {
  const job = Job.getById(req.params.id);

  if (!job) {
    return res.redirect("/jobs");
  }

  res.render("jobs/details", {
    title: "Job Details",
    job,
  });
};

// SHOW UPDATE PAGE
export const getUpdateJob = (req, res) => {
  const job = Job.getById(req.params.id);

  if (!job) return res.redirect("/jobs");

  // ✅ AUTH CHECK
  if (job.userId !== req.session.user.id) {
    return res.redirect("/jobs");
  }

  res.render("jobs/update", {
    title: "Update Job",
    job,
  });
};

// UPDATE JOB
export const updateJob = (req, res) => {
  const job = Job.getById(req.params.id);

  // ✅ AUTH CHECK
  if (!job || job.userId !== req.session.user.id) {
    return res.redirect("/jobs");
  }

  Job.update(req.params.id, req.body);

  req.session.success = "Job updated";
  res.redirect("/jobs");
};

// DELETE JOB
export const deleteJob = (req, res) => {
  const job = Job.getById(req.params.id);

  // ✅ AUTH CHECK
  if (!job || job.userId !== req.session.user.id) {
    return res.redirect("/jobs");
  }

  Job.delete(req.params.id);

  req.session.success = "Job deleted";
  res.redirect("/jobs");
};

// GET APPLICANTS
export const getApplicants = (req, res) => {
  const job = Job.getById(req.params.id);

  if (!job) return res.redirect("/jobs");

  res.render("applicants/list", {
    title: "Applicants",
    applicants: job.applicants,
  });
};
