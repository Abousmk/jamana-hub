"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_DURATION, EDITORIAL_EASE, fadeUp } from "@/lib/motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MediaContactForm from "@/components/sections/MediaContactForm";
import NomsSeries from "@/components/sections/NomsSeries";

const staticFade = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

export default function MediaView() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <Navbar />
      <main className="section-solid relative min-h-screen max-w-full overflow-x-clip">
        <motion.div
          variants={reducedMotion ? staticFade : fadeUp}
          initial="hidden"
          animate="show"
          transition={reducedMotion ? { duration: 0, delay: 0 } : { duration: EDITORIAL_DURATION, ease: EDITORIAL_EASE }}
          className="section-breath-content pt-24 pb-16 md:pt-28 md:pb-20"
        >
          <NomsSeries variant="page" />
          <div id="contact">
            <MediaContactForm />
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
