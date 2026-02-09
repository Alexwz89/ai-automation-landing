/**
 * 设计风格:高端SaaS产品 (Premium SaaS)
 * 三档产品总页面 - AI自动化成长计划
 * 设计理念:丰富视觉层次、高内容密度、强交互动效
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
  ChevronRight,
  Play,
  Blocks,
  Brain,
  Network,
  Briefcase,
  ChevronDown,
  CircleCheck,
  Code2,
  Database,
  Globe,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useState, useEffect } from "react";

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero区 */}
      <HeroSection />
      
      {/* 工具平台展示区 */}
      <ToolsPlatformSection />
      
      {/* 痛点诊断区 */}
      <PainPointsDiagnosisSection />
      
      {/* 学习路径区 */}
      <LearningPathSection />
      
      {/* 三档产品对比区 */}
      <ProductComparisonSection />
      
      {/* 成功案例区 */}
      <SuccessStoriesSection />
      
      {/* 导师介绍区 */}
      <MentorsSection />
      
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
      className="relative min-h-[90vh] flex items-center overflow-hidden -mt-16"
      style={{
        backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-1_1770466847000_na1fn_aGVyby1iZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTFfMTc3MDQ2Njg0NzAwMF9uYTFmbl9hR1Z5YnkxaVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JYKSknnnpXcGyR3MUb8C92WRCfSfEnjZnfm7mxDuHwNrMkDmzfY3soKv1OjsSi7PAfYK67wfToG00akxtxO57poBAFoVY2xm~kjAEnU-ZmOj6OQU7ODZ2OcahFS8ER-DbVCNB4QYDgfyTij~m7tWDOC36lg1btEqDZgFKkw85uSdo6KpPdpfVj6wo~XBZ-7tE488SaprrKHbuUYAOdzdnxpaw5QTwVJ1whzU4-aDNi-HQPc0VCJLDJn1BABLMeYsTeMmulR~DCC2KW9kRiCZOXUNDAy3eifKIuhxEbcPpI5te7x0SXMFmty6razzcDueU-FQfeux~8DSbsSI090XaQ__')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* 多层渐变遮罩 */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      
      <div className="container relative z-10 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧内容 */}
          <div className="space-y-8 animate-fade-in-up">
            {/* 品牌标识 */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-md border border-primary/30">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HknKZtPXdompqjPa.png" 
                alt="JARVIS" 
                className="w-5 h-5 object-contain animate-pulse"
              />
              <span className="text-sm font-semibold tracking-wide">拥有贾维斯吧</span>
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            </div>
            
            {/* 主标题 */}
            <div className="space-y-4">
              <h1 className="font-heading text-6xl lg:text-7xl font-bold leading-[1.1]">
                <span className="block">AI自动化</span>
                <span className="block gradient-text">成长计划</span>
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full" />
            </div>
            
            {/* 使命宣言 */}
            <div className="px-6 py-4 rounded-xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/20 backdrop-blur-sm">
              <p className="text-lg lg:text-xl font-medium text-foreground leading-relaxed">
                <span className="text-primary font-semibold">我们的使命：</span>
                赋能每一位非程序员，构建属于自己的AI工作流与智能体
              </p>
            </div>
            
            {/* 副标题 */}
            <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
              从<span className="text-foreground font-semibold">零基础入门</span>到<span className="text-foreground font-semibold">业务落地</span>,
              <br />
              我们为不同阶段的你准备了<span className="text-primary font-semibold">三种学习方案</span>
            </p>
            
            {/* 核心价值主张 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                { icon: Users, text: "双导师陪伴" },
                { icon: Target, text: "100+落地案例" },
                { icon: Zap, text: "n8n专家团队" },
                { icon: Award, text: "结业认证" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
            
            {/* CTA按钮组 */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button 
                size="lg" 
                className="text-lg px-8 py-7 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/50 group"
                onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                查看学习方案
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-7 border-primary/30 hover:bg-primary/10 backdrop-blur-sm"
                onClick={() => document.getElementById('success-stories')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Play className="mr-2 w-5 h-5" />
                查看成功案例
              </Button>
            </div>
          </div>
          
          {/* 右侧视觉元素 */}
          <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-2xl blur-3xl" />
              <img 
                src="https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-2_1770466842000_na1fn_YXV0b21hdGlvbi13b3JrZmxvdw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTJfMTc3MDQ2Njg0MjAwMF9uYTFmbl9ZWFYwYjIxaGRHbHZiaTEzYjNKclpteHZkdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RjZXw0gL~8OCGz4MBJeaP6D0geYChCC~jxCr4z9VRy4EEAJ8zPMq5NhCsw~kfPfJL3DlPmCbpIRXskRmEPBhZkF-~dorOYe-ex2eHmXV0IH93A9Y2wedfaiN0mVY8XQfREntbulzdS7dY9Dn~lKKy6bxPncyW03Zcu0y-7sxh9R8T3W0t6SRDl3pBB57p6qf-LkXRQ2GXEu0NyWosNCW2eRAtPyHICP1bXUzysqKpcRpCT~iEym2cLR5PVs3xKJIcqLlyiT8MGnEJY4I2up1cQ2ZB0Hg2954QRY90Z9EMtcRucUcLLOlGABmvN7Cgunf48lDQmu3b9WIfv5oDgqYAw__"
                alt="n8n Workflow"
                className="relative rounded-2xl shadow-2xl border border-primary/20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 数据展示区组件
function StatsSection() {
  const [counts, setCounts] = useState({ students: 0, cases: 0, satisfaction: 0 });
  
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    
    const targets = { students: 500, cases: 100, satisfaction: 98 };
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounts({
        students: Math.floor(targets.students * progress),
        cases: Math.floor(targets.cases * progress),
        satisfaction: Math.floor(targets.satisfaction * progress)
      });
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, interval);
    
    return () => clearInterval(timer);
  }, []);
  
  const stats = [
    { label: "累计学员", value: counts.students, suffix: "+", icon: Users },
    { label: "落地案例", value: counts.cases, suffix: "+", icon: Target },
    { label: "满意度", value: counts.satisfaction, suffix: "%", icon: Star }
  ];
  
  return (
    <section className="py-16 bg-gradient-to-b from-background to-card/50 border-y border-primary/10">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="font-mono text-5xl font-bold gradient-text">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 工具平台展示区组件 - 双排走马灯动画
function ToolsPlatformSection() {
  // 上排工具(向右滚动)
  const topRowTools = [
    { name: "n8n", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/zGiaYQNoSuufrbeg.png" },
    { name: "Docker", logo: "https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png" },
    { name: "OpenAI API", logo: "https://cdn.oaistatic.com/_next/static/media/apple-touch-icon.59f2e898.png" },
    { name: "Claude API", logo: "https://claude.ai/images/claude_app_icon.png" },
    { name: "通义千问 API", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/SzxQdTWmzVlpCkGE.jpg" },
    { name: "DeepSeek API", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/ECVGguryOtAXQQpv.jpg" },
    { name: "Gemini API", logo: "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg" }
  ];

  // 下排工具(向左滚动)
  const bottomRowTools = [
    { name: "飞书", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/nZEZXwwJZtCedWYl.png" },
    { name: "Gmail", logo: "https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico" },
    { name: "企业微信", logo: "https://work.weixin.qq.com/favicon.ico" },
    { name: "Webhook", logo: "https://cdn-icons-png.flaticon.com/512/2165/2165004.png" },
    { name: "维格表", logo: "https://vika.cn/favicon.ico" },
    { name: "Qdrant", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/sliENeIfaMiPUAXe.jpg" },
    { name: "Supabase", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/CeHLdUPNoEozTrzm.jpg" }
  ];

  return (
    <section className="py-16 bg-background overflow-hidden">
      <div className="container">
        <h2 className="text-center text-base md:text-lg font-semibold text-foreground mb-12 tracking-wide">
          系统掌握把AI编排到生产系统的自动化构建能力
        </h2>
      </div>
      
      {/* 双排走马灯 */}
      <div className="space-y-6">
        {/* 上排 - 向右滚动 */}
        <div className="relative">
          <div className="flex gap-6 animate-scroll-right">
            {[...topRowTools, ...topRowTools, ...topRowTools, ...topRowTools].map((tool, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-28 px-4 py-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm flex flex-col items-center justify-center gap-2 hover:scale-105 hover:border-primary/50 transition-all duration-300"
              >
                <img 
                  src={tool.logo} 
                  alt={tool.name}
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="%236366f1" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2"/%3E%3Cpath d="M9 9h6v6H9z"/%3E%3C/svg%3E';
                  }}
                />
                <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 下排 - 向左滚动 */}
        <div className="relative">
          <div className="flex gap-6 animate-scroll-left">
            {[...bottomRowTools, ...bottomRowTools, ...bottomRowTools, ...bottomRowTools].map((tool, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-28 px-4 py-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm flex flex-col items-center justify-center gap-2 hover:scale-105 hover:border-primary/50 transition-all duration-300"
              >
                <img 
                  src={tool.logo} 
                  alt={tool.name}
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="%2310b981" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2"/%3E%3Cpath d="M9 9h6v6H9z"/%3E%3C/svg%3E';
                  }}
                />
                <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 痛点诊断区组件
function PainPointsDiagnosisSection() {
  const painPoints = [
    {
      number: "01",
      title: "看了100个教程，还是搭不出自己的流程",
      description: "碎片化学习只能让你模仿Demo，无法应对真实业务中的边界条件、异常处理和多系统集成。"
    },
    {
      number: "02",
      title: "AI工具一堆，不知道怎么串起来",
      description: "ChatGPT、Midjourney、各种API……单个工具你会用，但如何让它们协同工作、形成自动化链条？这才是关键。"
    },
    {
      number: "03",
      title: "想自动化，但不会写代码",
      description: "传统自动化需要Python / JavaScript，但你是业务人员不是程序员。你需要的是可视化的、拖拽式的解决方案。"
    },
    {
      number: "04",
      title: "团队需要降本增效，老板在催你落地",
      description: "领导要看到结果，但你需要一个被验证过的方法论，而不是自己从零摸索索赔半年。60天太长了，你需要捷径。"
    }
  ];

  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* 标题 */}
          <div className="space-y-4">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-xs font-semibold text-primary tracking-wide">痛点诊断</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold">
              你可能正在经历这些
            </h2>
            <p className="text-lg text-muted-foreground">
              如果你对号入座了2条以上，说明你需要一个系统的学习路径，而不是再看一个教程。
            </p>
          </div>

          {/* 痛点卡片网格 */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {painPoints.map((point, index) => (
              <Card 
                key={index}
                className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="text-5xl font-bold text-primary/20 font-mono group-hover:text-primary/40 transition-colors">
                      {point.number}
                    </div>
                    <div className="flex-1 space-y-3">
                      <h3 className="font-heading text-xl font-bold leading-tight">
                        {point.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 用户画像区组件
function UserPersonaSection() {
  const personas = [
    {
      icon: BookOpen,
      title: "新手",
      stage: "探索",
      pain: "教程散，没人带，易放弃",
      need: "清晰路径 + 有人答疑",
      color: "from-accent/20 to-accent/5"
    },
    {
      icon: TrendingUp,
      title: "进阶",
      stage: "学习",
      pain: "n8n搭AI Agent没系统教程",
      need: "完整的知识体系",
      color: "from-primary/20 to-primary/5"
    },
    {
      icon: Rocket,
      title: "落地",
      stage: "实战",
      pain: "有场景没经验，不想自己摸索",
      need: "懂行的外脑陪跑",
      color: "from-secondary/20 to-secondary/5"
    }
  ];
  
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-semibold text-primary">找到你的位置</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            你处于哪个阶段?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            不同阶段有不同的学习路径,我们帮你找到最适合的方案
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {personas.map((persona, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 card-hover group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${persona.color} rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                    <persona.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {persona.stage}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-heading text-2xl font-bold">
                    {persona.title}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2">痛点</p>
                    <p className="text-sm text-foreground leading-relaxed">
                      {persona.pain}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2">需要</p>
                    <p className="text-sm text-primary leading-relaxed font-medium">
                      {persona.need}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// 三档产品对比区组件
function ProductComparisonSection() {
  const products = [
    {
      name: "知识星球",
      tagline: "入门体验",
      price: 388,
      period: "/年",
      originalPrice: 588,
      description: "全网最体系的n8n中文课程",
      subtitle: "搭建n8n自动化 与 AI Agent",
      features: [
        { text: "4大模块25节精品课(4.5小时)", highlight: true },
        { text: "官方认证课程 Level 1/2", highlight: true },
        { text: "明星博主油管精选(中英双语)", highlight: false },
        { text: "n8n内参&生产秘籍", highlight: false },
        { text: "国内生态n8n实践分享", highlight: false },
        { text: "贾维斯播客业务实战经验", highlight: false },
        { text: "每人1次免费1v1咨询", highlight: false }
      ],
      cta: "查看详情",
      ctaLink: "/xingqiu",
      highlight: false,
      badge: "早鸟价",
      icon: BookOpen,
      themeColor: "blue" // 知识星球 - 蓝色系
    },
    {
      name: "n8n AI自动化与智能体训练营",
      tagline: "性价比之选",
      price: 1999,
      period: "",
      originalPrice: 3999,
      description: "8大章节70+节课(20+小时)",
      subtitle: "从入门到商业落地完整路径",
      features: [
        { text: "完整n8n课程体系(永久访问)", highlight: true },
        { text: "RAG+Multi-Agent+MCP实战", highlight: true },
        { text: "50+工作流模板", highlight: true },
        { text: "WhatsApp/网站商业落地案例", highlight: false },
        { text: "1年社群答疑+周度作业点评", highlight: false },
        { text: "结业证书", highlight: false }
      ],
      cta: "了解详情",
      ctaLink: "/bootcamp",
      highlight: false,
      badge: "限时5折",
      icon: TrendingUp,
      themeColor: "orange" // n8n AI自动化与智能体训练营 - 橙色系
    },
    {
      name: "AI自动化落地陪跑营",
      tagline: "深度陪跑",
      price: 9800,
      period: "",
      originalPrice: 19800,
      seedPrice: 7800,
      description: "1v1定制 + 业务落地",
      subtitle: "60天跑通你的第一个自动化场景",
      features: [
        { text: "1v1需求诊断 + 定制方案", highlight: true },
        { text: "4次关键节点辅导(3小时)", highlight: true },
        { text: "60天全程社群答疑", highlight: false },
        { text: "周度进度反馈", highlight: false },
        { text: "包含n8n AI自动化与智能体训练营全部内容", highlight: true },
        { text: "结营验收 + 迭代指南", highlight: false }
      ],
      cta: "立即咨询",
      ctaLink: "/coaching",
      highlight: true,
      badge: "最受欢迎",
      icon: Rocket,
      themeColor: "purple" // 陪跑营 - 紫色系
    }
  ];

  // 根据主题色获取对应的颜色类
  const getThemeColors = (themeColor: string) => {
    switch(themeColor) {
      case "blue":
        return {
          iconBg: "bg-blue-500/20",
          iconText: "text-blue-400",
          accentText: "text-blue-400",
          accentBg: "bg-blue-500/10",
          accentBorder: "border-blue-500/20",
          gradientFrom: "from-blue-500/10",
          gradientTo: "to-blue-600/5",
          badgeBg: "bg-blue-500/20",
          badgeText: "text-blue-300",
          buttonGradient: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
        };
      case "orange":
        return {
          iconBg: "bg-orange-500/20",
          iconText: "text-orange-400",
          accentText: "text-orange-400",
          accentBg: "bg-orange-500/10",
          accentBorder: "border-orange-500/20",
          gradientFrom: "from-orange-500/10",
          gradientTo: "to-orange-600/5",
          badgeBg: "bg-orange-500/20",
          badgeText: "text-orange-300",
          buttonGradient: "bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700"
        };
      case "purple":
        return {
          iconBg: "bg-purple-500/20",
          iconText: "text-purple-400",
          accentText: "text-purple-400",
          accentBg: "bg-purple-500/10",
          accentBorder: "border-purple-500/20",
          gradientFrom: "from-purple-500/10",
          gradientTo: "to-fuchsia-600/5",
          badgeBg: "bg-purple-500/20",
          badgeText: "text-purple-300",
          buttonGradient: "bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:from-purple-600 hover:to-fuchsia-700"
        };
      default:
        return {
          iconBg: "bg-primary/20",
          iconText: "text-primary",
          accentText: "text-primary",
          accentBg: "bg-primary/10",
          accentBorder: "border-primary/20",
          gradientFrom: "from-primary/10",
          gradientTo: "to-secondary/5",
          badgeBg: "bg-primary/20",
          badgeText: "text-primary",
          buttonGradient: "bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
        };
    }
  };
  
  return (
    <section id="products-section" className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-semibold text-primary">三种方案 · 三种深度</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            选择适合你的学习方案
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            从入门到落地,总有一款适合你当前的阶段
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-start">
          {products.map((product, index) => {
            const colors = getThemeColors(product.themeColor);
            return (
            <Card 
              key={index}
              className={`p-8 bg-card/50 backdrop-blur-sm border-primary/20 card-hover relative overflow-hidden group ${
                product.highlight ? 'lg:scale-105 shadow-2xl border-primary/40' : ''
              }`}
            >
              {/* 背景装饰 */}
              <div className={`absolute inset-0 bg-gradient-to-br ${
                product.highlight 
                  ? 'from-primary/10 via-secondary/5 to-transparent' 
                  : 'from-primary/5 to-transparent'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* 推荐标签 */}
              {product.badge && (
                <div className="absolute -top-3 -right-3">
                  <div className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-lg ${
                    product.highlight 
                      ? 'bg-gradient-to-r from-primary to-secondary text-background animate-pulse-glow' 
                      : 'bg-accent text-background'
                  }`}>
                    {product.badge}
                  </div>
                </div>
              )}
              
              <div className="relative space-y-6">
                {/* 图标 */}
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <product.icon className="w-6 h-6 text-primary" />
                </div>
                
                {/* 产品名称 */}
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{product.tagline}</p>
                  <h3 className="font-heading text-2xl font-bold mb-2 leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-sm font-semibold text-primary mb-1">
                    {product.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {product.subtitle}
                  </p>
                </div>
                
                {/* 价格 */}
                <div className="py-6 border-y border-border/50">
                  {product.originalPrice && (
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">原价</span>
                      <span className="text-sm text-muted-foreground line-through">
                        ¥{product.originalPrice.toLocaleString()}
                      </span>
                    </div>
                  )}
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold">¥</span>
                    <span className="font-mono text-4xl font-bold">
                      {product.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground text-sm">{product.period}</span>
                  </div>
                  {product.seedPrice && (
                    <div className="mt-3 p-2 rounded-lg bg-primary/10 border border-primary/20">
                      <p className="text-xs text-primary font-medium">
                        🎯 种子学员价: <span className="font-bold">¥{product.seedPrice.toLocaleString()}</span>
                      </p>
                    </div>
                  )}
                  {product.originalPrice && (
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">节省</span>
                      <span className="font-bold text-accent">
                        ¥{(product.originalPrice - product.price).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* 特性列表 */}
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        feature.highlight ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                      <span className={`text-sm ${
                        feature.highlight ? 'font-semibold text-foreground' : 'text-muted-foreground'
                      }`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA按钮 */}
                {product.ctaLink ? (
                  <Link href={product.ctaLink}>
                    <Button 
                      className={`w-full group ${
                        product.highlight 
                          ? 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg shadow-primary/30' 
                          : 'bg-primary hover:bg-primary/90'
                      }`}
                      size="lg"
                    >
                      {product.cta}
                      <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                ) : ('ctaAction' in product && typeof product.ctaAction === 'function') ? (
                  <Button 
                    className="w-full"
                    variant="outline"
                    size="lg"
                    onClick={product.ctaAction as () => void}
                  >
                    {product.cta}
                  </Button>
                ) : (
                  <Button 
                    className="w-full"
                    variant="outline"
                    size="lg"
                    disabled
                  >
                    {product.cta}
                  </Button>
                )}
              </div>
            </Card>
            );
          })}
        </div>
        
        {/* 底部提示 */}
        <div className="text-center mt-12">
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
            <p className="text-sm text-muted-foreground mb-2">
              💡 <span className="font-semibold text-foreground">灵活升级</span>
            </p>
            <p className="text-xs text-muted-foreground max-w-md">
              已购n8n AI自动化与智能体训练营可全额抵扣升级陪跑营 · 星球会员享专属优惠价
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 成功案例区组件
function SuccessStoriesSection() {
  const cases = [
    {
      title: "电商客服自动化",
      company: "某跨境电商公司",
      result: "客服响应速度提升5倍,成本降低60%",
      description: "通过n8n + GPT-4搭建智能客服系统,自动处理80%的常见问题,人工客服专注复杂咨询。",
      metrics: [
        { label: "响应时间", value: "< 30秒" },
        { label: "处理率", value: "80%" },
        { label: "成本节省", value: "60%" }
      ],
      image: "https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-3_1770466842000_na1fn_c3VjY2Vzcy1kYXNoYm9hcmQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTNfMTc3MDQ2Njg0MjAwMF9uYTFmbl9jM1ZqWTJWemN5MWtZWE5vWW05aGNtUS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Vc~lLb2Iy1KvlGqTr-lhxLTRpxiU9VvQVU4yPQFJJjgwxBNlNpFNt0Ey7Oa8Oy1Xv3VJYuKqLBWvhHhkMJhTKUPLwdqRLvUb0Jv6YGqGdNUEqe9aVGMKRW~xWO1CjhJuqBOsELU7wvqtHCDYdMXDJmjzXjNe6Wt0t9Ew-aN5vFvpvxCEMvWKFiX7wnDcjHvdBxZWYcMQdxJdvr9mfPPVlWQbNnOGMJfzuq6sCwqXPMrQW0f3~KgKGOUPpHMxQOL4VJzKwQxfXxvJWqYqgqpCDQZFxoLjJe~9yjKGQPyWvLh~Kw__"
    },
    {
      title: "内容生产自动化",
      company: "某自媒体工作室",
      result: "内容产出效率提升3倍,覆盖10+平台",
      description: "搭建AI内容生产流水线,从选题、撰写、配图到多平台分发,全流程自动化。",
      metrics: [
        { label: "日产文章", value: "15篇" },
        { label: "覆盖平台", value: "10+" },
        { label: "效率提升", value: "3倍" }
      ],
      image: "https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-2_1770466842000_na1fn_YXV0b21hdGlvbi13b3JrZmxvdw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTJfMTc3MDQ2Njg0MjAwMF9uYTFmbl9ZWFYwYjIxaGRHbHZiaTEzYjNKclpteHZkdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RjZXw0gL~8OCGz4MBJeaP6D0geYChCC~jxCr4z9VRy4EEAJ8zPMq5NhCsw~kfPfJL3DlPmCbpIRXskRmEPBhZkF-~dorOYe-ex2eHmXV0IH93A9Y2wedfaiN0mVY8XQfREntbulzdS7dY9Dn~lKKy6bxPncyW03Zcu0y-7sxh9R8T3W0t6SRDl3pBB57p6qf-LkXRQ2GXEu0NyWosNCW2eRAtPyHICP1bXUzysqKpcRpCT~iEym2cLR5PVs3xKJIcqLlyiT8MGnEJY4I2up1cQ2ZB0Hg2954QRY90Z9EMtcRucUcLLOlGABmvN7Cgunf48lDQmu3b9WIfv5oDgqYAw__"
    }
  ];
  
  return (
    <section id="success-stories" className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-semibold text-primary">真实案例 · 实战验证</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            他们已经成功落地
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            100+企业和个人通过我们的陪跑营实现了AI自动化落地
          </p>
        </div>
        
        <div className="space-y-8 max-w-5xl mx-auto">
          {cases.map((caseItem, index) => (
            <Card key={index} className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 card-hover">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className={index % 2 === 0 ? 'order-1' : 'order-2'}>
                  <img 
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="rounded-lg shadow-lg border border-primary/10"
                  />
                </div>
                <div className={`space-y-4 ${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                  <div>
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                      {caseItem.company}
                    </div>
                    <h3 className="font-heading text-2xl font-bold mb-2">
                      {caseItem.title}
                    </h3>
                    <p className="text-lg font-semibold text-accent mb-3">
                      {caseItem.result}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseItem.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    {caseItem.metrics.map((metric, idx) => (
                      <div key={idx} className="text-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                        <div className="font-mono text-xl font-bold text-primary mb-1">
                          {metric.value}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/coaching">
            <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10">
              查看更多案例
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// 导师介绍区组件
function MentorsSection() {
  const mentors = [
    {
      name: "Alex",
      title: "n8n自动化专家",
      avatar: "👨‍💻",
      expertise: ["n8n架构设计", "AI Agent开发", "企业级部署"],
      experience: "5年自动化经验,服务50+企业客户",
      highlight: "擅长将复杂业务流程转化为自动化方案"
    },
    {
      name: "Michael",
      title: "AI应用架构师",
      avatar: "👨‍🔬",
      expertise: ["LLM应用开发", "RAG系统", "多模型协作"],
      experience: "AI领域3年实战,20+AI产品落地经验",
      highlight: "精通各类AI模型的实际应用场景"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-semibold text-primary">双导师陪伴</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            专业导师团队
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            n8n专家 + AI架构师,为你提供全方位指导
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {mentors.map((mentor, index) => (
            <Card key={index} className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 card-hover">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl flex-shrink-0">
                    {mentor.avatar}
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold mb-1">
                      {mentor.name}
                    </h3>
                    <p className="text-primary font-medium mb-2">
                      {mentor.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {mentor.experience}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground">
                    专业领域:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm text-muted-foreground italic">
                    "{mentor.highlight}"
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
            <p className="text-sm font-medium mb-1">
              📚 导师简介占位
            </p>
            <p className="text-xs text-muted-foreground">
              请提供真实的导师照片和详细简介
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 学习路径区组件 - 紧凑卡片式布局
function LearningPathSection() {
  const milestones = [
    {
      icon: Blocks,
      number: "01",
      title: "基础建设",
      subtitle: "工具能力 + AI认知启蒙",
      tag: "知识星球",
      color: "blue" as const,
      gradient: "from-blue-500 to-cyan-400",
      highlights: [
        "n8n工作流搭建",
        "API对接与调试",
        "LLM核心概念",
        "Prompt工程"
      ],
      output: "搭建3-5个自动化流程"
    },
    {
      icon: Brain,
      number: "02",
      title: "AI能力深化",
      subtitle: "从调用API到构建Agent",
      tag: "n8n AI自动化与智能体训练营",
      color: "orange" as const,
      gradient: "from-orange-500 to-amber-400",
      highlights: [
        "主流模型选型",
        "RAG知识库系统",
        "Agent架构设计",
        "MCP协议应用"
      ],
      output: "搭建1-2个完整AI Agent"
    },
    {
      icon: Network,
      number: "03",
      title: "生态集成",
      subtitle: "打通真实业务系统",
      tag: "社群信息差",
      color: "emerald" as const,
      gradient: "from-emerald-500 to-teal-400",
      highlights: [
        "SaaS平台对接",
        "数据库直连",
        "事件驱动架构",
        "生产级部署"
      ],
      output: "完成2-3个跨系统集成"
    },
    {
      icon: Briefcase,
      number: "04",
      title: "商业交付",
      subtitle: "技术能力到商业方案",
      tag: "陪跑营",
      color: "purple" as const,
      gradient: "from-purple-500 to-fuchsia-400",
      highlights: [
        "需求分析拆解",
        "项目全流程交付",
        "文档与培训",
        "商业模式设计"
      ],
      output: "完成1-2个付费项目"
    }
  ];

  const colorMap = {
    blue: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      text: "text-blue-400",
      dot: "bg-blue-500",
      tagBg: "bg-blue-500/15",
      hover: "hover:border-blue-500/50 hover:shadow-blue-500/20"
    },
    orange: {
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
      text: "text-orange-400",
      dot: "bg-orange-500",
      tagBg: "bg-orange-500/15",
      hover: "hover:border-orange-500/50 hover:shadow-orange-500/20"
    },
    emerald: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      text: "text-emerald-400",
      dot: "bg-emerald-500",
      tagBg: "bg-emerald-500/15",
      hover: "hover:border-emerald-500/50 hover:shadow-emerald-500/20"
    },
    purple: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/30",
      text: "text-purple-400",
      dot: "bg-purple-500",
      tagBg: "bg-purple-500/15",
      hover: "hover:border-purple-500/50 hover:shadow-purple-500/20"
    }
  };

  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-semibold text-primary">学习路径</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            四步进阶，从入门到商业交付
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            按照你的节奏，逐步升级能力
          </p>
        </div>

        {/* 紧凑卡片网格 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {milestones.map((m, index) => {
            const Icon = m.icon;
            const colors = colorMap[m.color];
            return (
              <Card
                key={index}
                className={`relative p-6 bg-card/50 backdrop-blur-sm border ${colors.border} ${colors.hover} transition-all duration-300 group overflow-hidden`}
              >
                {/* 背景渐变 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${m.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* 序号角标 */}
                <div className={`absolute -top-3 -right-3 w-12 h-12 rounded-full ${colors.dot} flex items-center justify-center shadow-lg`}>
                  <span className="text-white font-bold text-sm">{m.number}</span>
                </div>

                <div className="relative space-y-4">
                  {/* 图标 */}
                  <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>

                  {/* 标题 */}
                  <div>
                    <h3 className="font-heading text-xl font-bold mb-1">
                      {m.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {m.subtitle}
                    </p>
                  </div>

                  {/* 标签 */}
                  <div className={`inline-block px-3 py-1 rounded-full ${colors.tagBg} ${colors.text} text-xs font-medium`}>
                    {m.tag}
                  </div>

                  {/* 核心能力 */}
                  <ul className="space-y-2">
                    {m.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className={`w-1 h-1 rounded-full ${colors.dot} mt-2 flex-shrink-0`} />
                        <span className="text-sm text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* 产出 */}
                  <div className={`pt-4 border-t ${colors.border}`}>
                    <p className="text-xs font-medium text-foreground mb-1">
                      实战产出
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {m.output}
                    </p>
                  </div>
                </div>

                {/* 连接箭头 - 仅在非最后一个卡片显示 */}
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className={`w-4 h-4 ${colors.text}`} />
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* 底部总结 */}
        <div className="mt-12 text-center">
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
            <p className="text-sm font-medium mb-2">
              🎯 <span className="text-foreground">从Day 1就开始动手实践</span>
            </p>
            <p className="text-xs text-muted-foreground max-w-2xl">
              M1基础建设→知识星球 · M2 AI能力深化→n8n AI自动化与智能体训练营 · M3生态集成→社群信息差 · M4商业交付→陪跑营
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}


// FAQ区组件
function FAQSection() {
  const faqs = [
    {
      question: "我应该选择哪个方案?",
      answer: "如果你是新手,建议从知识星球开始了解;如果想系统学习,选择n8n AI自动化与智能体训练营;如果有明确业务场景需要落地,直接选择陪跑营。"
    },
    {
      question: "可以中途升级吗?",
      answer: "可以!已购n8n AI自动化与智能体训练营可全额抵扣升级陪跑营,知识星球会员享有专属升级优惠。"
    },
    {
      question: "零基础能学会吗?",
      answer: "完全可以!n8n AI自动化与智能体训练营和陪跑营都包含基础课程,从零开始教学,配合社群答疑和导师指导,零基础也能掌握。"
    },
    {
      question: "学完能达到什么水平?",
      answer: "n8n AI自动化与智能体训练营学员能独立搭建中等复杂度的自动化流程;陪跑营学员能落地真实业务场景,并具备持续迭代的能力。"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-semibold text-primary">常见问题</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            你可能想了解的
          </h2>
        </div>
        
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
          {faqs.map((faq, index) => (
            <Card key={index} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 card-hover">
              <h3 className="font-heading text-lg font-semibold mb-3 flex items-start gap-2">
                <MessageCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                {faq.question}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">还有其他问题?</p>
          <Button 
            variant="outline" 
            className="border-primary/30 hover:bg-primary/10"
            onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            联系我们咨询
            <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

// 页脚组件
function Footer() {
  return (
    <footer className="py-16 border-t border-border/50 bg-card/50">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-heading text-xl font-bold">拥有贾维斯吧</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              专注于n8n AI自动化教育和企业落地服务,帮助个人和企业提升效率,实现业务自动化。
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">学习方案</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">知识星球</a></li>
              <li><Link href="/bootcamp" className="hover:text-primary transition-colors">n8n AI自动化与智能体训练营</Link></li>
              <li><Link href="/coaching" className="hover:text-primary transition-colors">陪跑营</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">联系我们</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>微信咨询: (待提供)</li>
              <li>邮箱: (待提供)</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2025 拥有贾维斯吧. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
