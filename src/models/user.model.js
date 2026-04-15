let users = [];

export default class User {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  // REGISTER
  static register(name, email, password) {
    // ❗ prevent duplicate users
    const exists = users.find((u) => u.email === email);
    if (exists) return null;

    const newUser = new User(Date.now(), name, email, password);
    users.push(newUser);
    return newUser;
  }

  // LOGIN
  static login(email, password) {
    return users.find((u) => u.email === email && u.password === password);
  }

  // (optional but useful)
  static getById(id) {
    return users.find((u) => u.id == id);
  }
}
