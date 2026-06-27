import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Globe } from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Aquí iría la lógica de envío del formulario
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: t("contact", "phone"),
      info: '+591 69422892',
      subInfo: t("contact", "hours")
    },
    {
      icon: Mail,
      title: t("contact", "emailLabel"),
      info: 'info@recumetbolivia.com',
      subInfo: t("contact", "response")
    },
    {
      icon: MapPin,
      title: t("contact", "address"),
      info: 'Av. Industrial, Cochabamba',
      subInfo: 'Zona Industrial Norte'
    }
  ];

  return (
    <section id="contacto" className="relative bg-[#000000] py-20 border-t border-[#1E5B3A]/20">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-black text-white mb-4">
            {t("contact", "title")}
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            {t("contact", "subtitle")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#121212] border border-[#1E5B3A]/20 rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">
                {t("contact", "formTitle")}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    {t("contact", "name")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/40 border border-[#1E5B3A]/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B04E] focus:border-transparent transition-all duration-300"
                    placeholder={t("contact", "namePlaceholder")}
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    {t("contact", "email")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/40 border border-[#1E5B3A]/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B04E] focus:border-transparent transition-all duration-300"
                    placeholder={t("contact", "emailPlaceholder")}
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    {t("contact", "message")}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-black/40 border border-[#1E5B3A]/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B04E] focus:border-transparent transition-all duration-300 resize-none"
                    placeholder={t("contact", "messagePlaceholder")}
                  />
                </div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-[#00B04E] hover:bg-[#1E5B3A] text-white font-extrabold py-4 rounded-lg text-lg transition-colors duration-300 flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,176,78,0.4)]"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                  <span>{t("contact", "send")}</span>
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-[#121212] rounded-2xl border border-[#1E5B3A]/20 p-6 shadow-2xl hover:border-[#00B04E]/30 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#00B04E] to-[#1E5B3A] rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[#00B04E] font-bold mb-1">
                        {item.info}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {item.subInfo}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Map */}
              <motion.div
                className="bg-[#121212] rounded-2xl overflow-hidden border border-[#1E5B3A]/20 shadow-2xl"
                whileHover={{ scale: 1.02 }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15226.786520336186!2d-66.1568!3d-17.3895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIzJzIyLjIiUyA2NsKwMDknMjQuNSJX!5e0!3m2!1ses!2sbo!4v1680000000000!5m2!1ses!2sbo"
                  width="100%"
                  height="250"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación RECUMET"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;