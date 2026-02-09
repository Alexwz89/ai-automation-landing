/**
 * 设计风格:橙色主题 - n8n AI自动化 | 智能体训练营
 * - 橙色+琥珀色主色调,突出性价比和系统学习
 */
/**
 * 设计风格:科技精英主义 (Tech Elitism)
 * n8n AI自动化n8n AI自动化 | 智能体训练营详情页
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Check, 
  ArrowRight,
  Sparkles,
  BookOpen,
  Users,
  Calendar,
  TrendingUp,
  Award,
  MessageCircle,
  Code2,
  Database,
  Zap,
  Globe,
  Layers,
  GitBranch,
  ShoppingCart,
  ChevronDown
} from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function BootcampPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero区 */}
      <HeroSection />
      
      {/* 痛点共鸣区 */}
      <PainPointsSection />
      
      {/* 课程内容区 */}
      <CurriculumSection />
      
      {/* 服务体系区 */}
      <ServiceSection />
      
      {/* 学员成果区 */}
      <StudentWorksSection />
      
      {/* 价值拆解区 */}
      <PricingSection />
      
      {/* CTA区 */}
      <CTASection />
      
      {/* FAQ区 */}
      <FAQSection />
      
      {/* 页脚 */}
      <Footer />
    </div>
  );
}

// Hero区组件
function HeroSection() {
  return (
    <section 
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-1_1770466847000_na1fn_aGVyby1iZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTFfMTc3MDQ2Njg0NzAwMF9uYTFmbl9hR1Z5YnkxaVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JYKSknnnpXcGyR3MUb8C92WRCfSfEnjZnfm7mxDuHwNrMkDmzfY3soKv1OjsSi7PAfYK67wfToG00akxtxO57poBAFoVY2xm~kjAEnU-ZmOj6OQU7ODZ2OcahFS8ER-DbVCNB4QYDgfyTij~m7tWDOC36lg1btEqDZgFKkw85uSdo6KpPdpfVj6wo~XBZ-7tE488SaprrKHbuUYAOdzdnxpaw5QTwVJ1whzU4-aDNi-HQPc0VCJLDJn1BABLMeYsTeMmulR~DCC2KW9kRiCZOXUNDAy3eifKIuhxEbcPpI5te7x0SXMFmty6razzcDueU-FQfeux~8DSbsSI090XaQ__')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* 渐变遮罩 */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
      
      {/* 返回按钮 */}
      <Link href="/">
        <button className="absolute top-8 left-8 z-20 flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 backdrop-blur-sm border border-orange-500/20 hover:bg-card/70 transition-colors">
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span className="text-sm">返回首页</span>
        </button>
      </Link>
      
      <div className="container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧文字内容 */}
          <div className="space-y-8 animate-fade-in-up">
            {/* 品牌标识 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-orange-500/20">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium">拥有贾维斯吧</span>
            </div>
            
            {/* 主标题 */}
            <h1 className="font-heading text-5xl lg:text-7xl font-bold leading-tight">
              <span className="block">n8n AI自动化</span>
              <span className="block gradient-text">n8n AI自动化 | 智能体训练营</span>
            </h1>
            
            {/* 副标题 */}
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl">
              8大章节 · 70+节课 · 20+小时
              <br />
              从入门到商业落地的完整路径
            </p>
            
            {/* 核心卖点 */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-orange-400" />
                <span className="font-medium">完整课程体系</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-orange-400" />
                <span className="font-medium">50+工作流模板</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-orange-400" />
                <span className="font-medium">1年陪伴式学习</span>
              </div>
            </div>
            
            {/* CTA按钮 */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-7 bg-gradient-to-r from-primary to-amber-600 hover:from-primary/90 hover:to-amber-600/90 shadow-lg shadow-primary/30"
                onClick={() => document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                立即报名
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-7"
                onClick={() => document.getElementById('curriculum-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                查看课程
              </Button>
            </div>
            
            {/* 限时优惠提示 */}
            <div className="inline-block p-4 rounded-xl bg-primary/10 border border-orange-500/20">
              <p className="text-sm font-semibold text-orange-400">
                🔥 限时5折优惠 · 原价¥3999 · 现价¥1999
              </p>
            </div>
          </div>
          
          {/* 右侧数据展示 */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
              <div className="text-4xl font-bold gradient-text mb-2">70+</div>
              <div className="text-sm text-muted-foreground">节精品课程</div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
              <div className="text-4xl font-bold gradient-text mb-2">20+</div>
              <div className="text-sm text-muted-foreground">小时内容</div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-sm text-muted-foreground">工作流模板</div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
              <div className="text-4xl font-bold gradient-text mb-2">1年</div>
              <div className="text-sm text-muted-foreground">陪伴式学习</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// 痛点共鸣区
function PainPointsSection() {
  const painPoints = [
    {
      title: "想学AI自动化,但不知从何下手?",
      description: "网上教程碎片化,缺乏体系,学完还是不会用"
    },
    {
      title: "买了很多课,但总是学不完?",
      description: "缺乏陪伴和督促,遇到问题无人解答,最终放弃"
    },
    {
      title: "学了理论,但不知如何落地?",
      description: "缺少真实案例和实战经验,无法应用到实际业务"
    }
  ];
  
  return (
    <section className="py-20 bg-card/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl font-bold mb-4">
            你是否也有这些困扰?
          </h2>
          <p className="text-xl text-muted-foreground">
            我们深知学习AI自动化的痛点
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {painPoints.map((point, idx) => (
            <Card key={idx} className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
              <h3 className="text-lg font-bold mb-3">{point.title}</h3>
              <p className="text-sm text-muted-foreground">{point.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// 课程内容区
function CurriculumSection() {
  const [expandedChapter, setExpandedChapter] = useState<number | null>(null);
  
  const chapters = [
    {
      number: 1,
      title: "AI Agent趋势认知",
      lessons: 4,
      icon: Sparkles,
      color: "from-blue-500 to-cyan-500",
      topics: ["AI Agent概念与行业趋势", "n8n平台优势与生态", "n8n免费体验与界面讲解", "搭建第一个AI Agent"],
      goal: "建立AI Agent认知,快速上手n8n平台"
    },
    {
      number: 2,
      title: "n8n私有化部署",
      lessons: 6,
      icon: Database,
      color: "from-purple-500 to-pink-500",
      topics: ["5种部署方式对比", "本地NPX安装", "本地Docker部署", "VPS云端部署", "阿里云国际部署", "阿里云国内部署"],
      goal: "掌握多种部署方案,实现数据可控的私有化环境"
    },
    {
      number: 3,
      title: "n8n核心筑基",
      lessons: 11,
      icon: Code2,
      color: "from-green-500 to-emerald-500",
      topics: ["26个常用节点", "数据结构与操作", "逻辑判断与循环", "HTTP请求与API调用", "Webhook反向API", "本地文件操作", "运行状态监控"],
      goal: "打牢工作流搭建基础,应对80%业务需求",
      highlight: true
    },
    {
      number: 4,
      title: "AI自动化工作流",
      lessons: 9,
      icon: Zap,
      color: "from-orange-500 to-red-500",
      topics: ["LLM融入工作流", "每日AI新闻卡片", "多模态PDF/图片提取", "视频双语字幕生成", "LLM成本控制"],
      goal: "将LLM和多模态AI融入自动化工作流"
    },
    {
      number: 5,
      title: "AI Agent关键技术",
      lessons: 12,
      icon: Layers,
      color: "from-indigo-500 to-purple-500",
      topics: ["向量数据库入门", "RAG原理与实战", "电影推荐机器人", "法律知识库Chatbot", "RAG评测体系", "永久记忆Agent"],
      goal: "掌握RAG、向量数据库与长期记忆技术",
      highlight: true
    },
    {
      number: 6,
      title: "MCP协议与工具集成",
      lessons: 7,
      icon: GitBranch,
      color: "from-teal-500 to-green-500",
      topics: ["MCP核心概念", "旅游小助手Agent", "Claude调用MCP", "搭建MCP服务器", "Gmail Agent实战"],
      goal: "掌握MCP协议,构建可复用工具库"
    },
    {
      number: 7,
      title: "Multi-Agent协作",
      lessons: 4,
      icon: Users,
      color: "from-pink-500 to-rose-500",
      topics: ["Multi-Agent协作原理", "n8n vs LangGraph", "Research Agent实战", "AI首席资讯官系统"],
      goal: "掌握多智能体协作架构与实战"
    },
    {
      number: 8,
      title: "商业落地实战",
      lessons: 6,
      icon: ShoppingCart,
      color: "from-amber-500 to-orange-500",
      topics: ["WhatsApp对接", "7×24销售Agent", "多模态聊天机器人", "网站嵌入式Chatbot", "Apify主动获客"],
      goal: "掌握商业场景落地与生态对接",
      highlight: true
    }
  ];
  
  return (
    <section id="curriculum-section" className="py-24 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-orange-500/20 mb-4">
            <span className="text-sm font-semibold text-orange-400">完整课程体系</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            8大章节 · 从入门到落地
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            体系化学习路径,循序渐进掌握n8n和AI自动化
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto space-y-4">
          {chapters.map((chapter) => (
            <Card 
              key={chapter.number}
              className={`overflow-hidden transition-all duration-300 ${
                chapter.highlight ? 'border-primary/40 shadow-lg' : 'border-orange-500/20'
              } ${expandedChapter === chapter.number ? 'bg-card' : 'bg-card/50'}`}
            >
              <button
                onClick={() => setExpandedChapter(expandedChapter === chapter.number ? null : chapter.number)}
                className="w-full p-6 flex items-center gap-4 hover:bg-card/80 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${chapter.color} flex items-center justify-center flex-shrink-0`}>
                  <chapter.icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-semibold text-muted-foreground">第{chapter.number}章</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-orange-400">{chapter.lessons}节课</span>
                    {chapter.highlight && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gradient-to-r from-primary to-amber-600 text-white font-bold">重点</span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{chapter.title}</h3>
                  <p className="text-sm text-muted-foreground">{chapter.goal}</p>
                </div>
                
                <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${expandedChapter === chapter.number ? 'rotate-180' : ''}`} />
              </button>
              
              {expandedChapter === chapter.number && (
                <div className="px-6 pb-6 border-t border-border/50">
                  <div className="pt-4 space-y-2">
                    <p className="text-sm font-semibold text-muted-foreground mb-3">课程内容:</p>
                    <div className="grid md:grid-cols-2 gap-2">
                      {chapter.topics.map((topic, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Card className="inline-block p-6 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border-orange-500/30">
            <p className="text-lg font-bold mb-2">📦 配套资源</p>
            <p className="text-sm text-muted-foreground">
              50+工作流模板 · 永久访问 · 持续更新
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 服务体系区
function ServiceSection() {
  const services = [
    {
      icon: BookOpen,
      title: "完整课程体系",
      description: "8大章节70+节课,从入门到商业落地",
      features: ["永久访问", "持续更新", "50+模板"]
    },
    {
      icon: Users,
      title: "1年陪伴式学习",
      description: "不只是卖课,更是陪你学会",
      features: ["社群答疑", "周度作业点评", "学习进度跟踪"]
    },
    {
      icon: MessageCircle,
      title: "实战案例拆解",
      description: "真实商业场景,手把手教你落地",
      features: ["WhatsApp客服", "网站Chatbot", "主动获客系统"]
    },
    {
      icon: Award,
      title: "结业认证",
      description: "完成学习获得官方结业证书",
      features: ["能力认证", "作品展示", "就业推荐"]
    }
  ];
  
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold mb-4">
            全方位服务体系
          </h2>
          <p className="text-xl text-muted-foreground">
            不只是课程,更是完整的学习解决方案
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <Card key={idx} className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20 hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-orange-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// 学员成果区
function StudentWorksSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold mb-4">
            学员成果展示
          </h2>
          <p className="text-xl text-muted-foreground">
            真实学员的落地案例
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-lg font-bold mb-2">WhatsApp销售机器人</h3>
            <p className="text-sm text-muted-foreground mb-4">
              某电商公司,7×24小时自动回复客户咨询,转化率提升40%
            </p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-orange-400">WhatsApp</span>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-orange-400">RAG</span>
            </div>
          </Card>
          
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-lg font-bold mb-2">数据分析自动化</h3>
            <p className="text-sm text-muted-foreground mb-4">
              某咨询公司,自动抓取数据生成分析报告,效率提升5倍
            </p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-orange-400">Apify</span>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-orange-400">LLM</span>
            </div>
          </Card>
          
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-lg font-bold mb-2">智能客服系统</h3>
            <p className="text-sm text-muted-foreground mb-4">
              某SaaS公司,网站嵌入式AI客服,客服成本降低60%
            </p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-orange-400">Chatbot</span>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-orange-400">Multi-Agent</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 价值拆解区
function PricingSection() {
  return (
    <section id="pricing-section" className="py-24 bg-card/30">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-bold mb-4">
              超值定价
            </h2>
            <p className="text-xl text-muted-foreground">
              限时5折优惠,先到先得
            </p>
          </div>
          
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/40 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8">
              {/* 左侧价格 */}
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">原价</p>
                  <p className="text-2xl text-muted-foreground line-through">¥3,999</p>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground mb-2">限时优惠价</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-bold gradient-text">¥1,999</span>
                  </div>
                  <p className="text-sm text-orange-400 font-semibold mt-2">
                    🔥 节省 ¥2,000
                  </p>
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full text-lg py-7 bg-gradient-to-r from-primary to-amber-600 hover:from-primary/90 hover:to-amber-600/90 shadow-lg shadow-primary/30"
                >
                  立即报名
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  支持微信/支付宝支付 · 7天无理由退款
                </p>
              </div>
              
              {/* 右侧价值拆解 */}
              <div className="space-y-4">
                <p className="font-semibold mb-4">你将获得:</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">8大章节70+节课(永久)</p>
                      <p className="text-xs text-muted-foreground">价值¥2,999</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">50+工作流模板</p>
                      <p className="text-xs text-muted-foreground">价值¥999</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">1年社群答疑+作业点评</p>
                      <p className="text-xs text-muted-foreground">价值¥1,999</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">结业证书</p>
                      <p className="text-xs text-muted-foreground">价值¥299</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm font-semibold">
                    总价值: <span className="text-orange-400">¥6,296</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    现在报名仅需 ¥1,999,超值!
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// CTA区
function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold">
            准备好开始学习了吗?
          </h2>
          <p className="text-xl text-muted-foreground">
            加入n8n AI自动化 | 智能体训练营,开启你的AI自动化之旅
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-7 bg-gradient-to-r from-primary to-amber-600 hover:from-primary/90 hover:to-amber-600/90 shadow-lg shadow-primary/30"
            >
              立即报名 ¥1,999
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-7"
            >
              咨询客服
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            💡 报名后可全额抵扣升级陪跑营
          </p>
        </div>
      </div>
    </section>
  );
}

// FAQ区
function FAQSection() {
  const faqs = [
    {
      q: "课程适合零基础学员吗?",
      a: "完全适合!课程从AI Agent基础概念开始,循序渐进,即使没有编程基础也能学会。"
    },
    {
      q: "课程是录播还是直播?",
      a: "课程为高质量录播视频,可以随时随地学习。同时提供1年社群答疑和周度作业点评。"
    },
    {
      q: "学完能达到什么水平?",
      a: "能够独立搭建AI自动化工作流,掌握RAG、Multi-Agent等核心技术,并能应用到实际业务场景。"
    },
    {
      q: "支持退款吗?",
      a: "支持7天无理由退款。如果课程不符合你的预期,可以在购买后7天内申请全额退款。"
    }
  ];
  
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            常见问题
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="p-6 bg-card/50 backdrop-blur-sm border-orange-500/20">
                <h3 className="text-lg font-bold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 页脚
function Footer() {
  return (
    <footer className="py-12 bg-card/30 border-t border-border/50">
      <div className="container">
        <div className="text-center space-y-4">
          <div className="flex justify-center gap-6">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              首页
            </Link>
            <Link href="/xingqiu" className="text-muted-foreground hover:text-foreground transition-colors">
              知识星球
            </Link>
            <Link href="/coaching" className="text-muted-foreground hover:text-foreground transition-colors">
              陪跑营
            </Link>
          </div>
          <p className="text-muted-foreground text-sm">
            © 2026 拥有贾维斯吧 | AI自动化成长计划
          </p>
        </div>
      </div>
    </footer>
  );
}
