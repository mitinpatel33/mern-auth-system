// utils/generateToken.js
const jwt = require("jsonwebtoken");

export const generateAccessToken = (user) => {
    return jwt.sign({ id: User._id }, process.env.JWT_SECRET, {
        expiresIn: "2d"
    })
}

export const generateRefreshToken = (user) => {
    return jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, {
        expiresIn: "7d"
    })
}