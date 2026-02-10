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
import WorkflowAnimation from "@/components/WorkflowAnimation";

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
      className="relative min-h-[92vh] flex items-center overflow-hidden -mt-16"
      style={{
        backgroundImage: `url('/image/hero-bg.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* 多层渐变遮罩 */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-primary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />

      {/* 装饰性网格线 */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="container relative z-10 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* 左侧内容 - 占7列 */}
          <div className="lg:col-span-7 space-y-6 animate-fade-in-up">

            {/* 顶部标签 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-medium text-primary">2026 全新升级 · 已有 500+ 学员加入</span>
            </div>

            {/* 主标题 */}
            <div className="space-y-3">
              <h1 className="font-heading text-4xl md:text-6xl lg:text-[72px] font-bold leading-[1.05] tracking-tight whitespace-nowrap">
                <span>AI自动化</span><span className="gradient-text">成长计划</span>
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full" />
            </div>

            {/* 使命宣言 */}
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
              赋能每一位<span className="text-foreground font-semibold">非程序员</span>，构建属于自己的<span className="text-foreground font-semibold">AI工作流</span>与<span className="text-foreground font-semibold">智能体</span>
            </p>

            {/* 核心价值主张 - 紧凑2x2网格 */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: BookOpen, text: "独家n8n体系课程", desc: "8章60+课时，从入门到AI Agent全覆盖" },
                { icon: Users, text: "全年社群陪跑", desc: "知识星球+专属社群，52周持续更新不掉队" },
                { icon: Target, text: "直通商业落地", desc: "不止学会，更能交付──100+真实场景案例库" },
                { icon: Award, text: "双导师护航", desc: "技术+商业双线指导，少走弯路直达结果" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.07] transition-all duration-300 group">
                  <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-colors">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <span className="font-semibold text-sm block">{item.text}</span>
                    <span className="text-xs text-muted-foreground">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA按钮组 */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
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

          {/* 右侧视觉元素 - 占5列，动态Workflow展示 */}
          <div className="hidden lg:flex lg:col-span-5 animate-fade-in-up items-center justify-center" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full">
              {/* 发光背景 */}
              <div className="absolute -inset-6 bg-gradient-to-br from-primary/15 via-secondary/10 to-primary/5 rounded-3xl blur-3xl" />

              {/* 动态Workflow组件 */}
              <WorkflowAnimation />

              {/* 浮动装饰卡片 - 右上角 */}
              <div className="absolute -top-3 -right-3 z-20 px-4 py-2 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 backdrop-blur-md shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-bold text-green-400">500+</span>
                  <span className="text-xs text-green-300/80">学员在线</span>
                </div>
              </div>

              {/* 浮动装饰卡片 - 左下角 */}
              <div className="absolute -bottom-3 -left-3 z-20 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 backdrop-blur-md shadow-lg">
                <div className="flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-orange-400" />
                  <span className="text-sm font-bold text-orange-400">100+</span>
                  <span className="text-xs text-orange-300/80">落地案例</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部渐变过渡 */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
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
    { name: "n8n", logo: "/image/logo-n8n.png" },
    { name: "Docker", logo: "/image/logo-docker.svg" },
    { name: "OpenAI API", logo: "/image/logo-openai.png" },
    { name: "Claude API", logo: "/image/logo-claude.png" },
    { name: "通义千问 API", logo: "/image/logo-qwen.jpg" },
    { name: "DeepSeek API", logo: "/image/logo-deepseek.jpg" },
    { name: "Gemini API", logo: "/image/logo-gemini.svg" }
  ];

  // 下排工具(向左滚动)
  const bottomRowTools = [
    { name: "飞书", logo: "/image/logo-feishu.png" },
    { name: "Gmail", logo: "/image/logo-gmail.ico" },
    { name: "企业微信", logo: "/image/logo-weixin-work.ico" },
    { name: "Webhook", logo: "/image/icon-webhook.png" },
    { name: "维格表", logo: "/image/logo-vika.ico" },
    { name: "Qdrant", logo: "/image/logo-qdrant.jpg" },
    { name: "Supabase", logo: "/image/logo-supabase.jpg" }
  ];

  return (
    <section className="pt-8 pb-16 bg-background overflow-hidden">
      <div className="container">
        <h2 className="text-center text-base md:text-lg font-semibold text-foreground mb-12 tracking-wide">
          系统掌握编排AI到现有业务流程的自动化能力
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
      description: "碎片化学习只能让您模仿Demo，无法应对真实业务中的边界条件、异常处理和多系统集成。"
    },
    {
      number: "02",
      title: "AI工具一堆，不知道怎么串起来",
      description: "ChatGPT、Midjourney、各种API……单个工具您会用，但如何让它们协同工作、形成自动化链条？这才是关键。"
    },
    {
      number: "03",
      title: "想自动化，但不会写代码",
      description: "传统自动化需要Python / JavaScript，但您是业务人员不是程序员。您需要的是可视化的、拖拽式的解决方案。"
    },
    {
      number: "04",
      title: "团队需要降本增效，老板在催您落地",
      description: "领导要看到结果，但您需要一个被验证过的方法论，而不是自己从零摸索索赔半年。60天太长了，您需要捷径。"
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
              您可能正在经历这些
            </h2>
            <p className="text-lg text-muted-foreground">
              如果您对号入座了2条以上，说明您需要一个系统的学习路径，而不是再看一个教程。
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
            <span className="text-sm font-semibold text-primary">找到您的位置</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            您处于哪个阶段?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            不同阶段有不同的学习路径,我们帮您找到最适合的方案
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
        { text: "明星博主精选 + n8n内参", highlight: false },
        { text: "课程问题答疑", highlight: false }
      ],
      cta: "查看详情",
      ctaLink: "/xingqiu",
      highlight: false,
      badge: "早鸟",
      savings: 200,
      icon: BookOpen,
      themeColor: "blue" // 知识星球 - 蓝色系
    },
    {
      name: "n8n AI自动化伴学营",
      tagline: "性价比之选",
      price: 1999,
      period: "",
      originalPrice: 5137,
      description: "8大章节 60+课时",
      subtitle: "从入门到商业落地完整路径",
      features: [
        { text: "n8n AI 自动化完整课程（8 章 60+ 课时）", highlight: true },
        { text: "1年深度1v1答疑", highlight: true },
        { text: "每周干货分享", highlight: false },
        { text: "打卡机制 + 学习节奏 + 作业批改", highlight: false },
        { text: "1年知识星球会员 + 工作流广场", highlight: true },
        { text: "贾维斯 API 500点", highlight: false }
      ],
      cta: "了解详情",
      ctaLink: "/bootcamp",
      highlight: true,
      badge: "热卖中",
      savings: 3138,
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
      subtitle: "60天跑通您的第一个自动化场景",
      features: [
        { text: "需求诊断 + 定制落地方案", highlight: true },
        { text: "定制学习路径 + 方案技术选型", highlight: false },
        { text: "4次1v1辅导 约3小时", highlight: true },
        { text: "60天专属社群 + 周度反馈 + 48h响应", highlight: false },
        { text: "结营后1年运维咨询支持", highlight: false },
        { text: "赠 n8n AI自动化完整课程", highlight: true },
        { text: "赠 知识星球1年会员", highlight: true },
        { text: "赠 贾维斯API 1000点", highlight: true }
      ],
      cta: "立即咨询",
      ctaLink: "/coaching",
      highlight: false,
      badge: "限量招募",
      savings: 10000,
      icon: Rocket,
      themeColor: "purple" // 陪跑营 - 紫色系
    }
  ];

  // 根据主题色获取对应的颜色类
  const getThemeColors = (themeColor: string) => {
    switch (themeColor) {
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
            选择适合您的学习方案
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            从入门到落地,总有一款适合您当前的阶段
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-stretch">
          {products.map((product, index) => {
            const colors = getThemeColors(product.themeColor);
            return (
              <Card
                key={index}
                className={`p-6 bg-card/50 backdrop-blur-sm card-hover relative overflow-hidden group flex flex-col ${product.highlight
                  ? 'lg:scale-[1.03] shadow-2xl border-2 border-primary/40 ring-1 ring-primary/20'
                  : 'border border-border/50'
                  }`}
              >
                {/* 背景装饰 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.highlight
                  ? 'from-primary/10 via-secondary/5 to-transparent'
                  : 'from-primary/5 to-transparent'
                  } opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* 推荐标签 */}
                {product.badge && (
                  <div className="absolute top-3 right-3 z-10">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${product.highlight
                      ? 'bg-gradient-to-r from-primary to-secondary text-background'
                      : `${colors.badgeBg} ${colors.badgeText}`
                      }`}>
                      {product.badge}
                    </div>
                  </div>
                )}

                <div className="relative flex flex-col flex-1">
                  {/* 图标 */}
                  <div className={`w-12 h-12 rounded-xl ${colors.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform mb-4`}>
                    <product.icon className={`w-6 h-6 ${colors.iconText}`} />
                  </div>

                  {/* 产品名称 - 固定高度区域 */}
                  <div className="mb-4 min-h-[120px]">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.tagline}</p>
                    <h3 className="font-heading text-xl font-bold mb-2 leading-tight">
                      {product.name}
                    </h3>
                    <p className={`text-sm font-semibold ${colors.accentText} mb-1`}>
                      {product.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {product.subtitle}
                    </p>
                  </div>

                  {/* 价格 - 固定高度区域 */}
                  <div className="py-4 border-y border-border/50 mb-4 min-h-[130px] flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">原价</span>
                      <span className="text-sm text-muted-foreground line-through">
                        ¥{product.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold">¥</span>
                      <span className="font-mono text-3xl font-bold">
                        {product.price.toLocaleString()}
                      </span>
                      {product.period && <span className="text-muted-foreground text-sm">{product.period}</span>}
                    </div>

                    <div className="mt-1 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">节省</span>
                      <span className={`font-bold ${colors.accentText}`}>
                        ¥{(product.originalPrice - product.price).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* 特性列表 - flex-1 填充剩余空间 */}
                  <ul className="space-y-2.5 flex-1 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${colors.accentText}`} />
                        <span className={`text-sm leading-snug text-foreground ${feature.highlight ? 'font-semibold' : ''}`}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA按钮 - 始终在底部 */}
                  <div className="mt-auto">
                    {product.ctaLink ? (
                      <Link href={product.ctaLink}>
                        <Button
                          className={`w-full group ${product.highlight
                            ? `${colors.buttonGradient} shadow-lg shadow-primary/30`
                            : `${colors.buttonGradient}`
                            }`}
                          size="lg"
                        >
                          {product.cta}
                          <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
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
                </div>
              </Card>
            );
          })}
        </div>


      </div>
    </section>
  );
}

// 成功案例区组件
function SuccessStoriesSection() {
  const cases = [
    {
      title: "个人博主内容生产\"全自动化\"",
      company: "某个人博主",
      result: "每周解放15小时，季度涨粉30%",
      challenge: "客户需要花大量时间进行视频剪辑、文案撰写和多平台上传，耗时耗力。",
      solution: "搭建了一套自动化流程，只需要一个指令，即可自动完成视频生成、包装和全平台上传。",
      outcome: "过去发布一条视频耗时2小时(12个步骤)。现在只需在飞书表格勾选'发布'，AI员工20分钟自动完成全流程。",
      metrics: [
        { label: "耗时缩减", value: "83%" },
        { label: "效率提升", value: "6倍" },
        { label: "涨粉提升", value: "30%" }
      ],
      image: "/image/succesful_case_blog.png"
    },
    {
      title: "机械公司实现\"秒级报价\"",
      company: "某机械公司",
      result: "报价制作时间缩短60%，准确率100%",
      challenge: "销售人员需要手动整理采购清单和物料价格，再制作报价单，过程繁琐且容易出错。",
      solution: "打通了采购清单与报价系统，实现了报价表的自动化生成和发送。",
      outcome: "报价制作时间缩短 60% 以上，准确率100%，大幅提升了客户响应速度。",
      metrics: [
        { label: "制作时间", value: "-60%" },
        { label: "准确率", value: "100%" },
        { label: "响应速度", value: "秒级" }
      ],
      image: "/image/succesful_case_factory.png"
    },
    {
      title: "外贸公司实现\"智能客服\"",
      company: "某外贸公司",
      result: "7*24小时无人值守，准确率95%+",
      challenge: "外贸客户与中国有时差，无法及时响应客户实时的需求。",
      solution: "开发智能Agent-挂载公司内部知识库的智能客服，以符合公司调性的口吻7*24小时拟人化回答。",
      outcome: "实现客户问题快速精准回答，大幅提升了客户问题的响应速度，准确率高达95%以上。",
      metrics: [
        { label: "响应时间", value: "实时" },
        { label: "服务时长", value: "7*24h" },
        { label: "准确率", value: ">95%" }
      ],
      image: "/image/succesful_case_customer.png"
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
              <div className="grid lg:grid-cols-5 gap-8 items-center">
                <div className={`${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} lg:col-span-2`}>
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="rounded-lg shadow-lg border border-primary/10 w-full h-auto object-cover aspect-[4/3]"
                  />
                </div>
                <div className={`space-y-4 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} lg:col-span-3`}>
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
                    <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                      <p><span className="font-bold text-foreground">挑战：</span>{caseItem.challenge}</p>
                      <p><span className="font-bold text-foreground">解决方案：</span>{caseItem.solution}</p>
                      <p><span className="font-bold text-foreground">成果：</span>{caseItem.outcome}</p>
                    </div>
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
          <a href="https://own-jarvis.com/ai_created.html" target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10">
              查看更多案例
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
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
      title: "课程定制 + AI 自动化技术导师",
      avatar: "/image/avatar-alex.png",
      description: "n8n AI 自动化体系课程核心开发者与主讲人。深耕 AI 自动化领域，精通 n8n 平台从基础自动化到 RAG、MCP、Multi-Agent 的全技术栈。擅长将复杂的 AI Agent 架构转化为可视化工作流。",
      color: "blue"
    },
    {
      name: "Michaell",
      title: "商业落地 + SaaS 战略导师",
      avatar: "/image/avatar-jarvis.png",
      description: "资深 SaaS 行业专家，拥有丰富的企业数字化转型与商业化落地经验。擅长从商业视角审视技术方案，确保 AI 自动化不只是“能跑”，而是“能为业务创造真实价值”。",
      color: "fuchsia"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div id="mentor-section" className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-semibold text-primary">双导师陪伴</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            专业导师团队
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            两位导师，从“技术”和“商业”两条线帮您落地
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Alex */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-blue-500/20 card-hover">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/30 to-blue-600/30 flex items-center justify-center border border-blue-500/20 overflow-hidden flex-shrink-0">
                  <img
                    src="/image/avatar-alex.png"
                    alt="Alex"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold">Alex</h3>
                  <p className="text-blue-400 text-sm font-medium">
                    课程定制 + AI 自动化技术导师
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                17年大厂经验，资深架构师，深耕 AI 自动化领域，n8n AI 自动化体系课程核心开发者与主讲人，精通 n8n 平台从基础自动化到 RAG、MCP、Multi-Agent 的全技术栈。
              </p>

              {/* Alex QR Code */}
              <div className="pt-4 border-t border-blue-500/20 flex items-center gap-4">
                <div className="bg-white p-1 rounded-lg">
                  <img src="/image/Alex_QR.png" alt="Alex QR" className="w-20 h-20 object-contain" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">添加微信深入交流</p>
                  <p className="text-xs text-muted-foreground">备注: AI伴学营</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Michaell */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-fuchsia-500/20 card-hover">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src="/image/avatar-jarvis.png"
                  alt="Michaell"
                  className="w-16 h-16 object-contain rounded-xl"
                />
                <div>
                  <h3 className="font-heading text-2xl font-bold">Michaell</h3>
                  <p className="text-fuchsia-400 text-sm font-medium">
                    商业落地 + SaaS 战略导师
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                资深 SaaS 行业专家，拥有丰富的企业数字化转型与商业化落地经验。擅长从商业视角审视技术方案，确保 AI 自动化不只是“能跑”，而是“能为业务创造真实价值”。
              </p>

              {/* Michaell QR Code */}
              <div className="pt-4 border-t border-fuchsia-500/20 flex items-center gap-4">
                <div className="bg-white p-1 rounded-lg">
                  <img src="/image/Jarvis_QR.png" alt="Michaell QR" className="w-20 h-20 object-contain" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">添加微信深入交流</p>
                  <p className="text-xs text-muted-foreground">备注: AI陪跑营</p>
                </div>
              </div>
            </div>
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
            按照您的节奏，逐步升级能力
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
            <p className="text-lg font-medium">
              🎯 <span className="text-foreground">从 Day 1 就动手，注重实践，覆盖关键理论知识，每个阶段都有可交付的成果</span>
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
      answer: "如果您是新手,建议从知识星球开始了解;如果想系统学习,选择n8n AI自动化与智能体训练营;如果有明确业务场景需要落地,直接选择陪跑营。"
    },
    {
      question: "可以中途升级吗?",
      answer: "可以!在30天内已购n8n AI自动化伴学营可全额抵扣升级陪跑营,知识星球会员同样享有专属升级优惠。"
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
            您可能想了解的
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
            onClick={() => document.getElementById('mentor-section')?.scrollIntoView({ behavior: 'smooth' })}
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
            <p className="text-sm text-muted-foreground leading-relaxed pr-32">
              专注于n8n AI自动化教育和企业落地服务,帮助个人和企业提升效率,实现业务自动化。
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">学习方案</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">知识星球</a></li>
              <li><Link href="/bootcamp" className="hover:text-primary transition-colors">n8n AI自动化伴学营</Link></li>
              <li><Link href="/coaching" className="hover:text-primary transition-colors">AI自动化落地陪跑营</Link></li>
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
