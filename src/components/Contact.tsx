/**
 * Contact 组件
 * 联系方式区域，展示邮箱、GitHub和社交媒体链接
 */

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

// GitHub SVG 图标组件（lucide-react 不包含品牌图标）
function GitHubIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]"
    >
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              联系方式
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-400 to-pink-400 mx-auto rounded-full" />
        </motion.div>

        {/* 联系信息卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {/* 邮箱 */}
          <a
            href="mailto:274555921@qq.com"
            className="group flex items-center gap-4 p-6 bg-[#111111] rounded-2xl border border-white/5 hover:border-violet-400/30 transition-all duration-300"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20 transition-colors duration-300">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-sm text-zinc-500 mb-1">邮箱</p>
              <p className="text-white group-hover:text-violet-300 transition-colors duration-300">
                274555921@qq.com
              </p>
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Amoschen2018/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-6 bg-[#111111] rounded-2xl border border-white/5 hover:border-violet-400/30 transition-all duration-300"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20 transition-colors duration-300">
              <GitHubIcon size={24} />
            </div>
            <div>
              <p className="text-sm text-zinc-500 mb-1">GitHub</p>
              <p className="text-white group-hover:text-violet-300 transition-colors duration-300">
                Amoschen2018
              </p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
