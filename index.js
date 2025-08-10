if(process.env.NODE_ENV != "production"){
    require('dotenv').config()
}

const express = require("express");
const methodOverride = require("method-override");
const path = require("path");
const mongoose = require("mongoose");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');

const userRouter = require("./Router/user.js");
const listingRouter = require("./Router/listing.js");
const reviewRouter = require("./Router/reviews.js");
const searchRouter = require("./Router/search.js");
const filterRouter = require("./Router/filters.js");

const MongoDBurl = process.env.MongoDB_url

async function main() {
    await mongoose.connect(MongoDBurl);
}
main()
    .then(() => {
        console.log("Successful");
    })
    .catch((err) => {
        console.log(err);
    });

const app = express();
const port = 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(methodOverride("_method"));

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.engine("ejs", ejsMate);

// MongoDB connect setup

const store = MongoStore.create({
    mongoUrl:MongoDBurl,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter:24*3600,
})

// Session setup

const sessionOptions = {
    store ,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};

// Passport setup

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Local 

app.use("/", (req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

// main Routes

app.use("/listings", listingRouter);
app.use("/listings/:id/review", reviewRouter);
app.use("/", userRouter);
app.use("/search", searchRouter);
app.use("/filter",filterRouter);

// terms Ruote

app.get("/terms", (req, res) => {
    res.render("./listings/terms.ejs", { effectiveDate: "july 14 2025" });
});

// Privacy Ruote

app.get("/privacy", (req, res) => {
    res.render("./listings/privacy.ejs");
});

// For all Another Routes

app.all("*", (req, res, next) => {
    next(new ExpressError(404, "Page not found!"));
});

// Error Handler

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong" } = err;
    res.render("./listings/error.ejs", { err });
});

// Listen Route

app.listen(port, () => {
    console.log(`server liten on ${port}`);
});