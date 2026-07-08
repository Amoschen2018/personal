/**
 * Projects 组件
 * 项目展示区域，展示项目卡片列表
 * 每个卡片包含截图、标题、描述和技术栈标签
 */

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* 背景装饰 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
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
              项目展示
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-400 to-pink-400 mx-auto rounded-full" />
        </motion.div>

        {/* 项目卡片列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="group h-full bg-gradient-to-b from-white/[0.08] to-white/[0.02] rounded-2xl overflow-hidden border border-white/[0.06] hover:border-violet-400/30 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/10 hover:-translate-y-1">
                {/* 项目截图 */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* 悬停遮罩 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* 外部链接按钮 */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-violet-500/80"
                    aria-label={`访问 ${project.name}`}
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>

                {/* 项目信息 */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors duration-300">
                    {project.name}
                  </h3>

                  <p className="text-zinc-400 mb-5 leading-relaxed text-sm">
                    {project.description}
                  </p>

                  {/* 技术栈标签 */}
                  <div className="flex flex-wrap items-center gap-2">
                    {project.techStack.split('、').map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-violet-500/10 text-violet-300 rounded-lg text-xs font-medium border border-violet-500/20 hover:bg-violet-500/20 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
