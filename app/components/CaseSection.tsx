'use client'

import { useState } from 'react'
import Link from 'next/link'
import Section, { SectionHeader } from './Section'

const cases = [
  {
    id: 1,
    title: '某省政务服务中心',
    industry: '政务',
    description: '部署 AI 虚拟人政务助手，实现 7×24 小时智能引导和业务咨询，日均服务超 5000 人次。',
    results: ['服务效率提升 60%', '群众满意度 95%+', '人力成本降低 40%'],
    image: '/cases/gov.jpg',
  },
  {
    id: 2,
    title: '某头部券商',
    industry: '金融',
    description: '打造虚拟理财顾问，提供智能投顾、产品推荐、风险提示等服务。',
    results: ['客户咨询转化率提升 35%', '服务时长延长至 24 小时', 'NPS 提升 20 分'],
    image: '/cases/finance.jpg',
  },
  {
    id: 3,
    title: '某 5A 级景区',
    industry: '文旅',
    description: '虚拟导游讲解服务，支持多语种切换，提升游客体验。',
    results: ['讲解覆盖率 100%', '多语种支持 8 种', '游客体验评分 4.8'],
    image: '/cases/tourism.jpg',
  },
  {
    id: 4,
    title: '某省级卫视',
    industry: '媒体',
    description: 'AI 虚拟主播 24 小时新闻播报，大幅提升内容生产效率。',
    results: ['内容产出效率提升 300%', '制作成本降低 70%', '7×24 小时不间断'],
    image: '/cases/media.jpg',
  },
]

export default function CaseSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <Section id="cases" className="bg-dark-800/50">
      <SectionHeader 
        title="成功案例" 
        subtitle="携手行业标杆客户，共创数字化转型新范式"
      />

      {/* Case cards */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left: Case list */}
        <div className="space-y-4">
          {cases.map((caseItem, index) => (
            <button
              key={caseItem.id}
              onClick={() => setActiveIndex(index)}
              className={`w-full text-left p-5 rounded-xl transition-all duration-500 ${
                activeIndex === index
                  ? 'bg-gradient-to-r from-primary-500/20 to-transparent border-l-4 border-primary-500'
                  : 'bg-dark-700/30 hover:bg-dark-700/50 border-l-4 border-transparent'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className={`inline-block px-2 py-0.5 text-xs rounded mb-2 ${
                    activeIndex === index 
                      ? 'bg-primary-500/20 text-primary-400' 
                      : 'bg-white/5 text-gray-500'
                  }`}>
                    {caseItem.industry}
                  </span>
                  <h3 className={`font-display font-semibold transition-colors duration-300 ${
                    activeIndex === index ? 'text-white' : 'text-gray-400'
                  }`}>
                    {caseItem.title}
                  </h3>
                </div>
                <svg 
                  className={`w-5 h-5 transition-all duration-300 ${
                    activeIndex === index 
                      ? 'text-primary-400 rotate-0' 
                      : 'text-gray-600 -rotate-90'
                  }`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        {/* Right: Active case detail */}
        <div className="card p-8 lg:sticky lg:top-24">
          <span className="inline-block px-3 py-1 text-sm bg-primary-500/20 text-primary-400 rounded-full mb-4">
            {cases[activeIndex].industry}
          </span>
          
          <h3 className="text-2xl font-display font-bold text-white mb-4">
            {cases[activeIndex].title}
          </h3>
          
          <p className="text-gray-400 leading-relaxed mb-6">
            {cases[activeIndex].description}
          </p>

          {/* Results */}
          <div className="space-y-3 mb-8">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              项目成效
            </h4>
            {cases[activeIndex].results.map((result, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                  <svg className="w-3 h-3 text-accent-cyan" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">{result}</span>
              </div>
            ))}
          </div>

          <Link href="/cases" className="btn-primary inline-flex items-center gap-2">
            <span>查看更多案例</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </Section>
  )
}

