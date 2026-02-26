import { motion } from "framer-motion";

export default function Contact({ icon, label, value, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
      className="flex items-start gap-4 p-4 rounded-xl"
    >
      {/* تمييز حاوية الأيقونة */}
      <div className="text-gray-800 bg-gray-100 p-3 rounded-lg">{icon}</div>

      <div>
        <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-lg font-semibold text-gray-800 break-words">
          {value}
        </p>
      </div>
    </motion.div>
  );
}
