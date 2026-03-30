import { motion } from "framer-motion";

const menu = [
    { name: "Dashboard" },
    { name: "Users" },
    { name: "Settings" }
];

export default function Sidebar() {
    return (
        <div className="w-64 h-screen bg-black/40 backdrop-blur-xl p-5 text-white">
            <h1 className="text-xl font-bold mb-6">Admin Panel</h1>

            {menu.map((item, i) => (
                <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="p-3 rounded-lg cursor-pointer hover:bg-white/10"
                >
                    {item.name}
                </motion.div>
            ))}
        </div>
    );
}