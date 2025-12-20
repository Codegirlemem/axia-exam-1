const jwt = require("jsonwebtoken");

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    console.log(token);

    if (!token) {
      const authError = new Error("Unauthenticated user. Login to continue");
      authError.status = 401;
      return next(authError);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userInfo = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      const authError = new Error("Session expired");
      authError.status = 401;
      return next(authError);
    } else if (error.name === "JsonWebTokenError") {
      const authError = new Error("Invalid token");
      authError.status = 401;
      return next(authError);
    } else {
      const authError = new Error("Something went wrong");
      authError.status = 500;
      return next(authError);
    }
  }
};

module.exports = isAuthenticated;
