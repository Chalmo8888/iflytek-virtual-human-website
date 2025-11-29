import Link from 'next/link'
import Section, { SectionHeader } from '../components/Section'

export const metadata = {
  title: '行业解决方案 - 科大讯飞虚拟人',
  description: '科大讯飞虚拟人为政务、金融、文旅、教育、媒体、企业服务等行业提供专业的虚拟人解决方案。',
}

const solutions = [
  {
    id: 'government',
    name: '政务',
    icon: '🏛️',
    title: '智慧政务虚拟人',
    subtitle: '24小时在线，让政务服务更便民',
    description: '打造智能政务服务窗口，提供7×24小时在线咨询服务，覆盖社保、医保、公积金、户籍等常见业务办理指引，显著提升政务服务效率和群众满意度。',
    scenarios: [
      '政务服务大厅虚拟导办员',
      '线上办事平台智能客服',
      '政策解读与办事指南',
      '便民服务查询助手',
    ],
    benefits: [
      { label: '服务时间', value: '7×24小时' },
      { label: '业务覆盖', value: '200+项' },
      { label: '满意度提升', value: '35%' },
    ],
    image: 'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?w=800&h=500&fit=crop',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'finance',
    name: '金融',
    icon: '🏦',
    title: '金融服务虚拟人',
    subtitle: '专业可信赖的数字金融顾问',
    description: '为银行、证券、保险等金融机构提供智能客服、理财顾问、风险提示等服务，在保障合规性的同时提升客户服务体验。',
    scenarios: [
      '银行智能客服',
      '理财产品讲解顾问',
      '保险服务助手',
      '风险提示播报员',
    ],
    benefits: [
      { label: '日均服务', value: '50万+人' },
      { label: '转化提升', value: '28%' },
      { label: '人力节省', value: '60%' },
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'tourism',
    name: '文旅',
    icon: '🏯',
    title: '文旅体验虚拟人',
    subtitle: '沉浸式文化传承新方式',
    description: '打造虚拟导游、文化讲解员、历史人物等数字形象，为景区、博物馆、文化遗产提供沉浸式的文化体验服务。',
    scenarios: [
      '景区虚拟导游',
      '博物馆数字讲解员',
      '历史人物复原',
      '非遗文化传承人',
    ],
    benefits: [
      { label: '讲解覆盖', value: '100%' },
      { label: '游客体验', value: '提升45%' },
      { label: '运营成本', value: '降低50%' },
    ],
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=500&fit=crop',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    id: 'education',
    name: '教育',
    icon: '📚',
    title: '智慧教育虚拟人',
    subtitle: 'AI赋能，因材施教',
    description: '提供虚拟教师、AI助教、智能辅导等教育场景应用，实现个性化学习辅导，让优质教育资源触手可及。',
    scenarios: [
      '虚拟教师授课',
      'AI学习助教',
      '口语陪练伙伴',
      '知识问答助手',
    ],
    benefits: [
      { label: '学习效率', value: '提升40%' },
      { label: '覆盖科目', value: '50+门' },
      { label: '师资扩展', value: '无限' },
    ],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=500&fit=crop',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    id: 'media',
    name: '媒体',
    icon: '📺',
    title: '媒体内容虚拟人',
    subtitle: '7×24小时内容生产力',
    description: '为电视台、新媒体、MCN机构提供虚拟主播、新闻播报、视频内容批量生成等服务，大幅提升内容生产效率。',
    scenarios: [
      'AI新闻主播',
      '短视频虚拟主播',
      '直播带货数字人',
      '内容批量生成',
    ],
    benefits: [
      { label: '内容产能', value: '10倍提升' },
      { label: '制作成本', value: '降低80%' },
      { label: '播出时长', value: '7×24h' },
    ],
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=500&fit=crop',
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    id: 'enterprise',
    name: '企业服务',
    icon: '🏢',
    title: '企业服务虚拟人',
    subtitle: '数字员工，无限可能',
    description: '为企业打造品牌代言人、培训讲师、客服专员等数字员工，提升企业形象的同时优化人力成本结构。',
    scenarios: [
      '品牌虚拟代言人',
      '企业培训讲师',
      '客户服务专员',
      '展会数字接待',
    ],
    benefits: [
      { label: '品牌认知', value: '提升60%' },
      { label: '培训效率', value: '提升50%' },
      { label: '服务成本', value: '降低45%' },
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop',
    gradient: 'from-indigo-500 to-blue-500',
  },
]

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-accent-purple/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
            <span className="gradient-text">行业解决方案</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            深耕六大核心行业，提供专业化的虚拟人解决方案，
            助力各行业数字化转型升级。
          </p>
        </div>
      </section>

      {/* Industry Quick Nav */}
      <Section>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {solutions.map((solution) => (
            <a
              key={solution.id}
              href={`#${solution.id}`}
              className="px-6 py-3 rounded-full bg-dark-800/50 border border-white/10 text-gray-300 hover:text-white hover:border-accent-cyan/50 transition-all"
            >
              <span className="mr-2">{solution.icon}</span>
              {solution.name}
            </a>
          ))}
        </div>
      </Section>

      {/* Solutions Detail */}
      {solutions.map((solution, index) => (
        <Section key={solution.id} id={solution.id} dark={index % 2 === 0}>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-4">{solution.icon}</span>
                <span className={`px-3 py-1 rounded-full text-sm bg-gradient-to-r ${solution.gradient} text-white`}>
                  {solution.name}行业
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-2">
                {solution.title}
              </h2>
              <p className="text-accent-cyan text-lg mb-4">{solution.subtitle}</p>
              <p className="text-gray-400 leading-relaxed mb-8">
                {solution.description}
              </p>

              {/* Scenarios */}
              <div className="mb-8">
                <h4 className="text-white font-semibold mb-4">应用场景</h4>
                <div className="grid grid-cols-2 gap-3">
                  {solution.scenarios.map((scenario) => (
                    <div
                      key={scenario}
                      className="flex items-center p-3 rounded-lg bg-white/5 border border-white/5"
                    >
                      <svg className="w-5 h-5 text-accent-cyan mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300 text-sm">{scenario}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="flex flex-wrap gap-6">
                {solution.benefits.map((benefit) => (
                  <div key={benefit.label}>
                    <div className="text-2xl font-display font-bold gradient-text">
                      {benefit.value}
                    </div>
                    <div className="text-gray-500 text-sm">{benefit.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} rounded-3xl blur-3xl opacity-20`} />
              <div className="relative rounded-3xl overflow-hidden border border-white/10">
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="w-full h-[350px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* CTA */}
      <Section withGrid>
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            找到适合您行业的解决方案了吗？
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            我们的行业专家将根据您的具体需求，为您量身定制最佳方案
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-dark-900 font-semibold rounded-full hover:shadow-lg hover:shadow-accent-cyan/25 transform hover:scale-105 transition-all duration-300"
            >
              获取行业方案
            </Link>
            <Link
              href="/cases"
              className="px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              查看成功案例
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
