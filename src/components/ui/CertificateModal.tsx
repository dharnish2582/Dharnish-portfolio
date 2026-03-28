"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "../../hooks/use-outside-click";

/* ================= TYPES ================= */
type CardType = {
  title: string;
  description: string;
  src: string;
  ctaText: string;
  ctaLink: string;
  content: any;
};

/* ================= COMPONENT ================= */
export function ExpandableCardDemo() {
  const [active, setActive] = useState<CardType | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  const id = useId();

  /* ===== ESC CLOSE ===== */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };

    document.addEventListener("keydown", onKeyDown);

    if (active) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      {/* BACKDROP */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
          />
        )}
      </AnimatePresence>

      {/* MODAL */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 flex items-center justify-center z-[100] px-4">
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="w-full max-w-xl bg-black border border-white/10 rounded-3xl overflow-hidden shadow-[0_10px_60px_rgba(0,0,0,0.8)]"
            >
              {/* IMAGE */}
              <motion.img
                layoutId={`image-${active.title}-${id}`}
                src={active.src}
                alt={active.title}
                className="w-full h-64 object-cover"
              />

              {/* CONTENT */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="text-xl font-bold text-white"
                    >
                      {active.title}
                    </motion.h3>
                    <motion.p
                      layoutId={`description-${active.description}-${id}`}
                      className="text-white/50 text-sm"
                    >
                      {active.description}
                    </motion.p>
                  </div>

                  <button
                    onClick={() => setActive(null)}
                    className="text-white/50 hover:text-white text-sm"
                  >
                    Close
                  </button>
                </div>

                <div className="text-white/70 text-sm leading-relaxed">
                  {typeof active.content === "function"
                    ? active.content()
                    : active.content}
                </div>

                <a
                  href={active.ctaLink}
                  target="_blank"
                  className="inline-block mt-2 px-5 py-2 rounded-full bg-red-600 hover:bg-red-500 text-white text-sm"
                >
                  {active.ctaText}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* LIST */}
      <ul className="w-full flex flex-col gap-4">
        {cards.map((card) => (
          <motion.div
            key={card.title}
            layoutId={`card-${card.title}-${id}`}
            onClick={() => setActive(card)}
            whileHover={{ scale: 1.02 }}
            className="cursor-pointer flex items-center justify-between gap-4 px-6 py-5 rounded-2xl 
            bg-black/70 border border-white/10 
            hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-300
            shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_4px_30px_rgba(255,0,0,0.15)]"
          >
            {/* LEFT */}
            <div className="flex items-center gap-4">
              <motion.img
                layoutId={`image-${card.title}-${id}`}
                src={card.src}
                alt={card.title}
                className="h-14 w-14 rounded-lg object-cover"
              />

              <div>
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className="text-white font-semibold"
                >
                  {card.title}
                </motion.h3>

                <motion.p
                  layoutId={`description-${card.description}-${id}`}
                  className="text-white/50 text-sm"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>

            {/* RIGHT BUTTON */}
            <motion.div
              layoutId={`button-${card.title}-${id}`}
              className="px-4 py-2 text-sm rounded-full border border-white/10 
              text-white/70 hover:text-white hover:border-red-500/50 transition"
            >
              View
            </motion.div>
          </motion.div>
        ))}
      </ul>
    </>
  );
}

/* ================= DATA ================= */
const cards: CardType[] = [
  {
    title: "Internship",
    description: "Hackwit",
    src: "/images/certificate.png",
    ctaText: "View Certificate",
    ctaLink: "#",
    content: () => (
      <p>
        I successfully completed an internship at Hackwit Technologies, where I worked on an Augmented and Virtual Reality project titled Open World Adventure Game. During this internship, I gained hands-on experience in building immersive applications and understanding real-world development workflows. This experience enhanced my problem-solving skills, strengthened my ability to work in a team environment, and gave me practical exposure to AR/VR technologies and interactive system design.
      </p>
    ),
  },
  {
    title: "NASSCOM",
    description: "Digital 101",
    src: "/images/certificate1.png",
    ctaText: "View Certificate",
    ctaLink: "#",
    content: () => (
      <p>
        I completed the Digital 101 certification under the NASSCOM FutureSkills Prime initiative, which provided a strong foundation in modern digital technologies and industry practices. Through this course, I developed a clear understanding of digital transformation, improved my analytical thinking, and gained awareness of real-world IT ecosystems. This certification helped me build essential digital literacy skills required in today’s technology-driven world.
      </p>
    ),
  },
  {
    title: "Cognitive Class",
    description: "Machine Learning with Python",
    src: "/images/certificate2.png",
    ctaText: "View Certificate",
    ctaLink: "#",
    content: () => (
      <p>
        I completed a certification in Machine Learning with Python offered by IBM through Cognitive Class. This course helped me understand key machine learning concepts such as regression, classification, and model evaluation. I gained hands-on experience working with Python libraries and real datasets, which improved my ability to build predictive models and apply AI techniques to solve real-world problems.
      </p>
    ),
  },
  {
    title: "Cognitive Class.ai",
    description: "Deep Learning with TensorFlow",
    src: "/images/certificate3.png",
    ctaText: "View Certificate",
    ctaLink: "#",
    content: () => (
      <p>
        I successfully completed a deep learning certification using TensorFlow, focusing on neural networks and advanced AI concepts. This course enabled me to build and train deep learning models, understand different neural network architectures, and optimize performance. It strengthened my knowledge in artificial intelligence and gave me practical experience in implementing deep learning solutions.

      </p>
    ),
  },
  {
    title: "Hackerrank",
    description: "Problem Solving (Intermediate)",
    src: "/images/certificate4.png",
    ctaText: "View Certificate",
    ctaLink: "#",
    content: () => (
      <p>
       I earned the HackerRank Problem Solving (Intermediate) certification by solving a variety of algorithmic and data structure challenges. This achievement reflects my strong logical thinking and coding skills. It helped me improve my efficiency in writing optimized solutions and strengthened my understanding of core computer science concepts, preparing me for real-world coding interviews and problem-solving scenarios.

      </p>
    ),
  },
];