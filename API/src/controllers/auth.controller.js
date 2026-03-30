import User from "../models/User";
import { errorResponse, successResponse } from "../utils/apiResponse";
import { generateAccessToken, generateRefreshToken } from "../utils/generateToken";

//SignIn
export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return errorResponse(res, "All Fields are required", "VALIDATION_ERROR", 400);
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return errorResponse(res, "Email already exists", "EMAIL_EXISTS", 409);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        return successResponse(res, "User created successfully", {
            id: user._id,
            email: user.email
        }, 201);

    } catch (error) {
        return errorResponse(res, err.message);
    }
}

//SignUp
export const signin = async (res, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return errorResponse(res, "User not found", "USER_NOT_FOUND", 404);
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return errorResponse(res, "Invalid credentials", "INVALID_PASSWORD", 400);
        }

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        user.refreshToken = refreshToken;
        await user.save();

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict"
        });

        return successResponse(res, "Login Successfull", {
            accessToken,
            user: {
                id: user.id,
                email: user.email
            }
        });
    } catch (error) {
        return errorResponse(res, err.message);
    }
};

// Refresh Token
export const refreshToken = async (res, res) => {
    try {
        const token = req.cookies.refreshToken;

        if (!token) {
            return errorResponse(res, "No refresh token", "NO_TOKEN", 401);
        }

        const newAccessToken = generateAccessToken(user);

        return successResponse(res, "Token refreshed", {
            accessToken: newAccessToken
        });

    } catch (error) {
        return errorResponse(res, "Invalid token", "INVALID_TOKEN", 403);
    }
};