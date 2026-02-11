import exp from "express";
import { authenticate } from "../services/authService.js";
import { UserTypeModel } from "../models/UserTypeModel.js";
import { hash, compare } from "bcryptjs";

export const commonRoute = exp.Router();

//login Route (common for User,Author,Admin)
commonRoute.post("/login", async (req, res) => {
  //get userCred Object
  let userCred = req.body;
  //call authenticate service
  let { token, user } = await authenticate(userCred);
  //save token as httpOnlyCookie
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });
  //send res
  res.status(200).json({ message: "Login Successful", payload: user });
});

//logout Route (common for User,Author,Admin)
commonRoute.get("/logout", async (req, res) => {
  // Clear the cookie named 'token'
  res.clearCookie("token", {
    httpOnly: true, // Must match original  settings
    secure: false, // Must match original  settings
    sameSite: "lax", // Must match original  settings
  });
  res.status(200).json({ message: "Logged out Successfully" });
});

//Change password
commonRoute.put("/change-password", async (req, res) => {
  //get current password and new password
  let reqBody = req.body;
  const currPassword = reqBody.currentPassword;
  const newPassword = reqBody.newPassword;
  const email = reqBody.email;
  //check the current password is correct or not
  //get the user document with the email
  let userDoc = await UserTypeModel.findOne({ email: email });
  if (!userDoc) {
    return res.status(401).json({ message: "Invalid email" });
  }
  let actualPassword = userDoc.password;
  const isMatch = await compare(currPassword, actualPassword);
  if (!isMatch) {
    return res.status(401).json({ message: "Current password is Invalid" });
  }
  userDoc.password = newPassword;
  userDoc.validate();
  //hash the new password
  const hashedPassword = await hash(newPassword, 10);
  //replace current password with new password
  userDoc.password = hashedPassword;
  //save it to DB
  await userDoc.save();
  //send response
  res.status(200).json({ message: "password Updated" });
});
