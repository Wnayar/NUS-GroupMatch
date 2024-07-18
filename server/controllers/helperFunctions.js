export const sessionizeUser = (user) => {
  return { userId: user.id, username: user.username };
};

export function protectRoutes(req, res, next) {
  try {
    if (
      req.path === "/" ||
      req.path === "/signup" ||
      req.path === "/checkUsername" ||
      req.path === "/checkEmail"
    ) {
      next();
    } else if (!req.session.user) {
      console.log("blocked");
      res.status(401).send({ failedAuthentication: true });
    } else {
      next();
    }
  } catch (err) {
    console.log(err);
    res.send({ authenticationError: err });
  }
}

export function adminProtectedRoutes(req, res, next) {
  try {
    if (req.path === "/admin") {
      if (req.session.user.username === process.env.ADMIN_USER) {
        res
          .status(200)
          .send({ admin: true, username: req.session.user.username });
      } else {
        res
          .status(200)
          .send({ admin: false, username: req.session.user.username });
      }
    } else if (
      req.path === "/reports" ||
      req.path === "/banUser" ||
      req.path === "/deleteReport/:reportId" ||
      req.path === "/deleteUser/:userName"
    ) {
      // check is user is admin
      if (req.session.user.username !== process.env.ADMIN_USER) {
        console.log("blocked");
        res.status(401).send({ failedAuthentication: true });
      } else {
        next();
      }
    } else {
      next();
    }
  } catch (err) {
    console.log(err);
    res.send({ authenticationError: err });
  }
}
