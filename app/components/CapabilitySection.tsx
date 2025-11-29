import Link from 'next/link'
import Section, { SectionHeader } from './Section'

const capabilities = [
  {
    id: 'customization',
    icon: '🎭',
    title: '虚拟人定制',
    description: '支持 2D/3D 多风格数字人形象定制，可根据品牌调性打造专属虚拟代言人、虚拟员工。',
    features: ['2D/3D 形象定制', '品牌专属形象', '多场景适配', '表情动作库'],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'platform',
    icon: '🎬',
    title: '虚拟主播生成平台',
    description: '讯飞智作平台，支持一键生成虚拟主播视频，文字转视频、AI 配音、多语种支持。',
    features: ['文字转视频', 'AI 智能配音', '多语种支持', '批量生成'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 'interaction',
    icon: '💬',
    title: '虚拟人交互系统',
    description: '实时语音交互、多轮对话、情感识别，打造有温度的智能交互体验。',
    features: ['实时语音交互', '多轮对话', '情感识别', '知识图谱'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 'ai-base',
    icon: '🧠',
    title: 'AI 能力底座',
    description: '语音识别、语音合成、NLP、计算机视觉等核心 AI 能力，持续迭代升级。',
    features: ['语音识别 ASR', '语音合成 TTS', '自然语言处理', '计算机视觉'],
    gradient: 'from-green-500 to-teal-500',
  },
]

export default function CapabilitySection() {
  return (
    <Section id="capabilities" pattern="dots" className="bg-dark-800/30">
      <SectionHeader 
        title="核心产品能力" 
        subtitle="全栈 AI 技术驱动，提供端到端虚拟人解决方案"
      />

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {capabilities.map((cap, index) => (
          <Link
            key={cap.id}
            href={`/products#${cap.id}`}
            className="card group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Icon */}
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cap.gradient} 
                          flex items-center justify-center text-2xl mb-5
                          group-hover:scale-110 transition-transform duration-500`}>
              {cap.icon}
            </div>

            {/* Content */}
            <h3 className="text-xl font-display font-semibold text-white mb-3 
                         group-hover:text-primary-400 transition-colors duration-300">
              {cap.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              {cap.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2">
              {cap.features.map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1 text-xs text-gray-400 bg-white/5 rounded-full
                           border border-white/5 group-hover:border-primary-500/30 
                           transition-colors duration-300"
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* Arrow */}
            <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 
                          flex items-center justify-center opacity-0 group-hover:opacity-100
                          translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}

