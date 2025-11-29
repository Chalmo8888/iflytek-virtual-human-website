'use client'

import { useState } from 'react'
import Section from '../components/Section'

const industries = [
  '政务',
  '金融',
  '文旅',
  '教育',
  '媒体',
  '企业服务',
  '其他',
]

const requirements = [
  '虚拟人定制',
  '虚拟主播/视频生成',
  '智能交互系统',
  '行业解决方案咨询',
  '技术合作/集成',
  '其他',
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    industry: '',
    requirement: '',
    description: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // 模拟提交
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -left-32 w-96 h-96 bg-accent-blue/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
            <span className="gradient-text">联系我们</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            无论您有任何问题或合作意向，我们的专业团队随时为您服务。
          </p>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-6">
                联系方式
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue p-3 text-dark-900 flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-white font-semibold mb-1">咨询热线</h3>
                    <p className="text-gray-400">400-030-0030</p>
                    <p className="text-gray-500 text-sm">工作日 9:00-18:00</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple p-3 text-dark-900 flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-white font-semibold mb-1">商务邮箱</h3>
                    <p className="text-gray-400">virtual-human@iflytek.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-cyan p-3 text-dark-900 flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-white font-semibold mb-1">公司地址</h3>
                    <p className="text-gray-400">安徽省合肥市高新区望江西路666号</p>
                    <p className="text-gray-500 text-sm">科大讯飞总部</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="p-6 rounded-2xl bg-dark-800/50 border border-white/5">
              <h3 className="text-white font-semibold mb-4">快速链接</h3>
              <div className="space-y-3">
                <a href="/products" className="flex items-center text-gray-400 hover:text-accent-cyan transition-colors">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  产品与能力
                </a>
                <a href="/solutions" className="flex items-center text-gray-400 hover:text-accent-cyan transition-colors">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  行业解决方案
                </a>
                <a href="/cases" className="flex items-center text-gray-400 hover:text-accent-cyan transition-colors">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  成功案例
                </a>
                <a href="/tech" className="flex items-center text-gray-400 hover:text-accent-cyan transition-colors">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  技术与生态
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="p-8 rounded-2xl bg-dark-800/50 border border-white/5">
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                提交咨询需求
              </h2>
              <p className="text-gray-400 mb-8">
                填写以下信息，我们的解决方案专家将在24小时内与您联系
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center">
                    <svg className="w-10 h-10 text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    提交成功！
                  </h3>
                  <p className="text-gray-400 mb-6">
                    感谢您的咨询，我们的专家将尽快与您联系。
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({
                        name: '',
                        company: '',
                        phone: '',
                        email: '',
                        industry: '',
                        requirement: '',
                        description: '',
                      })
                    }}
                    className="text-accent-cyan hover:text-accent-blue transition-colors"
                  >
                    继续提交新需求
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        姓名 <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-gray-500 focus:border-accent-cyan focus:outline-none transition-colors"
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        公司名称 <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-gray-500 focus:border-accent-cyan focus:outline-none transition-colors"
                        placeholder="请输入公司名称"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        手机号码 <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-gray-500 focus:border-accent-cyan focus:outline-none transition-colors"
                        placeholder="请输入手机号码"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        邮箱
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-gray-500 focus:border-accent-cyan focus:outline-none transition-colors"
                        placeholder="请输入邮箱地址"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        所属行业 <span className="text-accent-cyan">*</span>
                      </label>
                      <select
                        name="industry"
                        required
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white focus:border-accent-cyan focus:outline-none transition-colors"
                      >
                        <option value="" className="bg-dark-700">请选择行业</option>
                        {industries.map(industry => (
                          <option key={industry} value={industry} className="bg-dark-700">
                            {industry}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        需求类型 <span className="text-accent-cyan">*</span>
                      </label>
                      <select
                        name="requirement"
                        required
                        value={formData.requirement}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white focus:border-accent-cyan focus:outline-none transition-colors"
                      >
                        <option value="" className="bg-dark-700">请选择需求类型</option>
                        {requirements.map(req => (
                          <option key={req} value={req} className="bg-dark-700">
                            {req}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      需求描述
                    </label>
                    <textarea
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-gray-500 focus:border-accent-cyan focus:outline-none transition-colors resize-none"
                      placeholder="请详细描述您的需求，以便我们更好地为您服务"
                    />
                  </div>

                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="privacy"
                      required
                      className="mt-1 w-4 h-4 rounded border-white/20 bg-dark-700 text-accent-cyan focus:ring-accent-cyan"
                    />
                    <label htmlFor="privacy" className="ml-2 text-gray-400 text-sm">
                      我已阅读并同意
                      <a href="#" className="text-accent-cyan hover:underline">《隐私政策》</a>
                      和
                      <a href="#" className="text-accent-cyan hover:underline">《服务条款》</a>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-dark-900 font-semibold rounded-xl hover:shadow-lg hover:shadow-accent-cyan/25 transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        提交中...
                      </span>
                    ) : (
                      '提交咨询'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <Section dark>
        <div className="rounded-2xl overflow-hidden border border-white/5">
          <div className="aspect-[21/9] bg-dark-700 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-white font-semibold mb-2">科大讯飞总部</p>
              <p className="text-gray-400">安徽省合肥市高新区望江西路666号</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
