/**
 * 知识星球独立介绍页
 * 设计风格:n8n官方风格 (深色主题 + 粉色强调)
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Check, 
  ArrowRight,
  Sparkles,
  Users,
  Rocket,
  BookOpen,
  TrendingUp,
  Zap,
  Target,
  Award,
  Clock,
  MessageCircle,
  Star,
  Play,
  Code2,
  Database,
  Globe,
  FileText,
  Gift,
  AlertCircle
} from "lucide-react";
import { Link } from "wouter";

export default function Xingqiu() {
  return (
    <div className="min-h-screen bg-[#110B22] pt-16">
      {/* Hero区 */}
      <HeroSection />
      
      {/* 痛点诊断区 */}
      <PainPointsSection />
      
      {/* 核心理念区 */}
      <CoreBeliefSection />
      
      {/* 课程内容区 */}
      <CourseContentSection />
      
      {/* 信息差资源区 */}
      <ExclusiveResourcesSection />
      
      {/* 实践分享区 */}
      <PracticeSection />
      
      {/* 社群服务区 */}
      <CommunitySection />
      
      {/* CTA区 */}
      <CTASection />
      
      {/* 页脚 */}
      <Footer />
    </div>
  );
}

// Hero区组件
function HeroSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E123A] via-[#110B22] to-[#110B22]" />
      
      <div className="container relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Logo组合 */}
          <div className="flex justify-center items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#F75B7D] to-[#E13A66] flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl text-[#B0A8C7] font-light">+</span>
            <svg className="h-10" viewBox="0 0 87 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M47.9855 4.8C47.9855 7.45098 45.8365 9.6 43.1855 9.6C40.949 9.6 39.0696 8.0703 38.5368 6H31.8352C30.662 6 29.6607 6.84822 29.4678 8.00544L29.2706 9.18912C29.0832 10.313 28.5147 11.2911 27.7108 12C28.5147 12.7089 29.0832 13.687 29.2706 14.8109L29.4678 15.9946C29.6607 17.1518 30.662 18 31.8352 18H33.7368C34.2696 15.9297 36.149 14.4 38.3855 14.4C41.0365 14.4 43.1855 16.549 43.1855 19.2C43.1855 21.851 41.0365 24 38.3855 24C36.149 24 34.2696 22.4703 33.7368 20.4H31.8352C29.4888 20.4 27.4863 18.7036 27.1005 16.3891L26.9032 15.2054C26.7104 14.0482 25.7091 13.2 24.5359 13.2H22.5782C21.979 15.1681 20.1495 16.6 17.9855 16.6C15.8216 16.6 13.9921 15.1681 13.3929 13.2H10.5782C9.97901 15.1681 8.14949 16.6 5.98554 16.6C3.33458 16.6 1.18555 14.4509 1.18555 11.8C1.18555 9.14904 3.33458 7.00002 5.98554 7.00002C8.29361 7.00002 10.2212 8.62902 10.6812 10.8H13.2899C13.7499 8.62902 15.6775 7.00002 17.9855 7.00002C20.2936 7.00002 22.2212 8.62902 22.6812 10.8H24.5359C25.7091 10.8 26.7104 9.95178 26.9032 8.79456L27.1005 7.61088C27.4863 5.29638 29.4888 3.6 31.8352 3.6H38.5368C39.0696 1.52973 40.949 0 43.1855 0C45.8365 0 47.9855 2.14903 47.9855 4.8Z" fill="#EA4B71"/>
            </svg>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white">
              加入「拥有贾维斯吧」知识星球
            </h1>
            <h2 className="text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-[#F75B7D] to-purple-500 bg-clip-text text-transparent">
              搞定 AI 自动化
            </h2>
          </div>
          
          <div className="space-y-6">
            <p className="text-xl text-[#B0A8C7]">
              您收获的，不止是全网最体系的<br />
              <span className="text-white font-semibold">零基础n8n中文课程</span>
            </p>
            
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-semibold ring-1 ring-[#F75B7D]/40 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#F75B7D] animate-pulse"></span>
                课程上新
              </span>
            </div>
            
            <p className="text-xl text-[#B0A8C7]">
              更是一个<span className="font-bold text-[#F75B7D]">能伴学和跑通业务的实战圈！</span>
            </p>

            {/* 三大核心价值 */}
            <div className="grid md:grid-cols-3 gap-6 pt-8">
              <div className="p-6 rounded-xl bg-[#1E123A] border border-[#F75B7D]/30">
                <div className="text-4xl mb-3">🎉</div>
                <h3 className="text-lg font-bold text-white mb-2">全网独家n8n中文精品课程</h3>
                <p className="text-sm text-[#B0A8C7]">4大模块，25节精品课，从零基础到AI实战</p>
              </div>
              
              <div className="p-6 rounded-xl bg-[#1E123A] border border-[#F75B7D]/30">
                <div className="text-4xl mb-3">💎</div>
                <h3 className="text-lg font-bold text-white mb-2">星友独家·n8n信息差</h3>
                <p className="text-sm text-[#B0A8C7]">官方认证课程、明星博主精选、生产秘籍</p>
              </div>
              
              <div className="p-6 rounded-xl bg-[#1E123A] border border-[#F75B7D]/30">
                <div className="text-4xl mb-3">💬</div>
                <h3 className="text-lg font-bold text-white mb-2">微信群答疑陪伴</h3>
                <p className="text-sm text-[#B0A8C7]">1v1免费咨询，共同成长，拥抱AI红利</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button 
              size="lg" 
              className="text-lg px-8 py-7 bg-[#F75B7D] hover:bg-[#E13A66] shadow-lg shadow-[#F75B7D]/50"
              onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              立即加入
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-7 border-[#3A2F5C] hover:bg-[#1E123A] text-white"
              onClick={() => document.getElementById('course-content')?.scrollIntoView({ behavior: 'smooth' })}
            >
              查看课程
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// 痛点诊断区
function PainPointsSection() {
  const painPoints = [
    {
      title: '想学n8n，但总在"东拼西凑"？',
      description: '缺乏"体系化"课程与社区氛围，陷在各种入门课无法自拔'
    },
    {
      title: "有自动化idea，但不知道如何落地？",
      description: "知道要RAG,多个Agent，但不知道怎么用n8n跑起来，跑稳定"
    },
    {
      title: "Demo都能跑，商用上线各种崩？",
      description: "Eval工程、部署&监控缺乏最佳实践，商用稳定性无法保证"
    }
  ];
  
  return (
    <section className="pb-10 bg-[#110B22]">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            想用n8n搞钱，是不是卡在这了？🤯
          </h3>
          
          <div className="space-y-6">
            {painPoints.map((point, idx) => (
              <div key={idx} className="flex gap-4 p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
                <div className="flex-shrink-0">
                  <span className="text-2xl">❌</span>
                </div>
                <div className="flex-1 space-y-2">
                  <h4 className="text-lg font-bold text-white">{point.title}</h4>
                  <p className="text-[#B0A8C7]">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 核心理念区
function CoreBeliefSection() {
  return (
    <section className="bg-[#110B22]">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="p-8 rounded-xl bg-[#1E123A] border-2 border-[#F75B7D]/30 text-center">
            <p className="text-xl font-bold text-white">
              我们坚信：<br />
              <span className="text-[#F75B7D]">一个人走得快，一群人走得远</span>
            </p>
            <p className="text-base text-[#B0A8C7] mt-4">
              在AI自动化的道路上，<span className="text-white font-semibold">体系化学习</span> + <span className="text-white font-semibold">社区陪伴</span> + <span className="text-white font-semibold">实战落地</span>，<br />
              让每一位星友都能真正掌握n8n，用AI为自己创造价值
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 课程内容区
function CourseContentSection() {
  const modules = [
    {
      icon: "🩵",
      title: "模块一：n8n 快速入门",
      count: "5课",
      goal: "AI Agent趋势认知，快速上手n8n，搭建第一个 Agent",
      topics: ["AI Agent趋势认知", "n8n平台优势&生态", "n8n免费体验", "n8n界面讲解", "首个 Agent 搭建"],
      suitable: "适合：零基础或转入自动化的同学"
    },
    {
      icon: "🧰",
      title: "模块二：n8n 私有化部署",
      count: "6课",
      goal: "自有环境稳定运行n8n，数据可控；掌握本地+云端部署",
      topics: ["5种部署方式", "本地 NPX 安装", "本地 Docker", "VPS 云部署", "阿里云国际", "阿里云国内"],
      suitable: "本地全免费，能否商业交付n8n的分水岭",
      highlight: true
    },
    {
      icon: "🧩",
      title: "模块三：n8n 核心筑基",
      count: "9课",
      goal: "n8n工作流搭建的最底层逻辑，掌握26个常用节点",
      topics: ["n8n节点全景", "触发与动作节点", "1种数据结构与9种数据操作", "逻辑判断", "循环流程", "HTTP节点", "Webhook反向API", "本地文件操作", "状态监控与错误处理"],
      suitable: "奠定坚实的工作流搭建，轻松应对80%以上业务需求",
      highlight: true
    },
    {
      icon: "🤖",
      title: "模块四：n8n × AI 实战",
      count: "5课",
      goal: "将 LLM 融入工作流，完成 RAG 与多 Agent 协作",
      topics: ["AI 新闻卡片", "法律 RAG 机器人", "多 Agent 研究型 Agent", "WhatsApp 客服机器人"],
      suitable: "用AI赋能自动化，解锁更多商业场景"
    }
  ];
  
  return (
    <section id="course-content" className="py-20 bg-[#110B22]">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-white mb-4">
            🎉 全网独家n8n中文精品课程
          </h3>
          <p className="text-center text-[#B0A8C7] mb-12">
            打磨数月，面向零基础，带你从"了解"n8n到"掌握"自动化技能<br />
            <span className="text-[#F75B7D] font-bold">4</span>大模块，<span className="text-[#F75B7D] font-bold">25</span>节精品课，总计<span className="text-[#F75B7D] font-bold">4.5小时</span>纯干货教程
          </p>
          
          <div className="space-y-6">
            {modules.map((module, idx) => (
              <div key={idx} className={`p-6 rounded-xl border ${module.highlight ? 'bg-[#1E123A] border-[#F75B7D]/30' : 'bg-[#1E123A] border-[#3A2F5C]'}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{module.icon}</span>
                  <h4 className="text-xl font-bold text-white">{module.title}</h4>
                  <span className="text-[#F75B7D] font-semibold">（{module.count}）</span>
                </div>
                <p className="text-[#B0A8C7] mb-4">🎯 {module.goal}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {module.topics.map((topic, tidx) => (
                    <span key={tidx} className="px-3 py-1 rounded-full bg-white/5 border border-[#3A2F5C] text-xs text-[#B0A8C7]">
                      {module.highlight && tidx > 0 && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F75B7D] animate-pulse mr-1"></span>}
                      {topic}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-[#B0A8C7]">💡 {module.suitable}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
            <p className="text-lg font-bold text-white mb-3">📈 目标：从「知道 n8n」进化为「精通n8n和自动化」</p>
            <ul className="space-y-2 text-[#B0A8C7]">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#F75B7D] flex-shrink-0 mt-0.5" />
                <span>体系化：入门 → 独立部署 → 核心筑基 → AI 实战</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#F75B7D] flex-shrink-0 mt-0.5" />
                <span>零基础：穿插JSON，API，Webhook等必须IT知识点</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#F75B7D] flex-shrink-0 mt-0.5" />
                <span>实战化:以解决问题的工作流搭建为目标，大量实战案例</span>
              </li>
            </ul>
            <p className="mt-4 text-white font-semibold">📅 课程已全面上线，老学员免费升级！</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 信息差资源区
function ExclusiveResourcesSection() {
  return (
    <section className="pb-20 bg-[#110B22]">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-white mb-4">
            💎 星友独家·n8n信息差
          </h3>
          
          {/* 官方认证徽章展示 */}
          <div className="flex justify-center gap-6 mb-12">
            <div className="text-center">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/RyxVtoHVLEVzMoSI.png" 
                alt="n8n官方认证 Level 1" 
                className="w-24 h-24 mx-auto mb-2 object-contain"
              />
              <p className="text-sm text-[#B0A8C7]">官方认证 L1</p>
            </div>
            <div className="text-center">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/xVXWQzsbjKWItUEd.png" 
                alt="n8n官方认证 Level 2" 
                className="w-24 h-24 mx-auto mb-2 object-contain"
              />
              <p className="text-sm text-[#B0A8C7]">官方认证 L2</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
              <h4 className="text-lg font-bold text-white mb-2">📜 独家·官方认证课程 Level 1/2</h4>
              <p className="text-sm text-[#B0A8C7]">🎯 获取认证速通，平滑入门，官方认可的专业能力</p>
            </div>
            
            <div className="p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
              <h4 className="text-lg font-bold text-white mb-2">🎬 独家·明星博主油管精选（中英双语）</h4>
              <p className="text-sm text-[#B0A8C7]">🎯 轻松学习全球最火n8n教学视频，语言无障碍</p>
            </div>
            
            <div className="p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
              <h4 className="text-lg font-bold text-white mb-2">🚀 独家·官方最新硬核干货</h4>
              <p className="text-sm text-[#B0A8C7]">🎯 中文图文教程，助力AI智能体和自动化进阶</p>
              <p className="text-sm text-[#B0A8C7]">🤖 RAG, Agentic RAG, 多Agent...</p>
            </div>
            
            <div className="p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
              <h4 className="text-lg font-bold text-white mb-2">🤫 独家·n8n内参&生产秘籍</h4>
              <p className="text-sm text-[#B0A8C7]">🎯 官方下场，面向生产的开发落地经验</p>
              <p className="text-sm text-[#B0A8C7]">🚀 企业版本特性，企业级应用案例</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 实践分享区
function PracticeSection() {
  return (
    <section className="bg-[#110B22]">
      <div className="container">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
            <h4 className="text-xl font-bold text-white mb-4">✅ 使用国内生态的n8n实践分享(持续刷新...)</h4>
            <p className="text-[#B0A8C7] mb-4">官方文档没有的"骚操作"，帮你用灵巧的方式解决复杂问题。</p>
            <ul className="space-y-2 text-[#B0A8C7] list-decimal list-inside">
              <li>n8n部署环境、生产环境都该用什么方案？</li>
              <li>Sora2生成多段UGC广告，如何保证人物形象一致？</li>
              <li>AI客服智能体接入Minimax音色，复刻老板声音？</li>
              <li>如何用n8n实现SEO自动化，实时追踪关键词排名</li>
            </ul>
            <h5 className="text-lg font-bold text-white mt-6">✅ 贾维斯播客，n8n业务实战经验分享</h5>
          </div>
        </div>
      </div>
    </section>
  );
}

// 社群服务区
function CommunitySection() {
  return (
    <section className="pt-5 pb-20 bg-[#110B22]">
      <div className="container">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="p-6 rounded-xl bg-[#1E123A] border border-[#3A2F5C]">
            <h4 className="text-xl font-bold text-white mb-3">🎯 共同成长，拥抱AI红利的星球</h4>
            <p className="text-[#B0A8C7] mb-4">欢迎您在星球发帖提问，沉淀经验，帮助他人</p>
            <h5 className="text-lg font-bold text-white mb-2">🆘 有真实业务 / 落地场景？</h5>
            <p className="text-[#B0A8C7]">我们愿意倾听您的声音，并提供每人1次的免费1v1咨询服务</p>
          </div>
          
          <div className="p-6 rounded-xl bg-[#1E123A] border-2 border-[#F75B7D]">
            <h4 className="text-xl font-bold text-[#F75B7D] mb-2">🎁 [福利] 企业合作折扣卡</h4>
            <p className="text-[#B0A8C7]">加入即获得n8n企业级合作首月10%折扣卡。</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA区
function CTASection() {
  return (
    <section id="cta-section" className="pb-24 bg-[#110B22]">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="p-8 rounded-2xl bg-[#1E123A] border-2 border-[#F75B7D]/30">
            <h3 className="text-4xl font-bold text-center text-white mb-8">
              🚀 立即上车，抢早鸟票！
            </h3>
            
            <div className="text-center space-y-4 mb-8">
              <p className="text-lg text-[#B0A8C7]">
                星球原价: <span className="line-through">¥588 / 年</span>
              </p>
              <p className="text-white font-semibold">
                扫码领券立减: - ¥200
              </p>
              
              <p className="text-2xl font-bold text-white">🔥 早鸟到手价 🔥</p>
              <div className="flex items-end justify-center gap-2">
                <span className="text-6xl font-extrabold text-[#F75B7D]">¥388</span>
                <span className="text-2xl font-bold text-white">/ 年</span>
              </div>
              
              <div className="inline-block px-6 py-2 rounded-full bg-[#F75B7D]/10 border border-[#F75B7D] text-[#F75B7D] font-bold">
                <Gift className="inline w-5 h-5 mr-2" />
                领券再进入，确保优惠
              </div>
              
              <div className="space-y-2 pt-4">
                <p className="font-bold text-[#F75B7D] animate-pulse">
                  ⚠️ 早鸟票，还剩30张！！
                </p>
                <p className="font-bold text-[#F75B7D] animate-pulse">
                  ⚠️ 每达成100成员，少优惠 50 元！
                </p>
                <p className="font-bold text-[#F75B7D] animate-pulse">
                  ⚠️ 目前已经有220+人加入「拥有贾维斯吧」n8n中国区知识星球！！
                </p>
              </div>
            </div>
            
            {/* 知识星球二维码 */}
            <div className="mb-8">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HtdCyaWBzNBSbeJY.png" 
                alt="知识星球二维码" 
                className="w-full max-w-xs mx-auto rounded-xl shadow-lg"
              />
            </div>
            
            <Button 
              size="lg" 
              className="w-full text-xl font-bold py-8 bg-[#F75B7D] hover:bg-[#E13A66] shadow-lg shadow-[#F75B7D]/50"
            >
              <Rocket className="mr-2 w-6 h-6" />
              立即扫码，领券上车
            </Button>
            
            <div className="mt-6 p-4 rounded-xl bg-[#110B22] border border-[#3A2F5C]">
              <h4 className="font-bold text-center mb-3 text-white">👉 扫码流程 (切记！)</h4>
              <ol className="list-decimal list-inside space-y-2 text-[#B0A8C7]">
                <li>长按扫码，先领 <strong className="text-white">¥200</strong> 优惠券</li>
                <li>领券后，再点击「加入星球」</li>
                <li>系统自动抵扣，最终支付 <strong className="text-white">¥388</strong>！</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 页脚
function Footer() {
  return (
    <footer className="py-12 bg-[#110B22] border-t border-[#3A2F5C]">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-4">
            <div className="flex justify-center gap-6">
              <Link href="/" className="text-[#B0A8C7] hover:text-white transition-colors">
                首页
              </Link>
              <Link href="/bootcamp" className="text-[#B0A8C7] hover:text-white transition-colors">
                伴学营
              </Link>
              <Link href="/coaching" className="text-[#B0A8C7] hover:text-white transition-colors">
                陪跑营
              </Link>
            </div>
            <p className="text-[#B0A8C7] text-sm">
              © 2026 拥有贾维斯吧 | AI自动化成长计划
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
