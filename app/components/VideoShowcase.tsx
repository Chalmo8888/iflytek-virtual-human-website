'use client'

import { useState } from 'react'
import VideoModal from './VideoModal'

// 演示视频数据 - 使用 Google 公开测试视频（全球可访问）
const showcaseVideos = [
  {
    id: 1,
    title: '虚拟人定制',
    description: '基于单张照片或3D建模，打造专属虚拟形象',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: '0:15',
    category: '产品能力',
  },
  {
    id: 2,
    title: '虚拟主播生成',
    description: '讯飞智作平台，一键生成虚拟主播视频',
    thumbnail: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=600&h=400&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: '0:15',
    category: '产品能力',
  },
  {
    id: 3,
    title: 'AI智能交互演示',
    description: '多轮对话、情感识别、知识问答全流程展示',
    thumbnail: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=400&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: '0:15',
    category: '技术演示',
  },
  {
    id: 4,
    title: '政务虚拟助手案例',
    description: '7×24小时智能政务服务，提升办事效率',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: '1:00',
    category: '成功案例',
  },
]

export default function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<typeof showcaseVideos[0] | null>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <>
      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 bg-dark-800/50" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[128px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 标题 */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-accent-cyan/10 text-accent-cyan text-sm font-medium mb-4">
              🎬 视频演示
            </span>
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              <span className="text-white">眼见为实，</span>
              <span className="gradient-text">体验虚拟人魅力</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              通过视频了解讯飞虚拟人的强大能力和真实应用场景
            </p>
          </div>

          {/* 视频网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {showcaseVideos.map((video, index) => (
              <div
                key={video.id}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setActiveVideo(video)}
                onMouseEnter={() => setHoveredId(video.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* 缩略图 */}
                <div className="aspect-video bg-dark-700 relative overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* 渐变遮罩 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />
                  
                  {/* 播放按钮 */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-all duration-300 ${hoveredId === video.id ? 'scale-110 bg-white/30' : ''}`}>
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* 分类标签 */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent-cyan/20 text-accent-cyan text-xs font-medium border border-accent-cyan/30">
                    {video.category}
                  </div>

                  {/* 时长 */}
                  <div className="absolute top-4 right-4 px-2 py-1 rounded bg-dark-900/80 text-white text-xs">
                    {video.duration}
                  </div>

                  {/* 底部信息 */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {video.description}
                    </p>
                  </div>
                </div>

                {/* Hover 边框效果 */}
                <div className={`absolute inset-0 rounded-2xl border-2 transition-colors duration-300 ${hoveredId === video.id ? 'border-accent-cyan/50' : 'border-transparent'}`} />
              </div>
            ))}
          </div>

          {/* 更多视频链接 */}
          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-accent-cyan/30 transition-all duration-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              查看更多视频
            </button>
          </div>
        </div>
      </section>

      {/* 视频弹窗 */}
      <VideoModal
        isOpen={!!activeVideo}
        onClose={() => setActiveVideo(null)}
        videoUrl={activeVideo?.videoUrl || ''}
        title={activeVideo?.title}
      />
    </>
  )
}

