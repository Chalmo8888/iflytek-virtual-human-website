import Link from 'next/link'
import Section, { SectionHeader } from './Section'

const techHighlights = [
  {
    icon: '🏆',
    title: '国际评测领先',
    description: '在 Blizzard Challenge、COCO 等国际评测中多次夺冠',
  },
  {
    icon: '📜',
    title: '标准参与制定',
    description: '参与 IEEE、ITU 等多项国际标准制定',
  },
  {
    icon: '🔬',
    title: '核心技术自研',
    description: '语音合成、语音识别、NLP 等核心技术完全自主可控',
  },
  {
    icon: '🌐',
    title: '多语种支持',
    description: '支持中英日韩等 60+ 语种的语音合成与识别',
  },
]

const certifications = [
  'ISO 27001 信息安全管理体系认证',
  '等保三级认证',
  'SOC 2 Type II 认证',
  '工信部 AI 产品检测认证',
]

export default function TechSection() {
  return (
    <Section id="tech" pattern="dots">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left content */}
        <div>
          <span className="inline-block px-4 py-1.5 text-sm bg-primary-500/20 text-primary-400 rounded-full mb-6">
            技术实力
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            <span className="gradient-text">AI 技术</span>
            <br />
            持续领先
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            科大讯飞深耕智能语音与人工智能领域 20 余年，拥有完整的技术创新体系，
            在语音合成、语音识别、自然语言处理、计算机视觉等核心技术领域持续保持国际领先。
          </p>

          {/* Tech highlights grid */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {techHighlights.map((item) => (
              <div 
                key={item.title}
                className="p-4 rounded-xl bg-dark-700/50 border border-white/5 
                         hover:border-primary-500/30 transition-all duration-300"
              >
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <h3 className="font-display font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <Link href="/tech" className="btn-primary inline-flex items-center gap-2">
            <span>了解更多技术能力</span>
          </Link>
        </div>

        {/* Right content - Certifications */}
        <div className="relative">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-purple/10 rounded-3xl blur-3xl" />
          
          <div className="relative glass rounded-3xl p-8 lg:p-10">
            <h3 className="text-xl font-display font-semibold text-white mb-6">
              资质与认证
            </h3>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 
                           hover:bg-white/10 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-cyan to-primary-500 
                                flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-gray-300">{cert}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-3 gap-4">
              {[
                { value: '3000+', label: '专利' },
                { value: '20+', label: '年技术积累' },
                { value: '60+', label: '语种支持' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-display font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

