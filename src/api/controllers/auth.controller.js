import { registerUser,loginUser,logoutUser } from "../../usecases/user/user.usecase.js";
import { userRepository } from "../../infrastructure/repositories/user.repository.js";

export const register = async (req, res) => {
  try {
    const user = await registerUser(
      req.body,
      userRepository
    );

    return res.status(201).json({
      message: "User registered successfully",
      user
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};
export const login = async (req, res) => {
  try {
    const result = await loginUser(req.body, userRepository);
    // result: { message, tokens: { accessToken, refreshToken } }
    return res.json({
      message: result.message,
      accessToken: result.tokens.accessToken,
      refreshToken: result.tokens.refreshToken
    });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    await logoutUser(refreshToken, userRepository); // <--- use lowercase
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};