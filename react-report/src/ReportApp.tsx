import { useEffect, useState } from 'react'
import 'aos/dist/aos.css'
import AOS from 'aos'
import './index.css'
import Popup from './components/Popup'
import ImageViewer from './components/ImageViewer'
import { useParticles } from './hooks/useParticles'
import { useTilt } from './hooks/useTilt'
import { MouseGlow } from './components/MouseGlow'

export default function ReportApp() {
  const { canvasRef, changeScene } = useParticles()
  const [modalContent, setModalContent] = useState<null | { key: string; scene: number; returnScene: number; title: string; icon: React.ReactNode; color: 'sky' | 'violet'; content?: string | string[] }>(null)
  const [imageViewer, setImageViewer] = useState<null | { src: string; alt: string }>(null)

  const tiltRef1 = useTilt()
  const tiltRef2 = useTilt()
  const tiltRef3 = useTilt()
  const tiltRef4 = useTilt()
  const tiltRef5 = useTilt()
  const tiltRefs = [tiltRef1, tiltRef2, tiltRef3]

  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  // Handle image clicks in popups
  useEffect(() => {
    const handleImageClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const imageContainer = target.closest('[data-image]') as HTMLElement
      if (imageContainer) {
        const src = imageContainer.getAttribute('data-image')
        const alt = imageContainer.getAttribute('data-alt')
        if (src && alt) {
          setImageViewer({ src, alt })
        }
      }
    }

    document.addEventListener('click', handleImageClick)
    return () => document.removeEventListener('click', handleImageClick)
  }, [])

  // Sync background particle scene with visible section like in the original HTML
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.full-page-section'))
    if (sections.length === 0) return
    const sceneMapping: Record<number, number> = {
      0: 0, // Intro
      1: 1, // Achievements summary
      2: 5, // Plan summary
      3: 6, // Summary
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (modalContent) return // keep detail scene while modal open
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target as HTMLElement)
            const next = sceneMapping[idx]
            if (typeof next === 'number') changeScene(next)
          }
        }
      },
      { threshold: 0.7 }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [modalContent, changeScene])

  return (
    <div className="antialiased">
      <MouseGlow />
      <canvas id="particle-canvas" ref={canvasRef} />

      <section className="full-page-section text-center">
        <div data-aos="fade-down">
          <h1 className="text-6xl md:text-8xl font-black text-white hero-title">潘喜乐</h1>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 section-title">转正述职报告</h2>
          <h3 className="text-xl md:text-2xl font-medium mt-4 text-gray-300">September 2025</h3>
        </div>
        <p className="mt-8 text-xl md:text-2xl max-w-4xl text-gray-300" data-aos="fade-up" data-aos-delay="200">
          在过去的半年里，我不仅快速适应了产品经理的工作要求，更将主要精力投入到AI技术的学习与实践中，积极探索如何利用AI深度赋能我的工作，为团队创造新的价值。
        </p>
        <div className="absolute bottom-10" data-aos="fade-up" data-aos-delay="400">
          <svg className="animate-bounce w-8 h-8 text-gray-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      <section className="full-page-section">
        <div className="achievement-view view-visible">
          <div className="container mx-auto max-w-7xl text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 section-title" data-aos="fade-up">工作回顾 & 核心成果</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  key: 'yun',
                  title: '主导“云招商”项目',
                  scene: 2,
                  content:
                    '<div class="space-y-6 text-gray-300 text-xl">\
                      <div class="mb-6 p-4 bg-gray-800/50 rounded-lg">\
                        <h4 class="text-white font-semibold mb-3 text-2xl">📊 数据成果</h4>\
                        <div class="grid grid-cols-2 gap-4">\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">10+</div>\
                            <div class="text-sm text-gray-400 mt-1">代码文件</div>\
                          </div>\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">4000+</div>\
                            <div class="text-sm text-gray-400 mt-1">代码行数</div>\
                          </div>\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">50+</div>\
                            <div class="text-sm text-gray-400 mt-1">设计页面</div>\
                          </div>\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">1000</div>\
                            <div class="text-sm text-gray-400 mt-1">吸引用户</div>\
                          </div>\
                        </div>\
                      </div>\
                      <p><strong class="text-white">背景(S):</strong> 公司需要一个线上化的招商工具来拓展客户渠道，触达更多潜在用户。</p>\
                      <p><strong class="text-white">任务(T):</strong> 负责"云招商"v1.0版本的上线、运营和迭代工作。</p>\
                      <p><strong class="text-white">行动(A):</strong> 使用Cursor、Gemini产出代码文件10多份，代码4000+行；使用Figma进行素材管理和原型设计，生成页面数50+（计算上中间文件）。</p>\
                      <div class="grid grid-cols-2 gap-4 my-4">\
                        <div class="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/统计.png" data-alt="代码统计">\
                          <div class="bg-gray-900/50 rounded overflow-hidden mb-3">\
                            <img src="/src/assets/统计.png" alt="代码统计" class="w-full rounded" />\
                          </div>\
                          <p class="text-center text-sm text-gray-400">代码统计</p>\
                        </div>\
                        <div class="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/figma.png" data-alt="Figma设计">\
                          <div class="bg-gray-900/50 rounded overflow-hidden mb-3">\
                            <img src="/src/assets/figma.png" alt="Figma设计" class="w-full rounded" />\
                          </div>\
                          <p class="text-center text-sm text-gray-400">Figma设计</p>\
                        </div>\
                      </div>\
                      <p><strong class="text-white">结果(R):</strong> 项目成功上线并平稳运营，累计吸引用户近1000人，成功拉群两个，并收获了7条有效招商线索，验证了线上招商模式的可行性。</p>\
                    </div>',
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                  ),
                },
                {
                  key: 'sdd',
                  title: '负责"算多多"项目',
                  scene: 3,
                  content:
                    '<div class="space-y-6 text-gray-300 text-xl">\
                      <div class="mb-6 p-4 bg-gray-800/50 rounded-lg">\
                        <h4 class="text-white font-semibold mb-3 text-2xl">📊 数据成果</h4>\
                        <div class="grid grid-cols-2 gap-4">\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">20</div>\
                            <div class="text-sm text-gray-400 mt-1">文件夹</div>\
                          </div>\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">48</div>\
                            <div class="text-sm text-gray-400 mt-1">文件</div>\
                          </div>\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">7000+</div>\
                            <div class="text-sm text-gray-400 mt-1">代码行数</div>\
                          </div>\
                          <div class="text-center p-3 bg-sky-900/30 rounded">\
                            <div class="text-3xl font-bold text-sky-400">5</div>\
                            <div class="text-sm text-gray-400 mt-1">GPT5-PRO使用次数</div>\
                          </div>\
                        </div>\
                      </div>\
                      <p><strong class="text-white">背景(S):</strong> 作为公司的一个新探索项目，"算多多"需要快速完成从0到1的产品流程梳理和初步设计，以验证市场可行性。</p>\
                      <p><strong class="text-white">任务(T):</strong> 负责梳理"算多多"的核心产品流程，并完成企业后台和官网的初版UI设计。</p>\
                      <p><strong class="text-white">行动(A):</strong> 我深入分析了业务需求，通过不断地取舍与完善，独立完成了整个产品的功能流程图。在此基础上，我运用设计工具，完成了企业后台与官网的高保真原型设计。</p>\
                      <div class="my-4 bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/算多多代码.png" data-alt="算多多代码统计">\
                        <div class="bg-gray-900/50 rounded overflow-hidden mb-3">\
                          <img src="/src/assets/算多多代码.png" alt="算多多代码统计" class="w-full rounded" />\
                        </div>\
                        <p class="text-center text-sm text-gray-400">算多多代码统计</p>\
                      </div>\
                      <p><strong class="text-white">结果(R):</strong> 成功在规定时间内输出了清晰的产品流程和一套完整的初版设计稿，为项目的下一步研发奠定了坚实的基础。</p>\
                    </div>',
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h3m-3-10h.01M9 17h.01M9 14h.01M12 7a1 1 0 110-2 1 1 0 010 2zM5 7a1 1 0 110-2 1 1 0 010 2zm0 10a1 1 0 110-2 1 1 0 010 2zm0-5a1 1 0 110-2 1 1 0 010 2zm14-5a1 1 0 110-2 1 1 0 010 2zm0 10a1 1 0 110-2 1 1 0 010 2zm0-5a1 1 0 110-2 1 1 0 010 2z" /></svg>
                  ),
                },
                {
                  key: 'ai',
                  title: '深化AI学习与培训',
                  scene: 4,
                  content:
                    '<div class="space-y-6 text-gray-300 text-xl">\
                      <div class="mb-6 p-4 bg-gray-800/50 rounded-lg">\
                        <h4 class="text-white font-semibold mb-3 text-2xl">🤖 AI技术栈掌握</h4>\
                        <div class="grid grid-cols-2 gap-6 mb-4">\
                          <div class="bg-gradient-to-br from-purple-900/40 to-blue-900/40 rounded-lg p-4">\
                            <div class="text-2xl font-bold text-purple-300 mb-2">顶级编程模型 (5)</div>\
                            <div class="flex flex-wrap gap-2">\
                              <span class="bg-purple-700/50 text-white px-3 py-1 rounded-full text-sm">Gemini</span>\
                              <span class="bg-purple-700/50 text-white px-3 py-1 rounded-full text-sm">Claude</span>\
                              <span class="bg-purple-700/50 text-white px-3 py-1 rounded-full text-sm">GPT-5</span>\
                              <span class="bg-purple-700/50 text-white px-3 py-1 rounded-full text-sm">Grok-4</span>\
                              <span class="bg-purple-700/50 text-white px-3 py-1 rounded-full text-sm">Cursor</span>\
                            </div>\
                          </div>\
                          <div class="bg-gradient-to-br from-pink-900/40 to-orange-900/40 rounded-lg p-4">\
                            <div class="text-2xl font-bold text-pink-300 mb-2">生图模型 (3)</div>\
                            <div class="flex flex-wrap gap-2">\
                              <span class="bg-pink-700/50 text-white px-3 py-1 rounded-full text-sm">Nano-Banana</span>\
                              <span class="bg-pink-700/50 text-white px-3 py-1 rounded-full text-sm">Flux</span>\
                              <span class="bg-pink-700/50 text-white px-3 py-1 rounded-full text-sm">即梦</span>\
                            </div>\
                          </div>\
                          <div class="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 rounded-lg p-4">\
                            <div class="text-2xl font-bold text-blue-300 mb-2">顶级视频模型 (3)</div>\
                            <div class="flex flex-wrap gap-2">\
                              <span class="bg-blue-700/50 text-white px-3 py-1 rounded-full text-sm">Sora</span>\
                              <span class="bg-blue-700/50 text-white px-3 py-1 rounded-full text-sm">即梦</span>\
                              <span class="bg-blue-700/50 text-white px-3 py-1 rounded-full text-sm">Minimax</span>\
                            </div>\
                          </div>\
                          <div class="bg-gradient-to-br from-green-900/40 to-teal-900/40 rounded-lg p-4">\
                            <div class="text-2xl font-bold text-green-300 mb-2">顶级研究模型 (2)</div>\
                            <div class="flex flex-wrap gap-2">\
                              <span class="bg-green-700/50 text-white px-3 py-1 rounded-full text-sm">GPT</span>\
                              <span class="bg-green-700/50 text-white px-3 py-1 rounded-full text-sm">Gemini</span>\
                            </div>\
                          </div>\
                        </div>\
                        <div class="bg-amber-900/30 border-l-4 border-amber-500 p-3 rounded">\
                          <p class="text-amber-200 font-semibold">✨ 目前已基本掌握 <span class="text-amber-400 font-bold">Claude Code CLI</span></p>\
                        </div>\
                      </div>\
                      <div class="grid grid-cols-2 gap-6 my-6">\
                        <div class="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/claude.png" data-alt="Claude">\
                          <div class="aspect-video bg-gray-900/50 rounded overflow-hidden mb-3">\
                            <img src="/src/assets/claude.png" alt="Claude" class="w-full h-full object-contain" />\
                          </div>\
                          <p class="text-center text-base font-medium text-gray-300">Claude</p>\
                        </div>\
                        <div class="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/gemini.png" data-alt="Gemini">\
                          <div class="aspect-video bg-gray-900/50 rounded overflow-hidden mb-3">\
                            <img src="/src/assets/gemini.png" alt="Gemini" class="w-full h-full object-contain" />\
                          </div>\
                          <p class="text-center text-base font-medium text-gray-300">Gemini</p>\
                        </div>\
                        <div class="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/gpt.png" data-alt="GPT">\
                          <div class="aspect-video bg-gray-900/50 rounded overflow-hidden mb-3">\
                            <img src="/src/assets/gpt.png" alt="GPT" class="w-full h-full object-contain" />\
                          </div>\
                          <p class="text-center text-base font-medium text-gray-300">GPT</p>\
                        </div>\
                        <div class="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/codex.png" data-alt="Codex">\
                          <div class="aspect-video bg-gray-900/50 rounded overflow-hidden mb-3">\
                            <img src="/src/assets/codex.png" alt="Codex" class="w-full h-full object-contain" />\
                          </div>\
                          <p class="text-center text-base font-medium text-gray-300">Codex</p>\
                        </div>\
                      </div>\
                      <p><strong class="text-white">背景(S):</strong> 过去，一个常规需求需要经历"原型图 → UI设计 → 前端开发"的漫长链路，通常需要3名同事协作10天才能完成，流程繁琐、效率低下。</p>\
                      <p><strong class="text-white">任务(T):</strong> 我的核心任务是学习并引入AI技术，彻底重塑并优化这一传统工作流，并将成功经验赋能团队。</p>\
                      <p><strong class="text-white">行动(A):</strong> 我系统学习了包括Gemini、Cursor、Midjourney在内的多种AI模型与工具。在"茶室小程序"等项目中，我成功实践了全新的工作模式：直接通过AI进行页面设计和前端代码生成，独立完成了核心页面的设计与开发。</p>\
                      <p><strong class="text-white">结果(R):</strong> 成功将原本3人10天的工作流，压缩至我1人2天即可完成，极大提升了项目敏捷性。同时，我将AI知识整理成体系，进行了1次线下培训和1次录播课分享，协助多位同事解决了工作难题，激发了团队对AI的广泛兴趣。</p>\
                    </div>',
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  ),
                },
              ].map((card, i) => (
                <div
                  ref={tiltRefs[i]}
                  key={card.key}
                  className="glass-card rounded-xl p-8 text-left cursor-pointer"
                  onClick={() => {
                    setModalContent({ key: card.key, scene: card.scene, returnScene: 1, title: card.title, icon: card.icon, color: 'sky', content: card.content })
                    changeScene(card.scene)
                  }}
                >
                  <div className="flex items-center mb-4">
                    {card.icon}
                    <h3 className="text-3xl font-bold text-sky-400">{card.title}</h3>
                  </div>
                  {card.key === 'sdd' ? (
                    <p className="text-xl text-amber-400 font-semibold">算多多视频脚本已完成，制作中</p>
                  ) : (
                    <p className="text-xl text-gray-300">点击查看详情</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 w-full max-w-6xl mx-auto" data-aos="fade-up" data-aos-delay="200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div ref={tiltRef4} className="glass-card rounded-xl p-8 text-left cursor-pointer" onClick={() => setModalContent({
                  key: 'completed', scene: 1, returnScene: 1, title: '其他业务支撑 (已完成)', icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  ), color: 'sky', content: ['将台乡视频剪辑', '茶室小程序', '浦发B2B项目', 'UI设计', 'HICOOL创业大赛BP', '金融数据AI产品', '发改委项目PPT修改', '加密货币数据AI产品cryptoX', 'MultiAlpha网站设计', '成龙币']
                })}>
                  <div className="flex items-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h5 className="text-2xl font-semibold text-sky-400">其他业务支撑 (已完成)（10）</h5>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {['将台乡视频剪辑', '茶室小程序', '浦发B2B项目', 'UI设计', 'HICOOL创业大赛BP', '金融数据AI产品', '发改委项目PPT修改', '加密货币数据AI产品cryptoX', 'MultiAlpha网站设计', '成龙币'].map((item) => (
                      <span
                        key={item}
                        className="bg-gray-700 text-gray-300 text-lg font-medium px-3 py-1.5 rounded-full hover:bg-gray-600 cursor-pointer transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (item === '将台乡视频剪辑') {
                            setModalContent({
                              key: 'jiangtaixiang',
                              scene: 1,
                              returnScene: 1,
                              title: '将台乡视频剪辑',
                              icon: (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                              ),
                              color: 'sky',
                              content: '<div class="space-y-6 text-gray-300 text-xl">\
                                <div class="mb-6 p-4 bg-gray-800/50 rounded-lg">\
                                  <h4 class="text-white font-semibold mb-3 text-2xl">📊 项目数据</h4>\
                                  <div class="grid grid-cols-2 gap-4">\
                                    <div class="text-center p-3 bg-sky-900/30 rounded">\
                                      <div class="text-3xl font-bold text-sky-400">4</div>\
                                      <div class="text-sm text-gray-400 mt-1">迭代版本</div>\
                                    </div>\
                                    <div class="text-center p-3 bg-sky-900/30 rounded">\
                                      <div class="text-3xl font-bold text-sky-400">300</div>\
                                      <div class="text-sm text-gray-400 mt-1">图片（算上废稿）</div>\
                                    </div>\
                                    <div class="text-center p-3 bg-sky-900/30 rounded">\
                                      <div class="text-3xl font-bold text-sky-400">150</div>\
                                      <div class="text-sm text-gray-400 mt-1">视频片段</div>\
                                    </div>\
                                    <div class="text-center p-3 bg-sky-900/30 rounded">\
                                      <div class="text-3xl font-bold text-sky-400">20次</div>\
                                      <div class="text-sm text-gray-400 mt-1">人工微调</div>\
                                    </div>\
                                  </div>\
                                </div>\
                                <div class="my-4 bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/剪映.png" data-alt="将台乡视频剪辑">\
                                  <div class="bg-gray-900/50 rounded overflow-hidden mb-3">\
                                    <img src="/src/assets/剪映.png" alt="将台乡视频剪辑" class="w-full rounded" />\
                                  </div>\
                                  <p class="text-center text-sm text-gray-400">将台乡视频剪辑</p>\
                                </div>\
                              </div>'
                            });
                          } else if (item === '茶室小程序') {
                            setModalContent({
                              key: 'chashi',
                              scene: 1,
                              returnScene: 1,
                              title: '茶室小程序',
                              icon: (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                              ),
                              color: 'sky',
                              content: '<div class="space-y-6 text-gray-300 text-xl">\
                                <div class="mb-6 p-4 bg-gray-800/50 rounded-lg">\
                                  <h4 class="text-white font-semibold mb-3 text-2xl">📊 项目数据</h4>\
                                  <div class="grid grid-cols-3 gap-4">\
                                    <div class="text-center p-3 bg-sky-900/30 rounded">\
                                      <div class="text-3xl font-bold text-sky-400">45</div>\
                                      <div class="text-sm text-gray-400 mt-1">文件夹</div>\
                                    </div>\
                                    <div class="text-center p-3 bg-sky-900/30 rounded">\
                                      <div class="text-3xl font-bold text-sky-400">294</div>\
                                      <div class="text-sm text-gray-400 mt-1">文件</div>\
                                    </div>\
                                    <div class="text-center p-3 bg-sky-900/30 rounded">\
                                      <div class="text-3xl font-bold text-sky-400">50000</div>\
                                      <div class="text-sm text-gray-400 mt-1">代码行数</div>\
                                    </div>\
                                  </div>\
                                </div>\
                                <div class="my-4 bg-gray-800/40 rounded-lg p-4 border border-gray-700/50 hover:border-sky-500/50 transition-all cursor-pointer" data-image="/src/assets/mini app.png" data-alt="茶室小程序">\
                                  <div class="bg-gray-900/50 rounded overflow-hidden mb-3">\
                                    <img src="/src/assets/mini app.png" alt="茶室小程序" class="w-full rounded" />\
                                  </div>\
                                  <p class="text-center text-sm text-gray-400">茶室小程序</p>\
                                </div>\
                              </div>'
                            });
                          }
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div ref={tiltRef5} className="glass-card rounded-xl p-8 text-left cursor-pointer" onClick={() => setModalContent({
                  key: 'inprogress', scene: 1, returnScene: 1, title: '其他业务支撑 (跟进中)', icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  ), color: 'violet', content: ['伙伴云财务应收应付', '星地通UI改版', '园区介绍完善', '星地官网改版', '数字员工']
                })}>
                  <div className="flex items-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h5 className="text-2xl font-semibold text-violet-400">其他业务支撑 (跟进中)（5）</h5>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {['伙伴云财务应收应付', '星地通UI改版', '园区介绍完善', '星地官网改版', '数字员工'].map((i) => (
                      <span key={i} className="bg-gray-700 text-gray-300 text-lg font-medium px-3 py-1.5 rounded-full">{i}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="full-page-section">
        <div className="plan-view view-visible">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 section-title" data-aos="fade-up">复盘反思 & 成长规划</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[
                {
                  key: 'plan1',
                  title: '不足与反思',
                  scene: 7,
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  ),
                  content:
                    '<div class="space-y-4">\
                      <p><strong class="text-white">UI设计瓶颈:</strong> 在对接设计师的过程中，我发现纯粹的外部沟通难以保证设计质量和效率，这促使我下决心深入学习AI设计与编程，力求自己掌握从创意到落地的能力，打通"最后一公里"。</p>\
                      <p><strong class="text-sky-300">改进计划:</strong> 我将继续提升自己的UI审美和工程能力，实现更高质量的"AI独立开发"，减少外部依赖。</p>\
                    </div>',
                },
                {
                  key: 'plan2',
                  title: '短期规划 (3个月)',
                  scene: 8,
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  ),
                  content:
                    '<div class="space-y-4">\
                      <p><strong class="text-white">深化AI编程能力:</strong> 掌握"一端多云"的程序开发流程，将AI应用从"辅助"变为"主导"，能够独立负责更复杂的项目模块。</p>\
                      <p><strong class="text-white">提升AIGC审美:</strong> 在AI视频制作和剪辑方面，将持续学习，提升自己的审美和创意能力，产出更具传播力的视觉内容。</p>\
                    </div>',
                },
                {
                  key: 'plan3',
                  title: '长期规划 (1年)',
                  scene: 9,
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                  ),
                  content:
                    '<div class="space-y-4">\
                      <p><strong class="text-white">成为团队的AI赋能者:</strong> 我希望能在团队中牵头，深入研究AI技术与我们核心业务的结合点，将已验证的AI工作流标准化，并赋能给更多同事，帮助整个团队实现效率革命。</p>\
                    </div>',
                },
                {
                  key: 'plan4',
                  title: '前沿追踪与未来探索',
                  scene: 10,
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.884 16.033A9 9 0 1021 12h-3.055m-12 0H3" /></svg>
                  ),
                  content:
                    '<div class="space-y-4">\
                      <p>AI技术日新月异，为了保持团队的技术领先性，我将持续追踪行业前沿动态，包括最新的多模态大模型、AI Agent技术以及创新的开源工具。我计划定期进行技术预研，并以内部报告或小型Demo的形式，向团队分享有潜力应用于我们业务场景的新技术，将外部的创新快速转化为公司的竞争优势。</p>\
                    </div>',
                },
              ].map((card, i) => (
                <div
                  ref={i < 2 ? (i === 0 ? tiltRef1 : tiltRef2) : (i === 2 ? tiltRef3 : tiltRef4)}
                  key={card.key}
                  className="glass-card rounded-xl p-8 text-left cursor-pointer"
                  onClick={() => {
                    setModalContent({ key: card.key, scene: card.scene, returnScene: 5, title: card.title, icon: card.icon, color: 'sky', content: card.content })
                    changeScene(card.scene)
                  }}
                >
                  <div className="flex items-center mb-4">
                    {card.icon}
                    <h3 className="text-3xl font-bold text-sky-400">{card.title}</h3>
                  </div>
                  <p className="text-xl text-gray-300">点击查看详情</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="full-page-section text-center">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-center items-center mb-12" data-aos="fade-up">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mr-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-14l-3 3m0 0l-3-3m3 3V4m0 12v3m0 0l3 3m-3-3l-3 3m12-3h-4m4 0v4m-4-2h4" /></svg>
            <h2 className="text-5xl md:text-6xl font-bold section-title">总结 & 致谢</h2>
          </div>
          <div className="space-y-8 text-left">
            {[
              '首先，我由衷地感谢公司和领导的信任与认可，特别是在AI浪潮席卷而来的当下，能给予我充分的空间和机会去学习和探索这项颠覆性的技术。',
              '这半年的经历，对我而言收获巨大。我不仅完成了从0到1的项目历练，更重要的是，我成功地将AI融入了日常工作流，将过去需要多人多天才能完成的任务，压缩到了个人在短时间内即可交付。这不仅是个人效率的飞跃，也为团队探索出了一条全新的、高效率的工作范式。',
              '在此，也要感谢所有同事在我探索过程中的支持与帮助。我渴望能继续作为团队的一员，将AI探索进行到底，为公司创造更大的价值！',
            ].map((txt, idx) => (
              <div key={idx} className="flex items-start space-x-4" data-aos="fade-up" data-aos-delay={(idx + 1) * 100}>
                <div className="flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <p className="text-xl md:text-2xl text-gray-300">{txt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {modalContent && (
        <Popup
          title={modalContent.title}
          icon={modalContent.icon}
          themeColor={modalContent.color}
          content={modalContent.content}
          onShow={() => changeScene(modalContent.scene)}
          onHide={() => changeScene(1)}
          onClose={() => {
            setModalContent(null)
            changeScene(1)
          }}
        />
      )}

      {imageViewer && (
        <ImageViewer
          src={imageViewer.src}
          alt={imageViewer.alt}
          onClose={() => setImageViewer(null)}
        />
      )}
    </div>
  )
}


