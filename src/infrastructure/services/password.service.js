import bcrypt from "bcrypt";

export const PasswordService = {
  // Hash a plain password
  hash: async (plainPassword) => {
    return await bcrypt.hash(plainPassword, 10);
  },

  // Compare plain password with hashed password
  compare: async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
};
