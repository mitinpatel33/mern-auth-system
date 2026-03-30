import { motion } from "framer-motion";
import { useSigninMutation } from "../../services/authApi";
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from "formik";
import { z } from "zod";

// ✅ Schema
const signinSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Min 6 characters"),
});

type SigninFormValues = z.infer<typeof signinSchema>;

const SignIn: React.FC = () => {
  const [signin, { isLoading }] = useSigninMutation();

  const validate = (values: SigninFormValues) => {
    const result = signinSchema.safeParse(values);
    if (result.success) return {};

    const errors: Record<string, string> = {};
    result.error.issues.forEach((err) => {
      const field = err.path[0];
      if (field) errors[field as string] = err.message;
    });

    return errors;
  };

  const handleSubmit = async (
    values: SigninFormValues,``
    { setSubmitting, setStatus }: FormikHelpers<SigninFormValues>
  ) => {
    try {
      const res = await signin(values).unwrap();
      localStorage.setItem("accessToken", res.accessToken);
      localStorage.setItem("user", JSON.stringify(res.user));
      setStatus({ success: "Login successful 🎉" });
    } catch (error: any) {
      setStatus({ error: error?.data?.message || "Login failed ❌" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hiddenn">

      {/* 🌈 FULL SCREEN BACKGROUND */}
      <div className="fixed inset-0 w-full h-full bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 animate-gradient -z-10" />

      {/* 💡 Glow Effects */}
      <div className="absolute w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-30 top-10 left-10 animate-pulse" />
      <div className="absolute w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-30 bottom-10 right-10 animate-pulse" />

      {/* 💎 Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-[380px] p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Welcome Back 👋
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validate={validate}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, status }) => (
            <Form className="flex flex-col gap-5">

              {/* Email */}
              <div className="relative">
                <Field
                  name="email"
                  type="email"
                  placeholder=" "
                  className="peer w-full p-3 rounded-lg bg-white/20 text-white outline-none focus:ring-2 focus:ring-white/40"
                />
                <label className="absolute left-3 top-3 text-gray-300 text-sm transition-all 
                  peer-placeholder-shown:top-3 
                  peer-placeholder-shown:text-base 
                  peer-focus:-top-2 
                  peer-focus:text-sm 
                  peer-focus:text-white">
                  Email
                </label>
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-300 text-sm mt-1"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Field
                  name="password"
                  type="password"
                  placeholder=" "
                  className="peer w-full p-3 rounded-lg bg-white/20 text-white outline-none focus:ring-2 focus:ring-white/40"
                />
                <label className="absolute left-3 top-3 text-gray-300 text-sm transition-all 
                  peer-placeholder-shown:top-3 
                  peer-placeholder-shown:text-base 
                  peer-focus:-top-2 
                  peer-focus:text-sm 
                  peer-focus:text-white">
                  Password
                </label>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-300 text-sm mt-1"
                />
              </div>

              {/* API Messages */}
              {status?.error && (
                <div className="text-red-300 text-center text-sm">
                  {status.error}
                </div>
              )}
              {status?.success && (
                <div className="text-green-300 text-center text-sm">
                  {status.success}
                </div>
              )}

              {/* Button */}
              <button
                type="submit"
                disabled={isSubmitting || isLoading}
                className="mt-2 bg-white text-indigo-600 font-semibold py-3 rounded-lg hover:scale-105 transition-all duration-300 shadow-lg"
              >
                {isLoading ? "Logging in..." : "Sign In"}
              </button>

              {/* Signup */}
              <p className="text-center text-gray-200 text-sm mt-2">
                Don’t have an account?{" "}
                <a
                  href="/signup"
                  className="text-white font-semibold hover:underline"
                >
                  Sign Up
                </a>
              </p>

            </Form>
          )}
        </Formik>
      </motion.div>
    </div>
  );
};

export default SignIn;