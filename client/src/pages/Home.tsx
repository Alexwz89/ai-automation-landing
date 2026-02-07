/**
 * 设计风格:科技精英主义 (Tech Elitism)
 * 三档产品总页面 - AI自动化成长计划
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
  Crown,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero区 */}
      <HeroSection />
      
      {/* 用户画像区 */}
      <UserPersonaSection />
      
      {/* 三档产品对比区 */}
      <ProductComparisonSection />
      
      {/* 为什么选择我们 */}
      <WhyUsSection />
      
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
      
      <div className="container relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* 品牌标识 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">拥有贾维斯吧</span>
          </div>
          
          {/* 主标题 */}
          <h1 className="font-heading text-5xl lg:text-7xl font-bold leading-tight">
            <span className="block">AI自动化</span>
            <span className="block gradient-text">成长计划</span>
          </h1>
          
          {/* 副标题 */}
          <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto">
            从零基础入门到业务落地,我们为不同阶段的你
            <br />
            准备了三种学习方案
          </p>
          
          {/* 核心价值主张 */}
          <div className="flex flex-wrap justify-center gap-8 pt-4">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-lg">n8n AI自动化专家</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-lg">100+企业落地经验</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-lg">双导师陪伴成长</span>
            </div>
          </div>
          
          {/* CTA按钮 */}
          <div className="pt-8">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 animate-pulse-glow"
              onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              查看学习方案
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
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
      title: "AI自动化新手",
      description: "想了解AI自动化能做什么,但还没有明确的业务场景",
      recommendation: "知识星球",
      color: "text-accent"
    },
    {
      icon: TrendingUp,
      title: "技能提升者",
      description: "想系统学习n8n和AI工具,为未来业务做准备",
      recommendation: "伴学营",
      color: "text-primary"
    },
    {
      icon: Rocket,
      title: "业务落地者",
      description: "有明确的业务场景,需要专业指导快速落地",
      recommendation: "陪跑营",
      color: "text-secondary"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            你处于哪个阶段?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            不同阶段有不同的学习路径,找到最适合你的方案
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {personas.map((persona, index) => (
            <Card 
              key={index}
              className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 card-hover text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <persona.icon className={`w-8 h-8 ${persona.color}`} />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">
                {persona.title}
              </h3>
              <p className="text-muted-foreground mb-4 min-h-[60px]">
                {persona.description}
              </p>
              <div className="pt-4 border-t border-border/50">
                <p className="text-sm text-muted-foreground">推荐方案</p>
                <p className={`font-semibold text-lg ${persona.color}`}>
                  {persona.recommendation}
                </p>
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
      description: "日常资讯 + 轻量问答,了解AI自动化的第一站",
      features: [
        "每日AI自动化资讯",
        "n8n工作流案例分享",
        "社群轻量问答",
        "工具使用技巧",
        "行业动态追踪"
      ],
      cta: "加入星球",
      ctaAction: () => {
        alert('请扫描二维码加入知识星球\n(需要提供真实二维码)');
      },
      highlight: false,
      badge: null
    },
    {
      name: "n8n AI自动化伴学营",
      tagline: "性价比之选",
      price: 1999,
      period: "",
      originalPrice: 2999,
      description: "系统课程 + 1年社群答疑,全面掌握n8n和AI自动化",
      features: [
        "完整n8n课程体系(永久访问)",
        "AI Agent开发实战",
        "50+真实案例拆解",
        "1年社群答疑支持",
        "周度作业点评",
        "结业证书"
      ],
      cta: "了解详情",
      ctaLink: "/bootcamp",
      highlight: false,
      badge: "限时优惠"
    },
    {
      name: "AI自动化落地陪跑营",
      tagline: "深度陪跑",
      price: 9800,
      period: "",
      originalPrice: 19800,
      seedPrice: 7800,
      description: "1v1定制 + 业务落地,60天跑通你的第一个自动化场景",
      features: [
        "1v1需求诊断 + 定制方案",
        "4次关键节点辅导(共3小时)",
        "60天全程社群答疑",
        "周度进度反馈",
        "包含伴学营全部内容",
        "结营验收 + 迭代指南"
      ],
      cta: "立即咨询",
      ctaLink: "/coaching",
      highlight: true,
      badge: "最受欢迎"
    }
  ];
  
  return (
    <section id="products-section" className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            选择适合你的学习方案
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            三种方案,三种深度,总有一款适合你
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-start">
          {products.map((product, index) => (
            <Card 
              key={index}
              className={`p-8 bg-card/50 backdrop-blur-sm border-primary/20 card-hover relative ${
                product.highlight ? 'lg:scale-110 lg:shadow-2xl glow-purple' : ''
              }`}
            >
              {/* 推荐标签 */}
              {product.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className={`px-4 py-1 rounded-full text-sm font-bold ${
                    product.highlight 
                      ? 'bg-gradient-to-r from-secondary to-accent text-background' 
                      : 'bg-accent text-background'
                  }`}>
                    {product.badge}
                  </div>
                </div>
              )}
              
              <div className="space-y-6">
                {/* 产品名称 */}
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">{product.tagline}</p>
                  <h3 className="font-heading text-2xl font-bold mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground min-h-[48px]">
                    {product.description}
                  </p>
                </div>
                
                {/* 价格 */}
                <div className="text-center py-6 border-y border-border/50">
                  {product.originalPrice && (
                    <p className="text-muted-foreground line-through text-sm mb-1">
                      原价 ¥{product.originalPrice.toLocaleString()}
                    </p>
                  )}
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-2xl font-bold">¥</span>
                    <span className="font-mono text-5xl font-bold text-accent">
                      {product.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground">{product.period}</span>
                  </div>
                  {product.seedPrice && (
                    <p className="text-primary text-sm mt-2 font-medium">
                      种子学员价 ¥{product.seedPrice.toLocaleString()} (仅剩3名额)
                    </p>
                  )}
                </div>
                
                {/* 功能列表 */}
                <div className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* CTA按钮 */}
                <div className="pt-4">
                  {product.ctaLink ? (
                    <Link href={product.ctaLink}>
                      <Button 
                        className={`w-full ${
                          product.highlight 
                            ? 'bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-background font-bold' 
                            : 'bg-primary hover:bg-primary/90'
                        }`}
                        size="lg"
                      >
                        {product.cta}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Button 
                      className="w-full"
                      variant="outline"
                      size="lg"
                      onClick={product.ctaAction}
                    >
                      {product.cta}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* 升级路径提示 */}
        <div className="text-center mt-12">
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30">
            <p className="text-lg font-medium mb-2">
              💡 灵活升级,费用可抵扣
            </p>
            <p className="text-sm text-muted-foreground">
              星球 → 伴学营 → 陪跑营,已付费用全额抵扣升级差价
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 为什么选择我们区组件
function WhyUsSection() {
  const reasons = [
    {
      icon: Users,
      title: "双导师陪伴",
      description: "Alex + Michael,5年+实战经验,100+企业落地案例"
    },
    {
      icon: Crown,
      title: "n8n深度专家",
      description: "国内最早一批n8n实践者,深度参与社区贡献"
    },
    {
      icon: Rocket,
      title: "业务导向",
      description: "不只教工具,更注重业务场景落地和ROI"
    },
    {
      icon: TrendingUp,
      title: "持续迭代",
      description: "课程内容每月更新,紧跟AI技术发展前沿"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            为什么选择我们?
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 card-hover text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <reason.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {reason.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// 页脚组件
function Footer() {
  return (
    <footer className="py-12 border-t border-border/50 bg-card/30">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="font-heading text-xl font-bold mb-2">拥有贾维斯吧</div>
            <p className="text-sm text-muted-foreground">
              AI自动化成长计划 · 从入门到落地的完整路径
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground mb-2">
              还有疑问?
            </p>
            <button 
              className="text-sm text-primary hover:underline"
              onClick={() => {
                alert('请添加导师微信咨询\n(需要提供真实微信二维码)');
              }}
            >
              联系导师咨询 →
            </button>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2025 拥有贾维斯吧. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
