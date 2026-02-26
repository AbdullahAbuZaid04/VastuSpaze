import { motion } from "framer-motion";
import { useState } from "react";
import logo from "./assets/logo.webp";
import about from "./assets/about.webp";
import {
  LINKS,
  HERO_CONTENT,
  SERVICES_CONTENT,
  PORTFOLIO_PROJECTS,
  REVIEWS,
  CONTACT_INFO,
} from "./constants";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [show, setShow] = useState(false);

  // class موحد للأقسام لضمان نفس التباعد
  const sectionClasses =
    "px-6 md:px-20 pt-6 md:pt-20 mt-6 md:mt-20 border-t border-gray-100 max-w-7xl mx-auto w-full";

  return (
    <div className="bg-white">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="sticky top-0 flex justify-between items-center px-6 md:px-20 py-4 border-b border-gray-100 bg-white/80 backdrop-blur-md z-50"
      >
        <img
          src={logo}
          alt="logo in project"
          className="w-32 md:w-40 h-auto object-contain"
        />

        <ul className="hidden md:flex gap-10">
          {LINKS.map((link, index) => (
            <li
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative pb-1 cursor-pointer font-medium transition-colors ${activeIndex === index ? "text-black" : "text-gray-500 hover:text-black"}`}
            >
              <a href={link.link}>{link.name}</a>
              {activeIndex === index && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black" />
              )}
            </li>
          ))}
        </ul>

        <button
          aria-label="open and close menu at mobile"
          className="md:hidden p-2"
          onClick={() => setShow(!show)}
        >
          {show ? <X /> : <Menu />}
        </button>

        {show && (
          <ul className="absolute top-full left-0 w-full bg-white flex flex-col items-center gap-6 py-10 shadow-xl md:hidden border-t">
            {LINKS.map((link, index) => (
              <li
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setShow(false);
                }}
              >
                <a
                  href={link.link}
                  className={`text-xl ${activeIndex === index ? "font-black" : ""}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center px-6 md:px-20 gap-10 mt-16 max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-5xl md:text-8xl lg:text-9xl uppercase font-bold text-center tracking-tighter leading-none"
        >
          {HERO_CONTENT.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 1.5 }}
          className="text-gray-500 text-center max-w-2xl text-lg"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1.9 }}
          className="w-full mt-4"
        >
          <img
            src={HERO_CONTENT.image}
            alt="Interior renovation"
            className="w-full h-[400px] md:h-[700px] object-cover rounded-xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Services Section */}
      <section className={sectionClasses} id="services">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-center mb-20 uppercase"
        >
          Services
        </motion.h2>
        <div className="space-y-24">
          {SERVICES_CONTENT.map((service, index) => (
            <Services key={index} {...service} index={index} />
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className={sectionClasses} id="portfolio">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-center mb-16 uppercase"
        >
          Portfolio
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_PROJECTS.map((portfolio, index) => (
            <motion.div
              key={portfolio.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Portfolio {...portfolio} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className={sectionClasses} id="about">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-16 uppercase tracking-tight"
        >
          About Us
        </motion.h2>

        <div className="flex flex-col items-center gap-12">
          {/* حاوية الصورة: متجاوبة بالكامل */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full mt-8 px-2 md:px-0" // أضفت padding بسيط للموبايل ليعطي مساحة تنفس
          >
            <img
              src={about}
              alt="Interior renovation"
              className="w-full h-[300px] md:h-[700px] object-cover rounded-xl shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="max-w-4xl space-y-6"
          >
            <p className="text-base md:text-lg text-gray-500 leading-relaxed text-center md:text-justify">
              At VastuSpaze, we believe in transforming houses into dream homes.
              With a passion for design and a commitment to quality, our team of
              skilled professionals has been dedicated to delivering exceptional
              renovation services for over a decade. We specialize in creating
              beautiful, functional spaces that reflect our clients' unique
              tastes and lifestyles. Our mission is to enhance the beauty and
              functionality of your home, making it a place where you can truly
              thrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className={sectionClasses} id="reviews">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-center mb-6 uppercase"
        >
          Reviews
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-gray-500 text-center max-w-2xl mx-auto mb-16 px-4"
        >
          {REVIEWS.text}
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.reviews.map((review, index) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Reviews key={index} {...review} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className={sectionClasses} id="contact">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-center mb-6 uppercase"
        >
          Contact Us
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-gray-500 text-center max-w-2xl mx-auto mb-16 px-4"
        >
          {CONTACT_INFO.text}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Contact
            icon={<Phone />}
            label={CONTACT_INFO.phone.label}
            value={CONTACT_INFO.phone.value}
            delay={1}
          />
          <Contact
            icon={<Mail />}
            label={CONTACT_INFO.email.label}
            value={CONTACT_INFO.email.value}
            delay={1.5}
          />
          <Contact
            icon={<MapPin />}
            label={CONTACT_INFO.address.label}
            value={CONTACT_INFO.address.value}
            delay={2}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className={sectionClasses}>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-10">
          <div className="flex gap-6">
            <motion.a
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 2.5 }}
              href="#"
              className="hover:text-blue-600 transition-colors"
            >
              <Facebook />
            </motion.a>
            <motion.a
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 2.5 }}
              href="#"
              className="hover:text-sky-400 transition-colors"
            >
              <Twitter />
            </motion.a>
            <motion.a
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 2.5 }}
              href="#"
              className="hover:text-pink-600 transition-colors"
            >
              <Instagram />
            </motion.a>
          </div>
          <motion.p
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 2.5 }}
            className="text-gray-400 text-sm text-center"
          >
            &copy; {new Date().getFullYear()} VastuSpaze. All rights reserved.
          </motion.p>
        </div>
      </footer>
    </div>
  );
}

export default App;
