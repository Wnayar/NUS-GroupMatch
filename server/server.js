import express from "express";
import cors from "cors";
import router from "./routes/router.js";
import mongoose from "mongoose";
import MongoStore from "connect-mongo";
import session from "express-session";
import { SESS_NAME, SESS_SECRET, SESS_LIFETIME } from "./sessionconfig.js";
import {
  protectRoutes,
  adminProtectedRoutes,
} from "./controllers/helperFunctions.js";

const PORT = process.env.PORT || 5050;
const app = express();
const Mongo_URI =
  "mongodb+srv://nic:qYJHPI2nfYIcf8nH@mernapp.qpkdhp7.mongodb.net/?retryWrites=true&w=majority&appName=MERNapp";

// Connect to mongoDB with Mongoose
(async () => {
  try {
    await mongoose.connect(Mongo_URI);
    console.log("Mongoose connected");
  } catch (err) {
    console.log(err);
  }
})();

// Set corsoptions for development, might be able to remove in production
const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// express-session middleware
app.use(
  session({
    name: SESS_NAME,
    secret: SESS_SECRET,
    saveUninitialized: false,
    resave: false,
    store: MongoStore.create({
      client: mongoose.connection.getClient(),
      dbName: "session",
      collection: "session",
      ttl: parseInt(SESS_LIFETIME) / 1000,
    }),
    cookie: {
      sameSite: true,
      maxAge: parseInt(SESS_LIFETIME),
      secure: false,
      // secure: true (replace above with this when deploying, allows only https connection to start a session)
    },
  }),
);

// log requests
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// authentication check middleware
app.use(protectRoutes);

// admin authentication middleware
app.use(adminProtectedRoutes);

app.use("/", router);

// start the Express server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
