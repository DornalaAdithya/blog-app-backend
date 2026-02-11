import exp from "express";
import { connect } from "mongoose";
import { config } from "dotenv";
import { userRoute } from "./APIs/UserAPI.js";
import { adminRoute } from "./APIs/AdminAPI.js";
import { authorRoute } from "./APIs/AuthorApi.js";
import cookieParser from "cookie-parser";
import { commonRoute } from "./APIs/Common-API.js";

config(); //process.env //used to access the env variable's

//create the express application
const app = exp();

//add body parser middleware
app.use(exp.json());
//add cookie parser middleware
app.use(cookieParser());

//Routes
//connect APIs
app.use("/user-api", userRoute);
app.use("/author-api", authorRoute);
app.use("/admin-api", adminRoute);
app.use("/common-api", commonRoute);

//connect to DB
const connectDB = async () => {
  try {
    await connect(process.env.DB_URL);
    console.log("---DataBase conncetion Successfull---");
    //start http server
    app.listen(process.env.PORT, () => console.log("server started"));
  } catch (err) {
    console.log("***Error in DataBase connection***", err);
  }
};

connectDB();

//identifying invalid path
app.use((req, res, next) => {
  // console.log(req.url);
  res.json({ message: `${req.url} is a Invalid path` });
});

//add error handling middleware  , handle the errors
app.use((err, req, res, next) => {
  console.log("error :", err);
  res.json({ message: "error", reason: err.message });
}); //error handling middleware doesnt forward req to next middeware.
