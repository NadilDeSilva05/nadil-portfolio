import { motion } from 'motion/react';
import { IconPlayerPlay } from '@tabler/icons-react';
import ScrollReveal from '../ui/ScrollReveal';
import GradientText from '../ui/GradientText';

const designPosts = [
  { color: 'from-pink-500 to-rose-500' },
  { color: 'from-blue-500 to-cyan-500' },
  { color: 'from-purple-500 to-violet-500' },
  { color: 'from-green-500 to-emerald-500' },
  { color: 'from-orange-500 to-yellow-500' },
  { color: 'from-indigo-500 to-purple-500' },
];

const videos = [
  { title: 'Next.js Tutorial Series', color: 'from-cyan-500 to-blue-500' },
  { title: 'Design Tips & Tricks', color: 'from-purple-500 to-pink-500' },
  { title: 'Code Review Sessions', color: 'from-green-500 to-teal-500' },
  { title: 'Behind the Scenes', color: 'from-orange-500 to-red-500' },
];

export default function ContentCreation() {
  return (
    <section id="content" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <div className="font-mono text-sm text-[#00F5FF] tracking-wider mb-4">003 — CONTENT</div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Beyond The Code
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Creating visual stories and educational content that inspire and engage
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-12">
          {/* Post Design */}
          <ScrollReveal delay={0.2}>
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                <GradientText>Post Design</GradientText>
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {designPosts.map((post, index) => (
                  <motion.div
                    key={index}
                    className={`aspect-square rounded-xl bg-gradient-to-br ${post.color} relative overflow-hidden group cursor-pointer`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)',
                    }}
                  >
                    {/* Mock Design Overlay */}
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    {/* Decorative Elements */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-16 h-16 border-2 border-white/30 rounded-lg"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      />
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="h-2 bg-white/30 rounded-full mb-2" />
                      <div className="h-2 bg-white/20 rounded-full w-2/3" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Video Editing */}
          <ScrollReveal delay={0.4}>
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                <GradientText>Video Editing</GradientText>
              </h3>
              
              <div className="space-y-4">
                {videos.map((video, index) => (
                  <motion.div
                    key={index}
                    className={`relative h-32 rounded-xl bg-gradient-to-br ${video.color} overflow-hidden group cursor-pointer`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: '0 0 30px rgba(0, 245, 255, 0.4)',
                    }}
                  >
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
                        whileHover={{ scale: 1.2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <IconPlayerPlay className="text-white" size={28} fill="white" />
                      </motion.div>
                    </div>

                    {/* Watch Badge - appears on hover */}
                    <motion.div
                      className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Watch
                    </motion.div>

                    {/* Title */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h4 className="font-bold text-white font-mono text-sm">{video.title}</h4>
                    </div>

                    {/* Timeline bars */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                      <motion.div
                        className="h-full bg-white"
                        initial={{ width: '0%' }}
                        whileInView={{ width: '60%' }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Quote */}
        <ScrollReveal delay={0.6}>
          <p className="text-center text-lg md:text-xl font-mono text-white/60 italic">
            "Every pixel and every frame — crafted with intention."
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
