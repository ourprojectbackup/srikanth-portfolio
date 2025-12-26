import React from "react";
import { motion } from "framer-motion";
import project01 from "../assets/project01.jpg";
import project02 from "../assets/project02.jpg";
import project03 from "../assets/project03.png";
import project04 from "../assets/project04.jpg";
import project05 from "../assets/project05.jpg";
import project06 from "../assets/project06.jpg";

const Projects = () => {
  return (
    <div id="project">
      <div className="border-b border-neutral-50 pb-4  mx-auto w-300 "></div>

      <section className="py-20 ">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -100 }}
            transition={{ duration: 1 }}
            className="text-4xl font-extrabold text-white mb-16 text-center justify-center"
          >
            Projects
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              project01,
              project02,
              project03,
              project04,
              project05,
              project06,
            ].map((img, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden bg-[#0f172a]"
              >
                <img
                  src={img}
                  alt="img"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
