'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import VideoModal, { PlayButton } from './VideoModal'

// 使用可靠的公开测试视频
const HERO_VIDEO_URL = 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
const DEMO_VIDEO_URL = 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'

export default function VideoHero() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.playbackRate = 0.8 // 稍微放慢播放速度
    }
  }, [])

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 视频背景 */}
        <div className="absolute inset-0">
          {/* 视频加载前的占位背景 / 视频加载失败的 fallback */}
          <div className={`absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 transition-opacity duration-1000 ${isVideoLoaded && !videoError ? 'opacity-0' : 'opacity-100'}`}>
            {/* 装饰性动画背景 */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-accent-cyan/10 rounded-full blur-[150px] animate-pulse" />
              <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-accent-purple/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[200px] animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
          
          {/* 背景视频 */}
          {!videoError && (
            <video
              ref={videoRef}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-40' : 'opacity-0'}`}
              autoPlay
              muted
              loop
              playsInline
              onLoadedData={() => setIsVideoLoaded(true)}
              onError={() => setVideoError(true)}
            >
              <source src={HERO_VIDEO_URL} type="video/mp4" />
            </video>
          )}

          {/* 渐变遮罩 - 保证文字可读性 */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-transparent to-dark-900/80" />
        </div>

        {/* 网格背景 */}
        <div className="absolute inset-0 grid-bg opacity-30" />

        {/* 浮动光效 */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-cyan/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-purple/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* 浮动粒子 */}
        <div className="particles">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                opacity: Math.random() * 0.5 + 0.2,
              }}
            />
          ))}
        </div>

        {/* 内容 */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse mr-2" />
            <span className="text-sm text-gray-300">科大讯飞 · AI虚拟人解决方案</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold mb-6 animate-slide-up">
            <span className="text-white">让AI</span>
            <span className="gradient-text">虚拟人</span>
            <br />
            <span className="text-white">为企业创造</span>
            <span className="gradient-text">无限可能</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            基于讯飞星火认知大模型，提供从虚拟形象定制、智能交互到内容生成的全链路解决方案，
            助力政务、金融、文旅、教育、媒体等行业数字化升级。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="/products"
              className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-dark-900 font-semibold rounded-full hover:shadow-lg hover:shadow-accent-cyan/25 transform hover:scale-105 transition-all duration-300"
            >
              了解产品能力
            </Link>
            <button
              onClick={() => setIsModalOpen(true)}
              className="group px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 hover:border-accent-cyan/50 transition-all duration-300 flex items-center gap-3"
            >
              <span className="w-8 h-8 rounded-full bg-accent-cyan/20 flex items-center justify-center group-hover:bg-accent-cyan/30 transition-colors">
                <svg className="w-4 h-4 text-accent-cyan ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              观看演示视频
            </button>
          </div>

          {/* Video Thumbnail Preview */}
          <div 
            className="mt-16 relative max-w-4xl mx-auto rounded-2xl overflow-hidden cursor-pointer group animate-slide-up"
            style={{ animationDelay: '0.6s' }}
            onClick={() => setIsModalOpen(true)}
          >
            <div className="aspect-video bg-dark-800/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden relative">
              {/* 静态背景图（fallback） */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 via-accent-blue/10 to-accent-purple/20">
                <img 
                  src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=675&fit=crop"
                  alt="虚拟人演示"
                  className="w-full h-full object-cover opacity-50"
                />
              </div>
              
              {/* 视频预览（如果加载成功会覆盖背景图） */}
              <video
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                muted
                loop
                playsInline
                autoPlay
              >
                <source src={DEMO_VIDEO_URL} type="video/mp4" />
              </video>
              
              {/* 播放按钮覆盖层 */}
              <div className="absolute inset-0 flex items-center justify-center bg-dark-900/20 group-hover:bg-dark-900/10 transition-colors duration-300">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* 视频信息标签 */}
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-dark-900/80 backdrop-blur-sm border border-white/10">
                <span className="text-sm text-gray-300">🎬 讯飞虚拟人产品演示</span>
              </div>
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-dark-900/80 backdrop-blur-sm border border-white/10">
                <span className="text-sm text-gray-400">2:30</span>
              </div>
            </div>

            {/* 装饰边框 */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-accent-cyan/50 via-accent-blue/50 to-accent-purple/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm" />
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* 视频弹窗 */}
      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        videoUrl={DEMO_VIDEO_URL}
        title="讯飞虚拟人产品演示"
      />
    </>
  )
}

