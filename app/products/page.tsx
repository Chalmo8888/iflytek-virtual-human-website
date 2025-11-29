import Link from 'next/link'
import Section, { SectionHeader } from '../components/Section'

export const metadata = {
  title: '产品与能力 - 科大讯飞虚拟人',
  description: '科大讯飞虚拟人提供虚拟人定制、虚拟主播生成平台（讯飞智作）、虚拟人交互系统、AI能力底座等全方位产品能力。',
}

const products = [
  {
    id: 'custom',
    title: '虚拟人定制',
    subtitle: '专属数字形象，彰显品牌个性',
    description: '基于先进的AI技术，提供从2D卡通到超写实3D的全风格虚拟人定制服务。支持单张照片驱动、专业3D建模、真人形象克隆等多种创建方式。',
    features: [
      {
        title: '照片驱动生成',
        description: '上传一张正面照片，AI自动生成可交互的虚拟形象，快速低成本。',
      },
      {
        title: '专业3D建模',
        description: '由专业团队进行高精度3D建模，支持各种复杂场景和动作表情。',
      },
      {
        title: '真人形象克隆',
        description: '高度还原真人形象，包括面部特征、表情习惯、声音特色。',
      },
      {
        title: '多风格可选',
        description: '2D卡通、2.5D风格、超写实3D，满足不同场景的视觉需求。',
      },
    ],
    image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&h=600&fit=crop',
    gradient: 'from-accent-cyan to-accent-blue',
  },
  {
    id: 'anchor',
    title: '虚拟主播生成平台',
    subtitle: '讯飞智作 · 一站式视频内容生产',
    description: '讯飞智作是科大讯飞推出的智能内容创作平台，提供从文案到视频的一键生成能力，大幅降低视频制作门槛和成本。',
    features: [
      {
        title: '文字转视频',
        description: '输入文字内容，AI自动生成带虚拟主播的专业视频。',
      },
      {
        title: '多形象可选',
        description: '平台提供丰富的虚拟形象库，也支持使用定制形象。',
      },
      {
        title: '多语种支持',
        description: '支持中英日韩等多语种，自动匹配口型和表情。',
      },
      {
        title: '批量生产',
        description: 'API接口支持批量调用，满足大规模内容生产需求。',
      },
    ],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
    gradient: 'from-accent-blue to-accent-purple',
  },
  {
    id: 'interaction',
    title: '虚拟人交互系统',
    subtitle: '智能对话，情感交互',
    description: '基于讯飞星火认知大模型，打造具备深度理解和自然表达能力的虚拟人交互系统，实现与用户的多轮对话和情感共鸣。',
    features: [
      {
        title: '多轮对话',
        description: '支持上下文理解的多轮对话，对话流畅自然。',
      },
      {
        title: '知识问答',
        description: '可注入行业知识库，精准回答专业问题。',
      },
      {
        title: '情感识别',
        description: '识别用户情绪，做出恰当的表情和语气回应。',
      },
      {
        title: '多模态输入',
        description: '支持语音、文字、手势等多种交互方式。',
      },
    ],
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop',
    gradient: 'from-accent-purple to-accent-cyan',
  },
  {
    id: 'ai-base',
    title: 'AI能力底座',
    subtitle: '讯飞星火 · 核心技术驱动',
    description: '依托科大讯飞二十余年的AI技术积累和讯飞星火认知大模型，提供业界领先的语音合成、语音识别、自然语言处理等核心能力。',
    features: [
      {
        title: '语音合成',
        description: 'MOS值4.5+，支持多音色、多情感、多语种。',
      },
      {
        title: '语音识别',
        description: '准确率98%+，支持实时转写、方言识别。',
      },
      {
        title: '自然语言理解',
        description: '基于星火大模型，具备强大的语义理解能力。',
      },
      {
        title: '内容生成',
        description: '支持文案创作、知识问答、代码生成等。',
      },
    ],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
    gradient: 'from-accent-cyan via-accent-blue to-accent-purple',
  },
]

const techAdvantages = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: '端云一体',
    description: '支持云端部署和边缘计算，灵活适配各种场景',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: '安全合规',
    description: '通过等保三级认证，数据安全有保障',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: '灵活集成',
    description: '提供标准API和SDK，快速对接现有系统',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: '高性能',
    description: '毫秒级响应，支持高并发实时交互',
  },
]

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent-purple/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
            <span className="gradient-text">产品与能力</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            从虚拟形象定制到智能交互，提供完整的虚拟人解决方案，
            助力企业打造专属数字员工。
          </p>
        </div>
      </section>

      {/* Products List */}
      {products.map((product, index) => (
        <Section key={product.id} id={product.id} dark={index % 2 === 0}>
          <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
              <div className={`inline-block px-4 py-1 rounded-full text-sm mb-4 bg-gradient-to-r ${product.gradient} bg-opacity-10 text-white`}>
                0{index + 1}
              </div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-2">
                {product.title}
              </h2>
              <p className="text-accent-cyan text-lg mb-4">{product.subtitle}</p>
              <p className="text-gray-400 leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {product.features.map((feature) => (
                  <div key={feature.title} className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                    <p className="text-gray-500 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} rounded-3xl blur-3xl opacity-20`} />
              <div className="relative rounded-3xl overflow-hidden border border-white/10">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* Tech Advantages */}
      <Section withGrid>
        <SectionHeader
          title="技术优势"
          subtitle="企业级产品，值得信赖"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techAdvantages.map((adv, index) => (
            <div
              key={adv.title}
              className="p-6 rounded-2xl bg-dark-800/50 border border-white/5 text-center card-hover"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue p-3 text-dark-900">
                {adv.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{adv.title}</h3>
              <p className="text-gray-500 text-sm">{adv.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            想了解更多产品细节？
          </h2>
          <p className="text-gray-400 mb-8">
            联系我们的解决方案专家，获取专属定制方案
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-dark-900 font-semibold rounded-full hover:shadow-lg hover:shadow-accent-cyan/25 transform hover:scale-105 transition-all duration-300"
          >
            立即咨询
          </Link>
        </div>
      </Section>
    </>
  )
}
