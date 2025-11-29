import Link from 'next/link'
import Section, { SectionHeader } from '../components/Section'

export const metadata = {
  title: '成功案例 - 科大讯飞虚拟人',
  description: '查看科大讯飞虚拟人在政务、金融、文旅、教育、媒体等行业的成功案例。',
}

const featuredCases = [
  {
    id: 1,
    title: '央视新闻AI主播「小C」',
    category: '媒体',
    client: '中央广播电视总台',
    description: '为央视打造的AI虚拟主播「小C」，基于讯飞最新语音合成和形象驱动技术，实现7×24小时新闻播报能力。上线以来累计播出超过10000条新闻，成为国内AI主播的标杆项目。',
    achievements: [
      '累计播报新闻10000+条',
      '日均播出时长8小时',
      '观众好评率达95%',
      '节省人力成本80%',
    ],
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&h=600&fit=crop',
    logo: '📺',
  },
  {
    id: 2,
    title: '工商银行智能客服「小融」',
    category: '金融',
    client: '中国工商银行',
    description: '为工商银行打造的智能客服虚拟人「小融」，部署于全国1000+网点智慧柜员机，提供业务咨询、办理指引、风险提示等服务，日均服务客户超50万人次。',
    achievements: [
      '覆盖网点1000+个',
      '日均服务50万人次',
      '客户满意度98%',
      '业务转化率提升28%',
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop',
    logo: '🏦',
  },
  {
    id: 3,
    title: '故宫博物院虚拟讲解员「瑞瑞」',
    category: '文旅',
    client: '故宫博物院',
    description: '与故宫博物院合作打造的虚拟讲解员「瑞瑞」，以故宫文化为背景设计数字形象，为游客提供沉浸式的文化讲解体验，让历史文物"活"起来。',
    achievements: [
      '讲解文物500+件',
      '服务游客100万+人',
      '文化传播触达人群1亿+',
      '游客满意度96%',
    ],
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200&h=600&fit=crop',
    logo: '🏯',
  },
]

const moreCases = [
  {
    id: 4,
    title: '安徽省政务服务虚拟人',
    category: '政务',
    description: '为安徽省政务服务中心打造的智能导办员，覆盖200+项业务办理指引。',
    image: 'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?w=600&h=400&fit=crop',
  },
  {
    id: 5,
    title: '平安保险数字员工',
    category: '金融',
    description: '为平安保险打造的数字员工，提供保险产品讲解和理赔指引服务。',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
  },
  {
    id: 6,
    title: '新东方AI英语教师',
    category: '教育',
    description: '为新东方打造的AI英语教师，提供口语陪练和个性化学习辅导。',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
  },
  {
    id: 7,
    title: '湖南卫视虚拟主持人',
    category: '媒体',
    description: '为湖南卫视打造的虚拟主持人，参与多档综艺节目录制。',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop',
  },
  {
    id: 8,
    title: '海尔品牌虚拟代言人',
    category: '企业',
    description: '为海尔集团打造的品牌虚拟代言人，应用于产品发布和客户服务。',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
  },
  {
    id: 9,
    title: '黄山风景区虚拟导游',
    category: '文旅',
    description: '为黄山风景区打造的虚拟导游，提供景点讲解和路线规划服务。',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop',
  },
]

const categoryColors: Record<string, string> = {
  '媒体': 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  '金融': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  '文旅': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  '政务': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  '教育': 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  '企业': 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
}

export default function CasesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -left-32 w-96 h-96 bg-accent-purple/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
            <span className="gradient-text">成功案例</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            携手行业领军企业，共创数字化新标杆。
            查看我们如何帮助客户实现业务升级。
          </p>
        </div>
      </section>

      {/* Stats */}
      <Section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { number: '500+', label: '服务客户' },
            { number: '30+', label: '覆盖行业' },
            { number: '1000+', label: '成功案例' },
            { number: '10亿+', label: '触达用户' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-dark-800/50 border border-white/5">
              <div className="text-3xl lg:text-4xl font-display font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Featured Cases */}
      <Section dark>
        <SectionHeader
          title="标杆案例"
          subtitle="行业头部客户的选择"
        />
        <div className="space-y-12">
          {featuredCases.map((caseItem, index) => (
            <div
              key={caseItem.id}
              className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="w-full h-[300px] lg:h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                  <div className="absolute bottom-6 left-6 flex items-center">
                    <span className="text-3xl mr-3">{caseItem.logo}</span>
                    <span className="text-white font-semibold">{caseItem.client}</span>
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <span className={`inline-block px-3 py-1 text-sm rounded-full border mb-4 ${categoryColors[caseItem.category]}`}>
                  {caseItem.category}
                </span>
                <h3 className="text-2xl lg:text-3xl font-display font-bold text-white mb-4">
                  {caseItem.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {caseItem.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {caseItem.achievements.map((achievement, i) => (
                    <div
                      key={i}
                      className="flex items-start p-3 rounded-lg bg-white/5"
                    >
                      <svg className="w-5 h-5 text-accent-cyan mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300 text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* More Cases */}
      <Section>
        <SectionHeader
          title="更多案例"
          subtitle="覆盖各行各业的实践"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {moreCases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="group rounded-2xl overflow-hidden bg-dark-800/50 border border-white/5 card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={caseItem.image}
                  alt={caseItem.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
                <span className={`absolute bottom-4 left-4 px-3 py-1 text-xs rounded-full border ${categoryColors[caseItem.category]}`}>
                  {caseItem.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                  {caseItem.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {caseItem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/20 via-accent-blue/20 to-accent-purple/20" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          
          <div className="relative z-10 px-8 py-16 lg:py-20 text-center">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              成为下一个成功案例
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              无论您来自哪个行业，我们都能为您提供专业的虚拟人解决方案。
              联系我们，开启您的数字化转型之旅。
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-dark-900 font-semibold rounded-full hover:shadow-lg hover:shadow-accent-cyan/25 transform hover:scale-105 transition-all duration-300"
            >
              立即咨询
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
