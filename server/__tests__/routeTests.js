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
let testerCookie = "";
let groupMember1Cookie = "";
beforeAll(async () => {
  // Same as server.js just without the middleware that logs requests to server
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
  const loginRes = await request(app).post("/").send({
    email: "Test123@gmail.com",
    password: "55555",
  });
  testerCookie = loginRes.headers["set-cookie"];
  const groupMemberLoginRes = await request(app).post("/").send({
    email: "GroupMember1@gmail.com",
    password: "55555",
  });
  groupMember1Cookie = groupMemberLoginRes.headers["set-cookie"];
});

afterAll(async () => {
  await request(app).post("/logout").set("Cookie", testerCookie);
  await request(app).post("/logout").set("Cookie", groupMember1Cookie);
  server.close();
  mongoose.connection.close();
});

describe("Authentication Routes", function () {
  beforeAll(async () => {
    const query = { username: "SampleGuy" };
    await UserCredential.findOneAndDelete(query);
    await UserProfile.findOneAndDelete(query);
  });
  let cookie = "";

  test("Signup", async () => {
    let res = await request(app).post("/signup").send({
      username: "SampleGuy",
      telegramHandle: "Example123",
      yearOfStudy: "2",
      course: "SampleCourse",
      email: "Sample@gmail.com",
      password: "55555",
    });
    expect(res.body).toEqual({ success: true });
    expect(res.status).toEqual(200);

    res = await request(app).post("/signup").send({
      username: "SampleGuy",
      telegramHandle: "Example123",
      yearOfStudy: "2",
      course: "SampleCourse",
      email: "Sample@gmail.com",
      password: "55555",
    });
    expect(res.body).toEqual({ message: "Username Taken" });
    expect(res.status).toEqual(400);

    res = await request(app).post("/signup").send({
      username: "AnotherUsername",
      telegramHandle: "Example123",
      yearOfStudy: "2",
      course: "SampleCourse",
      email: "Sample@gmail.com",
      password: "55555",
    });
    expect(res.body).toEqual({ message: "Email already exists" });
    expect(res.status).toEqual(400);
  });

  test("Login", async () => {
    let res = await request(app).post("/").send({
      email: "Sample@gmail.com",
      password: "Wrongpassword",
    });
    expect(res.body).toEqual({ message: "Invalid Email or Password" });
    expect(res.status).toEqual(401);

    res = await request(app).post("/").send({
      email: "Sample@gmail.com",
      password: "55555",
    });
    expect(res.body.username).toEqual("SampleGuy");
    expect(res.status).toEqual(200);

    // Check if cookies are set
    expect(res.headers["set-cookie"]).toBeDefined();
    cookie = res.headers["set-cookie"];
  });

  test("Logout", async () => {
    let res = await request(app).post("/logout").set("Cookie", cookie);
    expect(res.body).toEqual({ success: true });
    expect(res.status).toEqual(200);

    // Check if cookies are deleted
    expect(res.headers["set-cookie"][0]).toEqual(
      "sid=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    );
  });
});

describe("ProtectRoutes", function () {
  test("Get UserProfile", async () => {
    let res = await request(app).get("/user/Tester");
    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Update UserProfile", async () => {
    let res = await request(app).patch("/user/Tester/update");
    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Show My Groups", async () => {
    let res = await request(app).get("/showMyGroups");

    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Show Groups by Subject", async () => {
    let res = await request(app).get("/showGroupsBySubject/NonExistentSubject");

    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Show Groups by Name", async () => {
    let res = await request(app).get("/showGroup/TestGroup2");

    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Create Group", async () => {
    const testGroup = {
      groupName: "TestGroup",
      subject: "CS0000",
      year: "2024-2025",
      semester: "2",
      tut: "Monday 0800 - Tutorial 1",
    };

    let res = await request(app).post("/createGroup").send(testGroup);

    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Join Group", async () => {
    let res = await request(app)
      .patch("/joinGroup")
      .send({ groupName: "TestGroup" });

    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Leave Group", async () => {
    const res = await request(app)
      .patch("/leaveGroup")
      .send({ groupName: "TestGroup" });

    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });

  test("Delete Group", async () => {
    let res = await request(app).delete("/deleteGroup/TestGroup");

    expect(res.body).toEqual({ failedAuthentication: true });
    expect(res.status).toEqual(401);
  });
});

describe("UserProfile Routes", function () {
  let user = "";

  test("Get UserProfile", async () => {
    let res = await request(app)
      .get("/user/Tester")
      .set("Cookie", testerCookie);
    expect(res.body.user).toBeDefined();
    expect(res.status).toEqual(200);
    user = res.body.user;

    res = await request(app)
      .get("/user/NonExistentGuy")
      .set("Cookie", testerCookie);
    expect(res.body).toEqual({ message: "User does not exist" });
    expect(res.status).toEqual(404);
  });

  test("Update UserProfile", async () => {
    user.bio = "Test Success!";

    let res = await request(app)
      .patch("/user/Tester/update")
      .set("Cookie", testerCookie)
      .send(user);

    expect(res.body.success).toEqual(true);
    expect(res.status).toEqual(200);

    res = await request(app).get("/user/Tester").set("Cookie", testerCookie);
    expect(res.body).toEqual({
      user: {
        __v: 0,
        _id: "668bdddd6de837c6a83726ee",
        bio: "Test Success!",
        course: "SampleCourse",
        email: "Test123@gmail.com",
        telegramHandle: "TestMan",
        username: "Tester",
        yearOfStudy: 3,
      },
      viewer: "Tester",
    });
    expect(res.status).toEqual(200);

    user.bio = "";
    res = await request(app)
      .patch("/user/Tester/update")
      .set("Cookie", testerCookie)
      .send(user);
    expect(res.body).toEqual({ success: true });
    expect(res.status).toEqual(200);
    res = await request(app).get("/user/Tester").set("Cookie", testerCookie);
    expect(res.body).toEqual({
      user: {
        __v: 0,
        _id: "668bdddd6de837c6a83726ee",
        bio: "",
        course: "SampleCourse",
        email: "Test123@gmail.com",
        telegramHandle: "TestMan",
        username: "Tester",
        yearOfStudy: 3,
      },
      viewer: "Tester",
    });
    expect(res.status).toEqual(200);
  });
});

describe("Dashboard Routes", function () {
  test("Show My Groups", async () => {
    let res = await request(app)
      .get("/showMyGroups")
      .set("Cookie", testerCookie);

    expect(res.body).toEqual([
      {
        __v: 0,
        _id: "668be06a9f78d1ee2b0a2dfc",
        groupName: "TestGroup2",
        members: ["Tester"],
        sem: "2",
        subject: "CS0000",
        tutDayTime: "Tuesday 0800 - Tutorial 1",
        year: "2024-2025",
      },
    ]);
    expect(res.status).toEqual(200);
  });

  test("Show Groups by Subject", async () => {
    let res = await request(app)
      .get("/showGroupsBySubject/NonExistentSubject")
      .set("Cookie", testerCookie);

    expect(res.body).toEqual({
      message: "There are no current groups for NONEXISTENTSUBJECT",
    });
    expect(res.status).toEqual(200);

    res = await request(app)
      .get("/showGroupsBySubject/CS0000")
      .set("Cookie", testerCookie);

    expect(res.body).toEqual([
      {
        __v: 0,
        _id: "668be06a9f78d1ee2b0a2dfc",
        groupName: "TestGroup2",
        members: ["Tester"],
        sem: "2",
        subject: "CS0000",
        tutDayTime: "Tuesday 0800 - Tutorial 1",
        year: "2024-2025",
      },
    ]);
    expect(res.status).toEqual(200);
  });

  test("Show Groups by Name", async () => {
    let res = await request(app)
      .get("/showGroup/TestGroup2")
      .set("Cookie", testerCookie);

    expect(res.body).toEqual([
      {
        __v: 0,
        _id: "668be06a9f78d1ee2b0a2dfc",
        groupName: "TestGroup2",
        members: ["Tester"],
        sem: "2",
        subject: "CS0000",
        tutDayTime: "Tuesday 0800 - Tutorial 1",
        year: "2024-2025",
      },
    ]);
    expect(res.status).toEqual(200);
  });

  test("Create Group", async () => {
    const testGroup = {
      groupName: "TestGroup",
      subject: "CS0000",
      year: "2024-2025",
      semester: "2",
      tut: "Monday 0800 - Tutorial 1",
    };

    let res = await request(app)
      .post("/createGroup")
      .set("Cookie", testerCookie)
      .send(testGroup);

    expect(res.body).toEqual({
      success: true,
      message: "Successfully created group",
    });
    expect(res.status).toEqual(200);
  });

  test("Join Group", async () => {
    let res = await request(app)
      .patch("/joinGroup")
      .set("Cookie", groupMember1Cookie)
      .send({ groupName: "TestGroup" });

    expect(res.body).toEqual({ success: true });
    expect(res.status).toEqual(200);
  });

  test("Leave Group", async () => {
    const res = await request(app)
      .patch("/leaveGroup")
      .set("Cookie", groupMember1Cookie)
      .send({ groupName: "TestGroup" });

    expect(res.body.success).toEqual(true);
    expect(res.status).toEqual(200);
  });

  test("Delete Group", async () => {
    let res = await request(app)
      .delete("/deleteGroup/TestGroup")
      .set("Cookie", testerCookie);

    expect(res.body.success).toEqual(true);
    expect(res.status).toEqual(200);
  });
});
