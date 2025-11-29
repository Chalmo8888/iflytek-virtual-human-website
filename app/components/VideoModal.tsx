'use client'

import { useEffect, useCallback, useState } from 'react'

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoUrl: string
  title?: string
}

export default function VideoModal({ isOpen, onClose, videoUrl, title }: VideoModalProps) {
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // ESC 键关闭
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }, [onClose])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
      setHasError(false)
      setIsLoading(true)
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-dark-900/95 backdrop-blur-sm" />
      
      {/* 视频容器 */}
      <div 
        className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden bg-dark-800 shadow-2xl shadow-accent-cyan/10 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 sm:top-4 sm:right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group"
        >
          <svg className="w-5 h-5 text-white group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* 标题 */}
        {title && (
          <div className="absolute top-4 left-4 z-10 px-4 py-2 rounded-full bg-dark-900/80 backdrop-blur-sm">
            <span className="text-white text-sm font-medium">{title}</span>
          </div>
        )}

        {/* 加载中状态 */}
        {isLoading && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-dark-800">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-accent-cyan/30 border-t-accent-cyan rounded-full animate-spin" />
              <span className="text-gray-400 text-sm">视频加载中...</span>
            </div>
          </div>
        )}

        {/* 错误状态 */}
        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-dark-800">
            <div className="flex flex-col items-center gap-4 text-center px-8">
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium mb-1">视频加载失败</p>
                <p className="text-gray-400 text-sm">请检查网络连接或稍后重试</p>
              </div>
              <button 
                onClick={onClose}
                className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        )}

        {/* 视频播放器 */}
        <video
          src={videoUrl}
          className={`w-full h-full object-cover ${hasError ? 'hidden' : ''}`}
          controls
          autoPlay
          playsInline
          onLoadedData={() => setIsLoading(false)}
          onError={() => {
            setHasError(true)
            setIsLoading(false)
          }}
        />
      </div>
    </div>
  )
}

// 播放按钮组件，可在其他地方复用
export function PlayButton({ onClick, size = 'md' }: { onClick: () => void; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  }

  const iconSizes = {
    sm: 'w-5 h-5 ml-0.5',
    md: 'w-6 h-6 ml-1',
    lg: 'w-8 h-8 ml-1',
  }

  return (
    <button
      onClick={onClick}
      className={`${sizeClasses[size]} rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 group`}
    >
      <svg className={`${iconSizes[size]} text-white`} fill="currentColor" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z" />
      </svg>
    </button>
  )
}

