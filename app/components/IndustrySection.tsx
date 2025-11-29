import Link from 'next/link'
import Section, { SectionHeader } from './Section'

const industries = [
  {
    id: 'government',
    icon: '🏛️',
    name: '政务',
    description: '智慧政务大厅、政策解读、便民服务',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'finance',
    icon: '💰',
    name: '金融',
    description: '智能客服、理财顾问、风险提示',
    color: 'from-yellow-500 to-orange-400',
  },
  {
    id: 'tourism',
    icon: '🏞️',
    name: '文旅',
    description: '虚拟导游、文化讲解、景区服务',
    color: 'from-green-500 to-emerald-400',
  },
  {
    id: 'education',
    icon: '📚',
    name: '教育',
    description: 'AI 教师、在线课堂、个性化辅导',
    color: 'from-purple-500 to-violet-400',
  },
  {
    id: 'media',
    icon: '📺',
    name: '媒体',
    description: '虚拟主持人、新闻播报、内容生产',
    color: 'from-red-500 to-pink-400',
  },
  {
    id: 'enterprise',
    icon: '🏢',
    name: '企业服务',
    description: '品牌代言、培训讲师、内部助手',
    color: 'from-indigo-500 to-blue-400',
  },
]

export default function IndustrySection() {
  return (
    <Section id="industries" pattern="grid">
      <SectionHeader 
        title="覆盖多元行业场景" 
        subtitle="深耕行业需求，提供场景化解决方案"
        gradient
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
        {industries.map((industry, index) => (
          <Link
            key={industry.id}
            href={`/solutions#${industry.id}`}
            className="group relative p-6 rounded-2xl bg-dark-700/50 border border-white/5
                     hover:border-primary-500/30 transition-all duration-500
                     hover:-translate-y-2"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Glow effect on hover */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${industry.color} 
                          opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} />
            
            {/* Icon */}
            <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${industry.color}
                          flex items-center justify-center text-xl mb-4
                          group-hover:scale-110 transition-transform duration-300`}>
              {industry.icon}
            </div>

            {/* Content */}
            <h3 className="relative font-display font-semibold text-white mb-2
                         group-hover:text-primary-400 transition-colors duration-300">
              {industry.name}
            </h3>
            <p className="relative text-gray-500 text-xs leading-relaxed">
              {industry.description}
            </p>
          </Link>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <Link href="/solutions" className="btn-secondary inline-flex items-center gap-2">
          查看全部解决方案
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </Section>
  )
}

