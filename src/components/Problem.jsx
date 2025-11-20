"use client";
import { motion } from "framer-motion";
import { Zap, Users, Globe, Shield } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Zap,
      title: "Zero Learning Curve",
      description: "Just upload → compress → download. No complicated tools.",
      color: "#C4D9FF",
    },
    {
      icon: Shield,
      title: "High Quality Results ",
      description:
        "Your videos and images stay sharp, clean, and smooth — even after 90% compression.",
      color: "#C5BAFF",
    },
    {
      icon: Globe,
      title: "Blazing Cloud Performance",
      description:
        "No slow devices. No processing delays. Everything runs on powerful cloud servers. ",
      color: "#E8F9FF",
    },
    {
      icon: Users,
      title: "Unlimited Projects ",
      description:
        "Organize files into folders, create workspaces, and share everything easily.",
      color: "#C4D9FF",
    },
  ];

  return (
    <section
      className="relative py-24 px-4 overflow-hidden"
      style={{ backgroundColor: "#FBFBFB" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, #E8F9FF 0%, #FBFBFB 50%, #C5BAFF 100%)",
          opacity: 0.3,
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: "#E8F9FF" }}
        />
        <div
          className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: "#C5BAFF" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
            style={{ backgroundColor: "#C4D9FF" }}
          >
            <Zap className="w-8 h-8 text-gray-700" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Why people love us
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            No lag. No quality drop. Just pure productivity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: feature.color }}
              >
                <feature.icon
                  className="w-7 h-7 text-gray-700"
                  strokeWidth={2}
                />
              </div>
              <h3 className="text-xl mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
