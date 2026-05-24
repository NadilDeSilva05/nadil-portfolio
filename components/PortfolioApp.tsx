"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import Credentials from "@/components/sections/Credentials";
import ContentCreation from "@/components/sections/ContentCreation";
import Contact from "@/components/sections/Contact";

export default function PortfolioApp() {
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("");
  const fullText = "NDS_";

  useEffect(() => {
    let currentIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setLoadingText(fullText.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => setLoading(false), 500);
      }
    }, 200);

    return () => clearInterval(typeInterval);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-[9999] bg-[#050508] flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center">
              <motion.h1
                className="text-5xl md:text-7xl font-bold font-mono"
                style={{ fontFamily: "var(--font-dm-mono), monospace" }}
              >
                {loadingText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-[#00F5FF]"
                >
                  |
                </motion.span>
              </motion.h1>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-[#050508] text-white overflow-x-hidden">
          <CustomCursor />
          <Navbar />
          <Hero />
          <About />
          <TechStack />
          <Credentials />
          <Projects />
          <ContentCreation />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}
