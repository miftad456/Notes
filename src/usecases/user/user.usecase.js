import { User } from "../../domain/entities/user.entity.js";
import { PasswordService } from "../../infrastructure/services/password.service.js";
import { generateAccessToken, generateRefreshToken } from "../../infrastructure/services/jwt.service.js";
export const registerUser = async (data, userRepo) => {
  // 1. Apply domain rules
  const userEntity = new User(data);

  // 2. Check if user exists
  const existingUser = await userRepo.findByUsername(userEntity.username);
  if (existingUser) {
    throw new Error("Already registered");
  }

  // 3. Hash password using PasswordService
  const hashedPassword = await PasswordService.hash(userEntity.password);

  // 4. Save user
  const user = await userRepo.create({
    username: userEntity.username,
    password: hashedPassword
  });

  // 5. Return safe response
  return {
    id: user._id,
    username: user.username
  };
};

export const loginUser = async (data, userRepo) => {
  const { username, password } = data;

  // 1. Find user
  const user = await userRepo.findByUsername(username);
  if (!user) throw new Error("Invalid username or password");

  // 2. Compare password
  const isMatch = await PasswordService.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid username or password");

  // 3. Generate tokens
  const accessToken = generateAccessToken({ id: user._id });
  const refreshToken = generateRefreshToken({ id: user._id });

  // 4. Save refresh token in DB
  user.refreshTokens = [...(user.refreshTokens || []), refreshToken];
  await userRepo.update(user._id, { refreshTokens: user.refreshTokens });

  // 5. Return success message + tokens + basic user info
  return {
    message: "Logged in successfully",
    tokens: {
      accessToken,
      refreshToken
    }
  };
};
export const logoutUser = async (refreshToken, userRepo) => {
  if (!refreshToken) throw new Error("Refresh token required");

  // Find user with this refresh token
  const user = await userRepo.findByRefreshToken(refreshToken);
  if (!user) return; // already logged out

  // Remove refresh token
  user.refreshTokens = user.refreshTokens.filter((t) => t !== refreshToken);
  await userRepo.update(user._id, { refreshTokens: user.refreshTokens });
};