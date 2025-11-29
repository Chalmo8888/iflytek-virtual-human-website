'use client'

import Link from 'next/link'
import Section, { SectionHeader } from './components/Section'
import VideoHero from './components/VideoHero'
import VideoShowcase from './components/VideoShowcase'

// 四大能力数据
const capabilities = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: '虚拟人定制',
    description: '基于单张照片或3D建模，打造专属虚拟形象，支持2D/3D多种风格，满足个性化定制需求。',
    features: ['照片驱动', '3D建模', '形象克隆'],
    gradient: 'from-accent-cyan to-accent-blue',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: '虚拟主播生成',
    description: '讯飞智作平台，一键生成虚拟主播视频，支持多语言、多场景，大幅降低视频制作成本。',
    features: ['文字转视频', '多语种支持', '批量生成'],
    gradient: 'from-accent-blue to-accent-purple',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    title: '虚拟人交互系统',
    description: '具备自然语言理解、情感识别的智能交互系统，实现与用户的多轮对话和情感共鸣。',
    features: ['多轮对话', '情感识别', '知识问答'],
    gradient: 'from-accent-purple to-accent-cyan',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: 'AI能力底座',
    description: '依托讯飞星火认知大模型，提供语音合成、语音识别、NLP等底层AI能力支撑。',
    features: ['星火大模型', '语音合成', '语音识别'],
    gradient: 'from-accent-cyan via-accent-blue to-accent-purple',
  },
]

// 行业解决方案数据
const industries = [
  { name: '政务', icon: '🏛️', description: '智慧政务服务，24小时在线办事指南' },
  { name: '金融', icon: '🏦', description: '智能客服、理财顾问、风险提示' },
  { name: '文旅', icon: '🏯', description: '虚拟导游、文化讲解、沉浸体验' },
  { name: '教育', icon: '📚', description: '虚拟教师、AI助教、个性化学习' },
  { name: '媒体', icon: '📺', description: '虚拟主播、新闻播报、内容生产' },
  { name: '企业服务', icon: '🏢', description: '企业代言人、培训助手、客户服务' },
]

// 成功案例数据
const cases = [
  {
    title: '央视新闻AI主播',
    category: '媒体',
    description: '为央视打造的AI虚拟主播，7×24小时新闻播报，累计播出超10000条新闻。',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=400&fit=crop',
  },
  {
    title: '银行智能客服',
    category: '金融',
    description: '某国有大行虚拟客服，日均服务超50万人次，满意度达98%。',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
  },
  {
    title: '故宫虚拟讲解员',
    category: '文旅',
    description: '故宫博物院虚拟讲解员，带领游客沉浸式体验千年文化。',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&h=400&fit=crop',
  },
]

// 技术标准数据
const standards = [
  { number: '30+', label: '核心技术专利' },
  { number: '15', label: '国际评测冠军' },
  { number: '10亿+', label: '日均服务请求' },
  { number: '98%', label: '客户满意度' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Video Background */}
      <VideoHero />

      {/* 四大能力 Section */}
      <Section dark withGrid>
        <SectionHeader
          title="四大核心能力"
          subtitle="从虚拟形象创建到智能交互，提供完整的虚拟人解决方案"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {capabilities.map((cap, index) => (
            <div
              key={cap.title}
              className="group relative p-8 rounded-2xl bg-dark-700/50 border border-white/5 card-hover overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cap.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cap.gradient} p-3 text-dark-900 mb-6`}>
                {cap.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-3">{cap.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{cap.description}</p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {cap.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/10"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <svg className="w-5 h-5 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center text-accent-cyan hover:text-accent-blue transition-colors"
          >
            查看全部产品能力
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </Section>

      {/* 行业覆盖 Section */}
      <Section>
        <SectionHeader
          title="覆盖六大核心行业"
          subtitle="深耕行业场景，提供专业化的虚拟人解决方案"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((industry, index) => (
            <Link
              key={industry.name}
              href={`/solutions#${industry.name}`}
              className="group p-6 rounded-2xl bg-dark-800/50 border border-white/5 text-center card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {industry.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{industry.name}</h3>
              <p className="text-gray-500 text-sm hidden md:block">{industry.description}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* 成功案例 Section */}
      <Section dark>
        <SectionHeader
          title="成功案例"
          subtitle="携手行业领军企业，共创数字化新标杆"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cases.map((caseItem, index) => (
            <div
              key={caseItem.title}
              className="group rounded-2xl overflow-hidden bg-dark-700/50 border border-white/5 card-hover"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={caseItem.image}
                  alt={caseItem.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
                <span className="absolute bottom-4 left-4 px-3 py-1 text-xs rounded-full bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/30">
                  {caseItem.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{caseItem.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{caseItem.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/cases"
            className="inline-flex items-center px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            查看更多案例
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </Section>

      {/* 视频展示 Section */}
      <VideoShowcase />

      {/* 技术与标准 Section */}
      <Section withGrid>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
              <span className="gradient-text">技术领先</span>
              <span className="text-white">，行业标杆</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              科大讯飞深耕人工智能领域二十余年，在语音合成、语音识别、自然语言处理等核心技术上持续保持国际领先水平。
              讯飞虚拟人基于讯飞星火认知大模型，为企业提供业界一流的虚拟人解决方案。
            </p>
            <ul className="space-y-4 mb-8">
              {[
                '语音合成自然度MOS值达4.5+，接近真人',
                '语音识别准确率98%+，支持多方言',
                '大模型驱动，具备强大的理解与生成能力',
                '通过多项国际权威评测与国家级认证',
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 text-accent-cyan mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/tech"
              className="inline-flex items-center text-accent-cyan hover:text-accent-blue transition-colors"
            >
              了解更多技术详情
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {standards.map((stat, index) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-dark-800/50 border border-white/5 text-center card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl lg:text-5xl font-display font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section dark>
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/20 via-accent-blue/20 to-accent-purple/20" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          
          <div className="relative z-10 px-8 py-16 lg:py-24 text-center">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              开启您的虚拟人之旅
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              无论是品牌代言、智能客服还是内容创作，讯飞虚拟人都能为您提供专业的解决方案。
              立即联系我们，获取定制化方案。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-dark-900 font-semibold rounded-full hover:shadow-lg hover:shadow-accent-cyan/25 transform hover:scale-105 transition-all duration-300"
              >
                立即咨询
              </Link>
              <a
                href="tel:400-030-0030"
                className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300"
              >
                📞 400-030-0030
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
