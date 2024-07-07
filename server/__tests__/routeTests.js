import request from "supertest";
import UserCredential from "../schemas/userCredentialsSchema.js";
import UserProfile from "../schemas/userProfileSchema.js";
import express from "express";
import cors from "cors";
import router from "../routes/router.js";
import mongoose from "mongoose";
import MongoStore from "connect-mongo";
import session from "express-session";
import { SESS_NAME, SESS_SECRET, SESS_LIFETIME } from "../sessionconfig.js";
import { protectRoutes } from "../controllers/helperFunctions.js";

const app = express();
let server = "";

beforeAll(async () => {
  const PORT = process.env.PORT || 5050;

  const Mongo_URI =
    "mongodb+srv://nic:qYJHPI2nfYIcf8nH@mernapp.qpkdhp7.mongodb.net/UnitTest?retryWrites=true&w=majority&appName=MERNapp";

  (async () => {
    try {
      await mongoose.connect(Mongo_URI);
      console.log("Mongoose connected");
    } catch (err) {
      console.log(err);
    }
  })();

  const corsOptions = {
    origin: "http://localhost:5173",
    credentials: true,
  };

  app.use(cors(corsOptions));
  app.use(express.json());

  app.use(
    session({
      name: SESS_NAME,
      secret: SESS_SECRET,
      saveUninitialized: false,
      resave: false,
      store: MongoStore.create({
        client: mongoose.connection.getClient(),
        dbName: "UnitTest",
        collection: "session",
        ttl: parseInt(SESS_LIFETIME) / 1000,
      }),
      cookie: {
        sameSite: true,
        maxAge: parseInt(SESS_LIFETIME),
        secure: false,
      },
    }),
  );

  app.use(protectRoutes);

  app.use("/", router);

  server = app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
  const query = { username: "Tester" };
  await UserCredential.findOneAndDelete(query);
  await UserProfile.findOneAndDelete(query);
});

afterAll(async () => {
  server.close();
  mongoose.connection.close();
});

describe("Test Authentication Routes", function () {
  let cookie = "";

  test("signup", async () => {
    let res = await request(app).post("/signup").send({
      username: "Tester",
      telegramHandle: "TestMan",
      yearOfStudy: "3",
      course: "SampleCourse",
      email: "Test123@gmail.com",
      password: "55555",
    });
    expect(res.body.success).toEqual(true);

    res = await request(app).post("/signup").send({
      username: "Tester",
      telegramHandle: "TestMan",
      yearOfStudy: "3",
      course: "SampleCourse",
      email: "Test123@gmail.com",
      password: "55555",
    });
    expect(res.body.message).toEqual("Username Taken");

    res = await request(app).post("/signup").send({
      username: "Tester1",
      telegramHandle: "TestMan",
      yearOfStudy: "3",
      course: "SampleCourse",
      email: "Test123@gmail.com",
      password: "55555",
    });
    expect(res.body.message).toEqual("Email already exists");
  });

  test("login", async () => {
    let res = await request(app).post("/").send({
      email: "Test123@gmail.com",
      password: "blank",
    });
    expect(res.body.message).toEqual("Invalid Email or Password");

    res = await request(app).post("/").send({
      email: "Test123@gmail.com",
      password: "55555",
    });
    expect(res.body.username).toEqual("Tester");

    // Check if cookies are set
    expect(res.headers["set-cookie"]).toBeDefined();
    cookie = res.headers["set-cookie"];
  });

  test("logout", async () => {
    let res = await request(app).post("/logout").set("Cookie", cookie);
    expect(res.body.success).toEqual(true);

    // Check if cookies are deleted
    expect(res.headers["set-cookie"][0]).toEqual(
      "sid=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    );
  });

  test("ProtectRoutes", async () => {
    let res = await request(app).get("/user/Tester");
    expect(res.body.failedAuthentication).toEqual(true);
  });
});

describe("Test UserProfile Routes", function () {
  let cookie = "";
  let user = "";

  beforeAll(async () => {
    let loginRes = await request(app).post("/").send({
      email: "Test123@gmail.com",
      password: "55555",
    });
    cookie = loginRes.headers["set-cookie"];
  });

  afterAll(async () => {
    let res = await request(app).post("/logout").set("Cookie", cookie);
  });

  test("Get UserProfile", async () => {
    let res = await request(app).get("/user/Tester").set("Cookie", cookie);
    expect(res.body.user).toBeDefined();
    user = res.body.user;

    res = await request(app).get("/user/NonExistentGuy").set("Cookie", cookie);
    expect(res.body.message).toEqual("User does not exist");
  });

  test("Update UserProfile", async () => {
    user.bio = "Test Success!";

    let res = await request(app)
      .patch("/user/Tester/update")
      .set("Cookie", cookie)
      .send(user);

    expect(res.body.success).toEqual(true);

    res = await request(app).get("/user/Tester").set("Cookie", cookie);
    expect(res.body.user.bio).toEqual("Test Success!");

    user.bio = "";
    res = await request(app)
      .patch("/user/Tester/update")
      .set("Cookie", cookie)
      .send(user);
    expect(res.body.success).toEqual(true);
    res = await request(app).get("/user/Tester").set("Cookie", cookie);
    expect(res.body.user.bio).toEqual("");
  });
});
