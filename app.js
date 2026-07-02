import express from "express";
import session from "express-session";
import passport from "passport";

const app = express();

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:'16kb'}));
app.use(session({
  secret:"mysecret",
  resave:false,
  saveUninitialized:true
}))
app.use(passport.initialize());
app.use(passport.session())

app.get("/",(req,res) => {
    console.log("Hello!");
})
