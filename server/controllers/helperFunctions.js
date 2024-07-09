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
