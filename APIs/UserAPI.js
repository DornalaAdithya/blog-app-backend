import exp from "express";
import { register } from "../services/authService.js";
import { ArticleModel } from "../models/ArticleModel.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { UserTypeModel } from "../models/UserTypeModel.js";

export const userRoute = exp.Router();

//Register User(public)
userRoute.post("/users", async (req, res) => {
  //get userObject from req
  let userObj = req.body;
  //call register function
  const newUserObj = await register({ ...userObj, role: "USER" });
  //send response
  res.status(201).json({ message: "User Created", payload: newUserObj });
});

//Read All Articles(protected)
userRoute.get("/articles", verifyToken, async (req, res) => {
  //read all the articles from the article collection
  let articles = await ArticleModel.find().populate("author");
  if (!articles) {
    return res
      .status(401)
      .json({ message: "articles empty", payload: articles });
  }
  res.status(200).json({ message: "Articles found", payload: articles });
});

//comment on articles(protected)
userRoute.post("/articles", verifyToken, async (req, res) => {
  let { user, articleId, comment } = req.body;
  console.log(user);
  let userDoc = await UserTypeModel.findById(user);
  if (!userDoc) {
    return res.status(401).json({ message: "user not found" });
  }
  if (userDoc?.role !== "USER") {
    return res.status(401).json({ message: "cannot comment" });
  }

  let artice = await ArticleModel.findById(articleId);
  if (!artice) {
    return res.status(401).json({ message: "user not found" });
  }

  //update
  let updatedArticle = await ArticleModel.findByIdAndUpdate(articleId, {
    $push: { comments: { user: user, comment: comment } },
  });
  //send response
  return res
    .status(200)
    .json({ message: "commented!", payload: updatedArticle });
});
