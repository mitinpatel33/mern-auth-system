// AuthLayout.jsx
import { motion } from "framer-motion";

export default function AuthLayout({ children }: any) {
  return (
    <div className="h-screen flex bg-gradient-to-r from-purple-500 to-indigo-500">
      
      <motion.div
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        className="w-1/2 flex items-center justify-center text-white text-3xl"
      >
        Welcome Back 👋
      </motion.div>

      <motion.div
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        className="w-1/2 bg-white flex items-center justify-center"
      >
        {children}
      </motion.div>

    </div>
  );
}