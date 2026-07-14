'use client'

import { useState } from 'react'
import { Search, Film, Music, BookOpen, FileText, Database, Star, Clock, HardDrive, ExternalLink, CheckCircle, Copy, Moon, Sun, Zap, Layers, Minus } from 'lucide-react'

type Theme = 'modern' | 'dark' | 'tech' | 'card' | 'minimal'

const themes: { id: Theme; name: string; icon: React.ReactNode; description: string }[] = [
  { id: 'modern', name: '现代简约', icon: <Sun className="w-5 h-5" />, description: '清爽简洁的设计风格，适合日常使用' },
  { id: 'dark', name: '暗黑模式', icon: <Moon className="w-5 h-5" />, description: '深色主题，护眼舒适，适合夜间使用' },
  { id: 'tech', name: '科技感', icon: <Zap className="w-5 h-5" />, description: '未来感十足的设计，霓虹色彩搭配' },
  { id: 'card', name: '卡片风格', icon: <Layers className="w-5 h-5" />, description: '以卡片为主的布局，层次分明' },
  { id: 'minimal', name: '极简风格', icon: <Minus className="w-5 h-5" />, description: '极致简洁的设计，去除多余装饰' },
]

const categories = [
  { id: 'movie', name: '影视', icon: <Film className="w-4 h-4" /> },
  { id: 'music', name: '音乐', icon: <Music className="w-4 h-4" /> },
  { id: 'course', name: '课程', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'exam', name: '高考资料', icon: <FileText className="w-4 h-4" /> },
  { id: 'other', name: '其他', icon: <Database className="w-4 h-4" /> },
]

const mockResults = [
  {
    id: 1,
    title: '奥本海默 Oppenheimer (2023)',
    type: 'movie',
    category: '剧情 / 传记 / 历史',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Oppenheimer%20movie%20poster%20cinematic&image_size=portrait_4_3',
    description: '讲述美国"原子弹之父"罗伯特·奥本海默在二战期间领导曼哈顿计划的故事。影片深入探讨了这位天才物理学家在创造世界上第一颗原子弹过程中的心路历程，以及他对人类命运的深刻思考。',
    imdbRating: 8.8,
    panType: 'baidu',
    shareUrl: 'https://pan.baidu.com/s/123456',
    shareCode: 'abc1',
    isValid: true,
    size: '4.2GB',
    createTime: '2024-01-15',
  },
  {
    id: 2,
    title: '瞬息全宇宙 Everything Everywhere All at Once (2022)',
    type: 'movie',
    category: '喜剧 / 奇幻 / 冒险',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Everything%20Everywhere%20All%20at%20Once%20movie%20poster%20multiverse&image_size=portrait_4_3',
    description: '一个普通的华裔家庭主妇，突然发现自己需要穿越多元宇宙，去拯救所有的世界。这是一部充满想象力的电影，融合了喜剧、动作和温情元素。',
    imdbRating: 7.8,
    panType: 'quark',
    shareUrl: 'https://pan.quark.cn/s/abcdef',
    shareCode: '1234',
    isValid: true,
    size: '3.8GB',
    createTime: '2024-01-10',
  },
  {
    id: 3,
    title: '流浪地球2 The Wandering Earth 2 (2023)',
    type: 'movie',
    category: '科幻 / 冒险 / 灾难',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Wandering%20Earth%202%20movie%20poster%20sci-fi%20space&image_size=portrait_4_3',
    description: '太阳即将毁灭，人类在地球表面建造出巨大的推进器，寻找新的家园。影片展现了人类在面对生存危机时的勇气和智慧。',
    imdbRating: 7.9,
    panType: 'aliyun',
    shareUrl: 'https://www.aliyundrive.com/s/xyz123',
    shareCode: 'abcd',
    isValid: true,
    size: '5.1GB',
    createTime: '2024-01-08',
  },
  {
    id: 4,
    title: '曼达洛人 第三季 The Mandalorian Season 3 (2023)',
    type: 'series',
    category: '科幻 / 冒险 / 动作',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mandalorian%20TV%20series%20poster%20star%20wars%20baby%20yoda&image_size=portrait_4_3',
    description: '赏金猎人丁·贾伦继续他的旅程，保护格洛古并寻找曼达洛人的家园。本季将深入探索曼达洛人的文化和历史。',
    imdbRating: 8.4,
    panType: 'baidu',
    shareUrl: 'https://pan.baidu.com/s/789012',
    shareCode: 'xyz7',
    isValid: true,
    size: '12.5GB',
    createTime: '2024-01-05',
  },
  {
    id: 5,
    title: '隐秘的角落 (2020)',
    type: 'series',
    category: '剧情 / 悬疑 / 犯罪',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Bad%20Kids%20Chinese%20TV%20drama%20poster%20mysterious&image_size=portrait_4_3',
    description: '朱朝阳、严良、普普三个孩子在景区游玩时无意拍摄记录了一次谋杀。他们的冒险由此展开。扑朔迷离的案情，将几个家庭裹挟其中。',
    imdbRating: 8.8,
    panType: 'quark',
    shareUrl: 'https://pan.quark.cn/s/qwerty',
    shareCode: '7890',
    isValid: true,
    size: '8.2GB',
    createTime: '2024-01-03',
  },
]

export default function Home() {
  const [theme, setTheme] = useState<Theme>('modern')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('movie')
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const getThemeClass = () => {
    return `theme-${theme}`
  }

  const copyCode = (id: number, code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${getThemeClass()} bg-[var(--color-background)]`}>
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[var(--color-primary)]">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-[var(--color-text-primary)]">网盘搜索</h1>
            </div>
            
            <div className="flex items-center gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`p-2 rounded-lg transition-all duration-300 hover:opacity-70 ${theme === t.id ? 'ring-2' : ''}`}
                  style={{ 
                    backgroundColor: theme === t.id ? 'var(--color-primary)' : 'var(--color-surface)',
                    color: theme === t.id ? 'white' : 'var(--color-text-primary)',
                    '--tw-ring-color': 'var(--color-primary)'
                  } as React.CSSProperties}
                  title={t.name}
                >
                  {t.icon}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2 text-[var(--color-text-primary)]">搜索网盘资源</h2>
          <p className="text-sm text-[var(--color-text-secondary)]">支持百度网盘、夸克网盘、阿里云盘等多种网盘资源搜索</p>
        </div>

        <div className="relative max-w-3xl mx-auto mb-8">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="搜索影视、音乐、课程、高考资料..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-xl border outline-none transition-all duration-300 focus:ring-2"
                style={{ 
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                  '--tw-ring-color': 'var(--color-primary)'
                } as React.CSSProperties}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-secondary)]" />
            </div>
            <button
              className="px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:opacity-90 bg-[var(--color-primary)] text-white"
            >
              搜索
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${selectedCategory === cat.id ? 'ring-2' : ''}`}
              style={{
                backgroundColor: selectedCategory === cat.id ? 'var(--color-primary)' : 'var(--color-surface)',
                color: selectedCategory === cat.id ? 'white' : 'var(--color-text-primary)',
                borderColor: 'var(--color-border)',
                '--tw-ring-color': 'var(--color-primary)'
              } as React.CSSProperties}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-[var(--color-text-primary)]">热门影视</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {mockResults.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] bg-[var(--color-surface-elevated)] border border-[var(--color-border)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-2 left-2 px-2 py-1 rounded-md text-xs font-medium bg-[var(--color-primary)] text-white">
                    {item.type === 'movie' ? '电影' : item.type === 'series' ? '剧集' : '短剧'}
                  </div>
                  <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-md bg-black/60">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs text-white font-medium">{item.imdbRating}</span>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <h4 className="text-white font-medium text-sm truncate">{item.title}</h4>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {item.category.split(' / ').map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-full text-xs bg-[var(--color-surface)] text-[var(--color-text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-xs mb-3 line-clamp-2 text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
                    <div className="flex items-center gap-1">
                      <HardDrive className="w-3 h-3" />
                      <span>{item.size}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{item.createTime}</span>
                    </div>
                  </div>
                </div>
                
                <div className="px-4 pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 rounded-md bg-[var(--color-surface)] text-[var(--color-text-secondary)]">
                        {item.panType === 'baidu' ? '百度网盘' : item.panType === 'quark' ? '夸克网盘' : '阿里云盘'}
                      </span>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 text-[var(--color-success)]" />
                        <span className="text-xs text-[var(--color-success)]">有效</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => copyCode(item.id, item.shareCode)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 bg-[var(--color-surface)] text-[var(--color-text-primary)] border border-[var(--color-border)]"
                    >
                      {copiedId === item.id ? <CheckCircle className="w-3 h-3 text-[var(--color-success)]" /> : <Copy className="w-3 h-3" />}
                      {copiedId === item.id ? '已复制' : `提取码: ${item.shareCode}`}
                    </button>
                    <a
                      href={item.shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 hover:opacity-90 flex items-center gap-1 bg-[var(--color-primary)] text-white"
                    >
                      打开
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
          <h3 className="text-lg font-semibold mb-4 text-[var(--color-text-primary)]">当前风格: {themes.find(t => t.id === theme)?.name}</h3>
          <p className="text-sm mb-4 text-[var(--color-text-secondary)]">
            {themes.find(t => t.id === theme)?.description}
          </p>
          <div className="flex flex-wrap gap-4">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 border ${theme === t.id ? 'ring-2' : ''}`}
                style={{
                  backgroundColor: theme === t.id ? 'var(--color-primary)' : 'var(--color-surface-elevated)',
                  color: theme === t.id ? 'white' : 'var(--color-text-primary)',
                  borderColor: 'var(--color-border)',
                  '--tw-ring-color': 'var(--color-primary)'
                } as React.CSSProperties}
              >
                {t.icon}
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="mt-12 py-8 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            网盘搜索 - 搜索百度网盘、夸克网盘、阿里云盘等资源
          </p>
          <p className="text-xs mt-2 text-[var(--color-text-secondary)]">
            本站仅提供资源搜索服务，不存储任何资源文件
          </p>
        </div>
      </footer>
    </div>
  )
}
