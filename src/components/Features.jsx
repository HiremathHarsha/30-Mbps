import React from "react";
import { motion } from "framer-motion";
import {
  PackageMinus,
  RefreshCw,
  Cloud,
  Send,
  Users,
  Code,
} from "lucide-react";

const tools = [
  {
    id: 1,
    title: "File Compression",
    desc: "Shrink videos, images, docs — up to 95% smaller with minimum quality loss.",
    icon: PackageMinus,
  },
  {
    id: 2,
    title: "Cloud Conversion",
    desc: "Convert MP4, MOV, MKV, PDF, JPG, DOC and more instantly in the cloud.",
    icon: RefreshCw,
  },
  {
    id: 3,
    title: "Cloud Storage",
    desc: "Store compressed files, create folders, share links and manage clients.",
    icon: Cloud,
  },
  {
    id: 4,
    title: "Secure Transfer",
    desc: "Send large files up to 20GB with end-to-end encryption.",
    icon: Send,
  },
  {
    id: 5,
    title: "Business Workspace",
    desc: "Create team folders, invite members, track uploads, and manage permissions.",
    icon: Users,
  },
  {
    id: 6,
    title: "Automation API",
    desc: "Integrate compression & cloud processing directly into your apps or CRM.",
    icon: Code,
  },
];

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 35, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 10 },
  },
};

const Features = () => {
  return (
    <div className="w-full min-h-screen py-20 bg-white">
      <div className="max-w-6xl mx-auto text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold mb-4"
        >
          All the Cloud Tools Your Business Needs
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-600 mb-16 text-lg"
        >
          30MBPS gives you a clean set of fast, smart, cloud-based tools.
        </motion.p>

        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <motion.div
                key={tool.id}
                variants={cardVariant}
                whileHover={{
                  y: -8,
                  scale: 1.04,
                  rotateX: 6,
                  rotateY: 6,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                  borderColor: "rgba(59,130,246,0.7)",
                }}
                transition={{ type: "spring", stiffness: 100 }}
                className="border border-gray-200 rounded-2xl p-10 bg-white shadow-sm cursor-pointer backdrop-blur-sm hover:border-blue-400 hover:bg-white/90"
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  whileHover={{
                    scale: 1.15,
                    rotate: 3,
                  }}
                  className="flex justify-center mb-6"
                >
                  <Icon
                    size={60}
                    strokeWidth={1.8}
                    className="text-blue-600 drop-shadow-sm"
                  />
                </motion.div>

                <h2 className="text-xl font-semibold mb-3">{tool.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {tool.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Features;
