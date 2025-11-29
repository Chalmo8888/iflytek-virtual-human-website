'use client'

import { useState } from 'react'
import Link from 'next/link'
import Section from './Section'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('感谢您的咨询，我们会尽快与您联系！')
  }

  return (
    <Section id="contact" className="bg-gradient-to-b from-dark-800/50 to-dark-900">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left content */}
        <div>
          <span className="inline-block px-4 py-1.5 text-sm bg-accent-cyan/20 text-accent-cyan rounded-full mb-6">
            开启合作
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            让 AI 虚拟人
            <br />
            <span className="gradient-text">为您创造价值</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            无论您是想了解产品详情，还是希望探讨行业解决方案，
            我们的专业团队都将为您提供一对一的咨询服务。
          </p>

          {/* Contact info */}
          <div className="space-y-4">
            {[
              { icon: '📞', label: '咨询热线', value: '400-xxx-xxxx' },
              { icon: '✉️', label: '商务邮箱', value: 'virtual-human@iflytek.com' },
              { icon: '📍', label: '公司地址', value: '安徽省合肥市高新区望江西路 666 号' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl">
                  {item.icon}
                </div>
                <div>
                  <div className="text-gray-500 text-sm">{item.label}</div>
                  <div className="text-white">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div className="glass rounded-2xl p-8">
          <h3 className="text-xl font-display font-semibold text-white mb-6">
            提交咨询需求
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-400 mb-2">姓名 *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg
                           text-white placeholder-gray-500 
                           focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500
                           transition-colors duration-300"
                  placeholder="请输入您的姓名"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">公司名称 *</label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg
                           text-white placeholder-gray-500 
                           focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500
                           transition-colors duration-300"
                  placeholder="请输入公司名称"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-400 mb-2">联系电话 *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg
                           text-white placeholder-gray-500 
                           focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500
                           transition-colors duration-300"
                  placeholder="请输入联系电话"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">电子邮箱</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg
                           text-white placeholder-gray-500 
                           focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500
                           transition-colors duration-300"
                  placeholder="请输入电子邮箱"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">需求描述</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg
                         text-white placeholder-gray-500 resize-none
                         focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500
                         transition-colors duration-300"
                placeholder="请简要描述您的需求或感兴趣的产品/方案..."
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              <span>提交咨询</span>
            </button>

            <p className="text-center text-gray-500 text-xs">
              提交即表示您同意我们的
              <Link href="#" className="text-primary-400 hover:underline">隐私政策</Link>
              和
              <Link href="#" className="text-primary-400 hover:underline">服务条款</Link>
            </p>
          </form>
        </div>
      </div>
    </Section>
  )
}

