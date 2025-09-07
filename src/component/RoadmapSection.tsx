"use client";

import { motion } from "framer-motion";

const roadmapItems = [
  {

    title: "We Help",
    description: "We Help Millons Of Medcial Staff Help You To Get Better",
  },
  {

    title: "Your Health, Our Supplies",
    description: "From hospitals to homes, we deliver the equipment you need to care.",
  },
  {

    title: "Equip to Heal",
    description: "Providing trusted medical products that support recovery and care.",
  },
  {

    title: "Care Starts Here",
    description: "Shop quality medical supplies designed for professionals and everyday patients.",
  },
];

export default function RoadmapSection() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Roadmap</h2>

        {/* Timeline Line */}
        <div className="relative flex items-center justify-between">
          {/* Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-700 -z-10" />

          {roadmapItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative w-64 p-6 bg-gray-800 rounded-xl shadow-lg flex flex-col items-center text-center"
            >
              

             
              <h4 className="text-md text-purple-300 font-medium">{item.title}</h4>
              <p className="text-gray-400 mt-2 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}