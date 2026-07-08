/**
 * About 组件
 * 关于我区域，展示详细介绍和技能列表
 */

import { motion } from 'framer-motion';
import { skills } from '../data/skills';

export default function About() {
  return (
    <section
      id="about"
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
              关于我
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-400 to-pink-400 mx-auto rounded-full" />
        </motion.div>

        {/* 详细介绍 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <div className="bg-[#111111] rounded-2xl p-8 border border-white/5">
            <p className="text-zinc-300 leading-relaxed text-lg">
              从事多媒体展览展示多年，担任过项目经理、商务经理；转型AI行业，担任过数据标注工程师、Agent搭建等。
            </p>
          </div>
        </motion.div>

        {/* 技能列表 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            技能列表
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-4 py-2 bg-[#161616] border border-white/10 rounded-full text-sm text-zinc-300 hover:border-violet-400/50 hover:text-violet-300 transition-colors duration-200"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
