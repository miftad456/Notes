import { UserModel } from "../models/user.model.js";

export const userRepository = {
  create: async (user) => {
    const newUser = await UserModel.create(user);
    return newUser;
  },

  findByUsername: async (username) => {
    return await UserModel.findOne({ username });
  },

  findByRefreshToken: async (refreshToken) => {
    return await UserModel.findOne({ refreshTokens: refreshToken });
  },

  update: async (id, data) => {
    return await UserModel.findByIdAndUpdate(id, data, { new: true });
  }
};
