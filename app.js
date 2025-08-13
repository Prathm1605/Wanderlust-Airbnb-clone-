if(process.env.NODE_ENV != "production"){
  require('dotenv').config();
}

const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const port = 8080;
const methodOverride = require('method-override');
const ExpressError = require("./utils/ExpressError.js");
const ejsMate = require("ejs-mate");
const listingRoutes = require("./routes/listings.js");
const reviewRoutes = require("./routes/reviews.js");
const userRoutes = require("./routes/users.js");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const user = require("./models/user.js");
const dbUrl = process.env.ATLAS_DBURL;

console.log(dbUrl);

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

const store = MongoStore.create({
  mongoUrl:dbUrl,
  crypto:{
    secret:process.env.SECRET
  },
  touchAfter:24*3600,
})

store.on("error",()=>{
  console.log("ERROR IN MONGO SESSION STORE", err);
})

const sessionOption = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")))

app.use(methodOverride('_method'))
app.use(express.urlencoded({ extended: true }))

app.engine("ejs", ejsMate);

// =================================================================
// ✅ ADDED: Middleware to force HTTPS in production
// This checks if the request is not secure (by checking the header
// set by Render's proxy) and redirects it to the HTTPS version.
// =================================================================
app.use((req, res, next) => {
  if (process.env.NODE_ENV === "production" && req.headers['x-forwarded-proto'] !== 'https') {
    return res.redirect('https://' + req.headers.host + req.url);
  }
  next();
});


// 1. Session middleware must be set up first
app.use(session(sessionOption));
// 2. Flash middleware (depends on session)
app.use(flash());
// 3. Initialize Passport
app.use(passport.initialize());
// 4. Enable persistent login sessions
app.use(passport.session());
// 5. Set up Passport strategy
passport.use(user.createStrategy());
// 6. Serialize and deserialize user
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
})

app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.get("/demouser", async (req, res) => {
  let fakeUser = new user({
    email: "student@gmail.com",
    username: "delta",
  });

  try {
    let registeredUser = await user.register(fakeUser, "helloWorld");
    console.log("User registered successfully:", registeredUser);
    res.send("success");

  } catch (e) {
    console.error("Error registering user:", e.message);
    res.send("failure");
  }
});

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);
app.use("/", userRoutes);

//Review Route
//1. Use a named wildcard parameter
//Change your catch-all route to include a parameter name:
app.all("/*splat", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found!!"));
});

//Cast validation error middleware
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something Went Wrong!!" } = err;
  res.status(statusCode).render("listings/error.ejs", { message });
})

app.listen(port, () => {
  console.log(`Listening to the port ${port}`);
})