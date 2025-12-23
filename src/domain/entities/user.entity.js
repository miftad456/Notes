export class User {
  constructor({ username, password }) {
    if (!username) {
      throw new Error("Username is required");
    }

    if (!password) {
      throw new Error("Password is required");
    }

    this.username = username;
    this.password = password;
  }
}
