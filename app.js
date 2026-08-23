import { configDotenv } from "dotenv";
configDotenv({path:"./.env"})
import express from "express";
import session from "express-session";
import passport from "passport";
import "./auth/google.auth.js";

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(
  session({
    secret: "mysecret",
    resave: false,
    saveUninitialized: true,
  }),
);
app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
  res.send("<a href='/auth/google'>Login With Google</a>");
});

app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/", successRedirect:"/profile"}),
);

function authenticatedCheck(req,res,next) {
  if(req.isAuthenticated()){ 
    return next();
  }
  res.redirect("/")
} 

app.get("/profile",authenticatedCheck,async(req,res) => {
  // console.log(req.user); 
  res.send(`<h1>Welcome ${req.user.displayName}</h1>
    <img src="${req.user.photos[0].value}"/>
    <a href="/logout">Logout</a>`)
}) 

app.get("/logout" ,async(req,res) => {
 req.logOut(() =>{
  res.redirect("/")
 })
})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
