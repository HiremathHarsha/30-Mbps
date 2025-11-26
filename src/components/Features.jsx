// import React from "react";
// import { motion } from "framer-motion";
// import {
//   PackageMinus,
//   RefreshCw,
//   Cloud,
//   Send,
//   Users,
//   Code,
// } from "lucide-react";

// const tools = [
//   {
//     id: 1,
//     title: "File Compression",
//     desc: "Shrink videos, images, docs up to 95%.",
//     icon: PackageMinus,
//     bg: "bg-[#e8f1ff]", // light blue
//   },
//   {
//     id: 2,
//     title: "Cloud Conversion",
//     desc: "Convert MP4, PDF, JPG instantly.",
//     icon: RefreshCw,
//     bg: "bg-[#f7eefe]", // light lavender
//   },
//   {
//     id: 3,
//     title: "Cloud Storage",
//     desc: "Store compressed files & manage clients.",
//     icon: Cloud,
//     bg: "bg-[#eafef3]", // mint
//   },
//   {
//     id: 4,
//     title: "Secure Transfer",
//     desc: "Send files up to 20GB securely.",
//     icon: Send,
//     bg: "bg-[#fff0e2]", // peach
//   },
//   {
//     id: 5,
//     title: "Business Workspace",
//     desc: "Team folders, permissions, tracking.",
//     icon: Users,
//     bg: "bg-[#fdeef3]", // light pink
//   },
//   {
//     id: 6,
//     title: "Automation API",
//     desc: "Integrate cloud tools into your app.",
//     icon: Code,
//     bg: "bg-[#eafef4]", // mint 2
//   },
// ];

// const cardVariant = {
//   hidden: { opacity: 0, y: 20 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { type: "spring", stiffness: 90 },
//   },
// };

// const Features = () => {
//   return (
//     <div className="w-full py-20 bg-white">
//       <div className="max-w-6xl mx-auto text-center px-4">

//         <motion.h1
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-3xl font-bold text-gray-800"
//         >
//           Smart Cloud Tools for Your Workflow
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-gray-500 mt-2 mb-14"
//         >
//           A modern suite of fast & reliable cloud utilities.
//         </motion.p>

//         {/* 4 cards top */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {tools.slice(0, 4).map((tool) => {
//             const Icon = tool.icon;

//             return (
//               <motion.div
//                 key={tool.id}
//                 variants={cardVariant}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//                 whileHover={{ y: -5 }}
//                 className={`${tool.bg} rounded-2xl p-8 shadow-sm border border-gray-200 cursor-pointer`}
//               >
//                 <div className="flex justify-center mb-5">
//                   <Icon size={40} strokeWidth={1.6} className="text-gray-800" />
//                 </div>

//                 <h2 className="text-lg font-semibold text-gray-800">
//                   {tool.title}
//                 </h2>
//                 <p className="text-gray-600 text-sm mt-2">{tool.desc}</p>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* bottom 2 cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 mt-10 w-full lg:w-3/4 mx-auto">
//           {tools.slice(4).map((tool) => {
//             const Icon = tool.icon;

//             return (
//               <motion.div
//                 key={tool.id}
//                 variants={cardVariant}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//                 whileHover={{ y: -5 }}
//                 className={`${tool.bg} rounded-2xl p-8 shadow-sm border border-gray-200 cursor-pointer`}
//               >
//                 <div className="flex justify-center mb-5">
//                   <Icon size={40} strokeWidth={1.6} className="text-gray-800" />
//                 </div>

//                 <h2 className="text-lg font-semibold text-gray-800">
//                   {tool.title}
//                 </h2>
//                 <p className="text-gray-600 text-sm mt-2">{tool.desc}</p>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Features;
import React from "react";
import {
  PackageMinus,
  RefreshCw,
  Cloud,
  Send,
  Users,
  Code,
} from "lucide-react";

const tools = [
  { id: 1, title: "File Compression", icon: PackageMinus, color: "#6A5BFF" },
  { id: 2, title: "Cloud Conversion", icon: RefreshCw, color: "#8F5AFF" },
  { id: 3, title: "Cloud Storage", icon: Cloud, color: "#00C2A8" },
  { id: 4, title: "Secure Transfer", icon: Send, color: "#0094FF" },
  { id: 5, title: "Business Workspace", icon: Users, color: "#FF6EB2" },
  { id: 6, title: "Automation API", icon: Code, color: "#00C2A8" },
];

const Features = () => {
  return (
    <div className="w-full py-24 bg-white">
      <div className="max-w-6xl mx-auto text-center px-6">

        <h1 className="text-4xl font-bold mb-3">
          Smart Cloud Tools for Your Workflow
        </h1>

        <p className="text-gray-500 mb-16 text-lg">
          A modern suite of fast & reliable cloud utilities.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </div>
  );
};

const ToolCard = ({ tool }) => {
  const Icon = tool.icon;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] p-6 flex flex-col items-center hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all cursor-pointer">
      
      {/* Very small clean icon like Clideo */}
      <Icon size={34} strokeWidth={1.5} style={{ color: tool.color }} />

      <p className="mt-4 text-gray-800 font-medium text-sm">
        {tool.title}
      </p>
    </div>
  );
};

export default Features;


