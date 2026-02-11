import exp from "express";
import { register } from "../services/authService.js";
import { ArticleModel } from "../models/ArticleModel.js";
import { checkAuthor } from "../middlewares/checkAuthor.js";
import { verifyToken } from "../middlewares/verifyToken.js";

export const authorRoute = exp.Router();

//Register Author(public)
authorRoute.post("/users", async (req, res) => {
  //get userObj from body
  let userObj = req.body;
  //call the register
  const newUserObj = await register({ ...userObj, role: "AUTHOR" });
  //send response
  res.status(201).json({ message: "author created", payload: newUserObj });
});

//Create Article(protected)
authorRoute.post("/articles", verifyToken, checkAuthor, async (req, res) => {
  //get articleObj from req body
  let articleObj = req.body;

  //check for the author

  // let author = await UserTypeModel.findById(articleObj.author);
  // if (!author || author.role !== "AUTHOR") {
  //   return res.status(401).json({ message: "Author Not found" });
  // }

  //This part is handled by the middleware 'checkAuthor'

  //create the article document
  const articleDoc = new ArticleModel(articleObj);
  //save it.
  let createdArticleDoc = await articleDoc.save();
  //send the response
  res
    .status(201)
    .json({ message: "article created", payload: createdArticleDoc });
});

//Read Articles of Author(protected)
authorRoute.get(
  "/articles/:authorId",
  verifyToken,
  checkAuthor,
  async (req, res) => {
    //get author id
    const authorId = req.params.authorId;

    //check the author

    // let author = await UserTypeModel.findById(authorId);
    // if (!author || author.role !== "AUTHOR") {
    //   return res.status(401).json({ message: "Author Not found" });
    // }

    //This part is handled by the middleware 'checkAuthor'

    //read articles
    let articles = await ArticleModel.find({
      author: authorId,
      isActiveArticle: true,
    }).populate("author", "firstName email");
    //send res
    res.status(200).json({ message: "Articles", payload: articles });
  },
);

//Edit Article(protected)
authorRoute.put("/articles", verifyToken, checkAuthor, async (req, res) => {
  //get modified article from req
  let newArticle = req.body;
  //find the artice
  //check the article is published by the author recived from the client
  let articleOfDB = await ArticleModel.findOne({
    _id: newArticle.articleId,
    author: newArticle.author,
  });
  if (!articleOfDB) {
    return res.status(401).json({ message: "Article Not Found" });
  }
  //update the article
  let modifiedArticleDoc = await ArticleModel.findByIdAndUpdate(
    newArticle.articleId,
    {
      $set: {
        title: newArticle.title,
        category: newArticle.category,
        content: newArticle.content,
      },
    },
    { new: true, runValidators: true },
  );

  //send res
  res
    .status(200)
    .json({ message: "article updated", payload: modifiedArticleDoc });
});

//Delete (soft delete) Article(protected)
authorRoute.delete("/articles", verifyToken, checkAuthor, async (req, res) => {
  //get modified article from req
  let article = req.body;
  //find the article
  //check the article is published by the author recived from the client
  let articleOfDB = await ArticleModel.findOne({
    _id: article.articleId,
    author: article.author,
  });
  if (!articleOfDB) {
    return res.status(401).json({ message: "Article Not Found" });
  }
  //update the status of isArticleActive
  let modifiedArticleDoc = await ArticleModel.findByIdAndUpdate(
    article.articleId,
    { $set: { isActiveArticle: false } },
    { new: true, runValidators: true },
  );
  //send res
  res
    .status(200)
    .json({ message: "article deleted", payload: modifiedArticleDoc });
});
