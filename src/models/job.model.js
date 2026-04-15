let jobs = [];

export default class Job {
  constructor(
    id,
    jobcategory,
    jobdesignation,
    joblocation,
    companyname,
    salary,
    applyby,
    skillsrequired,
    numberofopenings,
    jobposted,
    userId,
  ) {
    this.id = id;
    this.jobcategory = jobcategory;
    this.jobdesignation = jobdesignation;
    this.joblocation = joblocation;
    this.companyname = companyname;
    this.salary = salary;
    this.applyby = applyby;
    this.skillsrequired = skillsrequired;
    this.numberofopenings = numberofopenings;
    this.jobposted = jobposted;
    this.userId = userId; // Track which user posted the job
    this.applicants = [];
  }

  // ❗ FIXED: create now uses FULL DATA (not title/company)
  static create(data) {
    const job = new Job(
      Date.now(),
      data.jobcategory,
      data.jobdesignation,
      data.joblocation,
      data.companyname,
      data.salary,
      data.applyby,
      data.skillsrequired,
      data.numberofopenings,
      new Date().toLocaleString(),
      data.userId, // Pass userId from controller
    );

    jobs.push(job);
    return job;
  }

  static getAll() {
    return jobs;
  }

  // READ ONE
  static getById(id) {
    return jobs.find((job) => job.id == id);
  }

  // ❗ FIXED: update full fields (not title/company)
  static update(id, data) {
    const job = this.getById(id);
    if (!job) return;

    job.jobcategory = data.jobcategory || job.jobcategory;
    job.jobdesignation = data.jobdesignation || job.jobdesignation;
    job.joblocation = data.joblocation || job.joblocation;
    job.companyname = data.companyname || job.companyname;
    job.salary = data.salary || job.salary;
    job.applyby = data.applyby || job.applyby;
    job.skillsrequired = data.skillsrequired || job.skillsrequired;
    job.numberofopenings = data.numberofopenings || job.numberofopenings;
  }

  // DELETE
  static delete(id) {
    jobs = jobs.filter((job) => job.id != id);
  }

  // ADD APPLICANT
  static addApplicant(id, applicant) {
    const job = this.getById(id);
    if (!job) return;

    job.applicants.push(applicant);
  }

  // GET APPLICANTS
  static getApplicants(id) {
    const job = this.getById(id);
    return job ? job.applicants : [];
  }
}
