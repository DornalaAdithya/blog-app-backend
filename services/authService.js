import { UserTypeModel } from "../models/UserTypeModel.js";
import { hash, compare } from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "dotenv";

config();

//register function
export const register = async (userObj) => {
  //create document
  const userDocument = new UserTypeModel(userObj);
  //validate for empty password
  await userDocument.validate(); //validate the password
  //hash and replace the plain password
  const hashedPassword = await hash(userObj.password, 10);
  //save
  userDocument.password = hashedPassword;
  const created = await userDocument.save();
  //convert document to object to remove password (using .toObject)
  const newUserObj = created.toObject();
  //remove password
  delete newUserObj.password;
  //return user obj without password
  return newUserObj;
};

//authenticate function
export const authenticate = async ({ email, password }) => {
  //check user with email & role
  const user = await UserTypeModel.findOne({ email });
  if (!user) {
    const err = new Error("Invalid email");
    err.status = 401;
    throw err;
  }

  //compare passwords
  const isMatch = await compare(password, user.password);
  if (!isMatch) {
    const err = new Error("Invalid password");
    err.status = 401;
    throw err;
  }

  //if user valid ,but blocked by admin
  if (!user.isActive) {
    return res
      .status(401)
      .json({ message: "your account is blocked. Please contact Admin" });
  }

  //generate token
  const token = jwt.sign(
    {
      useId: user._id,
      role: user.role,
      email: user.email,
    },
    process.env.SECRET_KEY,
    { expiresIn: "1h" },
  );
  const userObj = user.toObject();
  delete userObj.password;
  return { token, user: userObj };
};
