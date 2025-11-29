import Link from 'next/link'
import Section, { SectionHeader } from '../components/Section'

export const metadata = {
  title: '技术与生态 - 科大讯飞虚拟人',
  description: '了解科大讯飞虚拟人的核心技术能力、国际评测成绩和生态合作体系。',
}

const coreTechnologies = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
    title: '语音合成 (TTS)',
    description: '业界领先的语音合成技术，MOS值达4.5+，支持100+音色、多情感表达、多语种合成。',
    specs: [
      { label: 'MOS值', value: '4.5+' },
      { label: '音色数量', value: '100+' },
      { label: '支持语种', value: '30+' },
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: '语音识别 (ASR)',
    description: '高精度语音识别引擎，支持实时转写、多方言识别、噪声环境识别，准确率达98%+。',
    specs: [
      { label: '识别准确率', value: '98%+' },
      { label: '方言支持', value: '23种' },
      { label: '响应延迟', value: '<200ms' },
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: '讯飞星火大模型',
    description: '国产领先的认知智能大模型，具备强大的文本理解、知识问答、内容生成、逻辑推理能力。',
    specs: [
      { label: '参数规模', value: '千亿级' },
      { label: '知识截止', value: '2024年' },
      { label: '评测排名', value: '国产第一' },
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: '形象驱动技术',
    description: '基于深度学习的虚拟形象驱动技术，实现精准口型同步、自然表情生成、流畅动作控制。',
    specs: [
      { label: '口型准确度', value: '99%+' },
      { label: '表情丰富度', value: '52种' },
      { label: '驱动延迟', value: '<100ms' },
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '情感计算',
    description: '多模态情感识别与生成技术，让虚拟人能够感知用户情绪并做出恰当的情感回应。',
    specs: [
      { label: '情感识别', value: '7种基础情感' },
      { label: '识别准确率', value: '92%' },
      { label: '回应自然度', value: '95%' },
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    title: '知识图谱',
    description: '行业知识图谱构建与应用能力，让虚拟人具备专业领域知识，精准回答行业问题。',
    specs: [
      { label: '知识实体', value: '10亿+' },
      { label: '关系类型', value: '1000+' },
      { label: '覆盖行业', value: '30+' },
    ],
  },
]

const achievements = [
  {
    year: '2023',
    items: [
      '讯飞星火认知大模型发布，各项能力国内领先',
      '语音合成Blizzard Challenge国际评测冠军',
      '通过国家人工智能标准化总体组评估认证',
    ],
  },
  {
    year: '2022',
    items: [
      '语音识别CHiME-7国际评测第一',
      '机器阅读理解SQuAD评测超越人类',
      '虚拟人技术获国家科技进步奖',
    ],
  },
  {
    year: '2021',
    items: [
      '多语种语音合成技术突破',
      '3D虚拟人实时驱动技术发布',
      '服务客户突破500家',
    ],
  },
  {
    year: '2020',
    items: [
      'AI虚拟主播技术商用落地',
      '语音合成自然度达到真人水平',
      '获评中国人工智能领军企业',
    ],
  },
]

const certifications = [
  '国家科技进步奖',
  'ISO 27001信息安全认证',
  '等保三级认证',
  '可信AI认证',
  '工信部人工智能揭榜挂帅优胜单位',
  '国家人工智能开放创新平台',
]

const partners = [
  { name: '中央电视台', logo: '📺' },
  { name: '中国银行', logo: '🏦' },
  { name: '中国移动', logo: '📱' },
  { name: '故宫博物院', logo: '🏯' },
  { name: '清华大学', logo: '🎓' },
  { name: '华为', logo: '📡' },
  { name: '腾讯', logo: '💬' },
  { name: '阿里巴巴', logo: '🛒' },
]

export default function TechPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-accent-blue/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent-purple/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
            <span className="gradient-text">技术与生态</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            二十余年AI技术积累，持续保持国际领先水平，
            构建开放共赢的生态体系。
          </p>
        </div>
      </section>

      {/* Core Technologies */}
      <Section>
        <SectionHeader
          title="核心技术能力"
          subtitle="构建虚拟人的技术基石"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreTechnologies.map((tech) => (
            <div
              key={tech.title}
              className="p-6 rounded-2xl bg-dark-800/50 border border-white/5 card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue p-3 text-dark-900 mb-6">
                {tech.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{tech.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{tech.description}</p>
              
              <div className="grid grid-cols-3 gap-2">
                {tech.specs.map((spec) => (
                  <div key={spec.label} className="text-center p-2 rounded-lg bg-white/5">
                    <div className="text-accent-cyan font-semibold text-sm">{spec.value}</div>
                    <div className="text-gray-500 text-xs">{spec.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Achievements Timeline */}
      <Section dark>
        <SectionHeader
          title="技术里程碑"
          subtitle="持续突破，引领行业发展"
        />
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-purple" />
          
          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.year}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Year Badge */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-dark-800 border-2 border-accent-cyan flex items-center justify-center z-10">
                  <span className="w-2 h-2 rounded-full bg-accent-cyan" />
                </div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="p-6 rounded-2xl bg-dark-700/50 border border-white/5">
                    <div className="text-2xl font-display font-bold gradient-text mb-4">
                      {achievement.year}
                    </div>
                    <ul className="space-y-3">
                      {achievement.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                          <svg className={`w-5 h-5 text-accent-cyan flex-shrink-0 ${index % 2 === 0 ? 'md:order-2' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Certifications */}
      <Section>
        <SectionHeader
          title="资质与认证"
          subtitle="权威认可，值得信赖"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {certifications.map((cert) => (
            <div
              key={cert}
              className="p-4 rounded-xl bg-dark-800/50 border border-white/5 text-center card-hover"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-accent-cyan" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-gray-300 text-sm">{cert}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Partners */}
      <Section dark>
        <SectionHeader
          title="生态合作伙伴"
          subtitle="携手共建AI虚拟人生态"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="p-6 rounded-xl bg-dark-700/50 border border-white/5 text-center card-hover"
            >
              <div className="text-4xl mb-3">{partner.logo}</div>
              <p className="text-gray-300">{partner.name}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 mt-8">
          及更多行业领军企业...
        </p>
      </Section>

      {/* CTA */}
      <Section withGrid>
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            加入讯飞虚拟人生态
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            无论您是技术开发者、行业集成商还是终端客户，
            我们都期待与您携手共创AI虚拟人的美好未来
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-dark-900 font-semibold rounded-full hover:shadow-lg hover:shadow-accent-cyan/25 transform hover:scale-105 transition-all duration-300"
            >
              成为合作伙伴
            </Link>
            <a
              href="#"
              className="px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              查看开发文档
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}
