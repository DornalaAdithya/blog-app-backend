import jwt from "jsonwebtoken";
import { config } from "dotenv";

config();

export const verifyToken = async (req, res, next) => {
  //read token from req
  let token = req.cookies.token;
  if (token === undefined) {
    return res.status(400).json({ message: "Unauthorized Req. Please Login" });
  }
  //verify the validity of the token(decoding the token)
  let decodedToken = jwt.verify(token, process.env.SECRET_KEY);
  console.log(decodedToken);
  //forward request to next middleware/route
  next();
};

