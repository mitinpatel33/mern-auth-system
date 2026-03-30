import { motion } from "framer-motion";
import { useSignupMutation } from "../../services/authApi";
import { Link, useNavigate } from "react-router-dom";
import {
    Formik,
    Form,
    Field,
    ErrorMessage,
    type FormikHelpers,
} from "formik";
import { z } from "zod";

// ✅ Zod Schema
const signupSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

// ✅ Type from schema
type SignupFormValues = z.infer<typeof signupSchema>;

export default function Signup() {
    const [signup, { isLoading }] = useSignupMutation();
    const navigate = useNavigate();

    // ✅ Zod → Formik validator
    const validate = (values: SignupFormValues) => {
        const result = signupSchema.safeParse(values);

        if (result.success) return {};

        const errors: Record<string, string> = {};
        result.error.issues.forEach((err) => {
            const field = err.path[0];
            if (field) errors[field as string] = err.message;
        });

        return errors;
    };

    const handleSubmit = async (
        values: SignupFormValues,
        { setSubmitting, setStatus }: FormikHelpers<SignupFormValues>
    ) => {
        try {
            await signup(values).unwrap();
            setStatus({ success: "Account created successfully 🎉" });

            setTimeout(() => {
                navigate("/signin");
            }, 1000);
        } catch (err: any) {
            setStatus({
                error: err?.data?.message || "Signup failed ❌",
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="backdrop-blur-xl bg-white/20 p-10 rounded-2xl shadow-2xl w-96"
            >
                <h2 className="text-white text-3xl font-bold mb-6 text-center">
                    Create Account ✨
                </h2>

                <Formik<SignupFormValues>
                    initialValues={{ name: "", email: "", password: "" }}
                    validate={validate}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting, status }) => (
                        <Form className="flex flex-col">
                            {/* Name */}
                            <Field
                                name="name"
                                type="text"
                                placeholder="Name"
                                className="w-full mb-1 p-3 rounded-lg bg-white/30 text-white outline-none"
                            />
                            <ErrorMessage
                                name="name"
                                component="div"
                                className="text-red-300 text-sm mb-2"
                            />

                            {/* Email */}
                            <Field
                                name="email"
                                type="email"
                                placeholder="Email"
                                className="w-full mb-1 p-3 rounded-lg bg-white/30 text-white outline-none"
                            />
                            <ErrorMessage
                                name="email"
                                component="div"
                                className="text-red-300 text-sm mb-2"
                            />

                            {/* Password */}
                            <Field
                                name="password"
                                type="password"
                                placeholder="Password"
                                className="w-full mb-1 p-3 rounded-lg bg-white/30 text-white outline-none"
                            />
                            <ErrorMessage
                                name="password"
                                component="div"
                                className="text-red-300 text-sm mb-3"
                            />

                            {/* API Messages */}
                            {status?.error && (
                                <div className="text-red-300 text-sm text-center mb-2">
                                    {status.error}
                                </div>
                            )}
                            {status?.success && (
                                <div className="text-green-300 text-sm text-center mb-2">
                                    {status.success}
                                </div>
                            )}

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting || isLoading}
                                className="w-full bg-white text-purple-600 font-bold py-3 rounded-lg hover:scale-105 transition"
                            >
                                {isLoading ? "Creating..." : "Sign Up"}
                            </button>

                            {/* Redirect */}
                            <p className="text-white text-center mt-4">
                                Already have an account?{" "}
                                <Link to="/signin" className="underline">
                                    Sign In
                                </Link>
                            </p>
                        </Form>
                    )}
                </Formik>
            </motion.div>
        </div>
    );
}