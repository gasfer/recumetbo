import React from "react";
import { motion } from "framer-motion";

// Iconos de lucide-react
import { Facebook, Instagram, Linkedin, Link as LinkIcon, Mail, Phone, MapPin } from "lucide-react";

// Iconos externos (TikTok)
import { FaTiktok } from "react-icons/fa";
import useTranslation from "../hooks/useTranslation";

const Footer = () => {
  const { t } = useTranslation();
  const quickLinks = [
    { name: t("footer", "inicio"), href: "#inicio" },
    { name: t("footer", "nosotros"), href: "#nosotros" },
    { name: t("footer", "serviciosLink"), href: "#servicios" },
    { name: t("footer", "productosLink"), href: "#productos" },
  ];

  const services = [
    { name: t("footer", "ferrous"), href: "#" },
    { name: t("footer", "nonFerrous"), href: "#" },
    { name: t("footer", "collection"), href: "#" },
    { name: t("footer", "consulting"), href: "#" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook", color: "hover:bg-[#1877F2]" },
    { icon: Instagram, href: "#", label: "Instagram", color: "hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]" },
    { icon: FaTiktok, href: "#", label: "TikTok", color: "hover:bg-[#010101]" },
    { icon: Linkedin, href: "#", label: "LinkedIn", color: "hover:bg-[#0A66C2]" },
    { icon: LinkIcon, href: "#", label: "TreeLink", color: "hover:bg-[#00B04E]" },
  ];

  const goToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#000000] text-white border-t border-[#1E5B3A]/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div
              className="flex items-center space-x-4 mb-4 cursor-pointer"
              onClick={goToTop}
            >
              {/* Logo */}
              <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center overflow-hidden">
                <img
                  src="recumet.png"
                  alt="RECUMET"
                  className="w-10 sm:w-12 h-10 sm:h-12 object-contain"
                />
              </div>

              {/* Texto slogan */}
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xl font-extrabold text-white">RECUMET</span>
                <span className="text-xs font-bold text-[#00B04E] uppercase tracking-wider">
                  {t("footer", "tagline")}
                </span>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t("footer", "description")}
            </p>

            {/* Redes sociales */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-10 h-10 bg-slate-900 border border-white/5 rounded-full flex items-center justify-center transition-colors duration-300 ${social.color}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-white">{t("footer", "quickLinks")}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    className="text-gray-400 hover:text-[#00B04E] text-sm transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-white">{t("footer", "services")}</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <motion.a
                    href={service.href}
                    className="text-gray-400 hover:text-[#00B04E] text-sm transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {service.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-white">{t("footer", "contactTitle")}</h3>
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#00B04E] mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  123 Industrial Ave <br />
                  Zona Industrial Norte <br />
                  Cochabamba, Bolivia
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#00B04E] flex-shrink-0" />
                <span className="text-gray-400 text-sm">+(591) 69422892</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#00B04E] flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@recumetbolivia.com</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-[#1E5B3A]/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            {t("footer", "copyright")}
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-500 hover:text-[#00B04E] text-sm transition-colors duration-300">
              {t("footer", "privacy")}
            </a>
            <a href="#" className="text-gray-500 hover:text-[#00B04E] text-sm transition-colors duration-300">
              {t("footer", "terms")}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
