import { motion } from "framer-motion";

export default function Services({ image, alt, title, description, index }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex flex-col-reverse ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-10 mb-20`}
    >
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="w-full md:w-1/2"
      >
        <img
          src={image}
          alt={alt}
          className="w-full h-[400px] md:h-[600px] object-cover rounded-2xl shadow-xl"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="w-full md:w-1/2"
      >
        <h3 className="text-2xl md:text-4xl font-bold mb-4">{title}</h3>
        <p className="text-lg text-gray-500 leading-relaxed">{description}</p>
      </motion.div>
    </div>
  );
}
