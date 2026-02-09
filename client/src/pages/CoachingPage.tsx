/**
 * 设计风格:科技精英主义 (Tech Elitism) - 紫色主题
 * - 紫色+品红色主色调,突出深度陪跑的高端定位
 * - 非对称布局,卡片悬浮系统
 * - Space Grotesk(标题) + Inter(正文) + JetBrains Mono(数字)
 * - 渐变网格背景,发光效果,动态数字动画
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Check, 
  Clock, 
  FileText, 
  Wrench, 
  Trophy,
  ArrowRight,
  Sparkles,
  Target,
  Zap,
  Users
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero区 */}
      <HeroSection />
      
      {/* 痛点共鸣区 */}
      <PainPointsSection />
      
      {/* 解决方案区 - 60天陪跑流程 */}
      <SolutionSection />
      
      {/* 成功案例区 */}
      <CaseStudySection />
      
      {/* 双导师介绍区 */}
      <MentorsSection />
      
      {/* 价值拆解区 */}
      <PricingSection />
      
      {/* 限量倒计时区 */}
      <CountdownSection />
      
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
      
      <div className="container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧文字内容 - 70%宽度 */}
          <div className="space-y-8 animate-fade-in-up">
            {/* 品牌标识 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-purple-500/20">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium">拥有贾维斯吧</span>
            </div>
            
            {/* 主标题 */}
            <h1 className="font-heading text-5xl lg:text-7xl font-bold leading-tight">
              <span className="block">60天,帮你跑通</span>
              <span className="block bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">第一个AI自动化</span>
              <span className="block">业务场景</span>
            </h1>
            
            {/* 副标题 */}
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl">
              不只是教你工具,更陪你落地真实业务。
              <br />
              双导师1v1陪跑,定制方案,60天见效。
            </p>
            
            {/* 核心卖点 */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-purple-400" />
                <span className="text-lg">4次关键1v1辅导</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-purple-400" />
                <span className="text-lg">定制落地方案</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-purple-400" />
                <span className="text-lg">全程社群答疑</span>
              </div>
            </div>
            
            {/* CTA按钮 */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:from-purple-500/90 hover:to-fuchsia-700 animate-pulse-glow"
                onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                立即预约需求诊断
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-purple-500/30 hover:bg-purple-500/10"
                onClick={() => document.getElementById('solution-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                了解60天流程
              </Button>
            </div>
            
            {/* 价格预告 */}
            <div className="flex items-baseline gap-3 pt-4">
              <span className="text-muted-foreground line-through text-lg">原价 ¥19,800</span>
              <span className="text-fuchsia-400 font-mono text-3xl font-bold">活动价 ¥9,800</span>
              <span className="px-3 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-400 text-sm font-medium">
                省 ¥10,000
              </span>
            </div>
          </div>
          
          {/* 右侧视觉元素 - 30%宽度 */}
          <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <img 
                src="https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-2_1770466842000_na1fn_YXV0b21hdGlvbi13b3JrZmxvdw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTJfMTc3MDQ2Njg0MjAwMF9uYTFmbl9ZWFYwYjIxaGRHbHZiaTEzYjNKclpteHZkdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RjZXw0gL~8OCGz4MBJeaP6D0geYChCC~jxCr4z9VRy4EEAJ8zPMq5NhCsw~kfPfJL3DlPmCbpIRXskRmEPBhZkF-~dorOYe-ex2eHmXV0IH93A9Y2wedfaiN0mVY8XQfREntbulzdS7dY9Dn~lKKy6bxPncyW03Zcu0y-7sxh9R8T3W0t6SRDl3pBB57p6qf-LkXRQ2GXEu0NyWosNCW2eRAtPyHICP1bXUzysqKpcRpCT~iEym2cLR5PVs3xKJIcqLlyiT8MGnEJY4I2up1cQ2ZB0Hg2954QRY90Z9EMtcRucUcLLOlGABmvN7Cgunf48lDQmu3b9WIfv5oDgqYAw__"
                alt="AI Automation Workflow"
                className="rounded-lg glow"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 痛点共鸣区组件
function PainPointsSection() {
  const painPoints = [
    {
      icon: Target,
      title: "学了很多AI工具,但不知道怎么用到业务中",
      description: "Claude、ChatGPT、n8n都试过,但面对真实业务场景,不知道从哪里下手,缺少系统方法论。"
    },
    {
      icon: Zap,
      title: "想搭建自动化流程,但不知道技术选型",
      description: "市面上工具太多,Zapier、Make、n8n该选哪个?不同场景该用什么方案?没人指导,试错成本高。"
    },
    {
      icon: Users,
      title: "遇到问题没人帮,项目搁置",
      description: "自己摸索遇到技术难题,搜索半天找不到答案,项目卡住无法推进,最后不了了之。"
    },
    {
      icon: Clock,
      title: "担心投入时间学习,最后用不上",
      description: "花几个月学完课程,但业务场景千变万化,学的内容和实际需求对不上,浪费时间精力。"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            你是否遇到这些困境?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            我们理解你的痛点,因为我们帮助过上百位企业主解决同样的问题
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {painPoints.map((point, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-purple-500/20 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <point.icon className="w-6 h-6 text-purple-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-semibold">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// 解决方案区组件
function SolutionSection() {
  const milestones = [
    {
      icon: FileText,
      week: "第1周",
      title: "需求诊断会",
      duration: "45分钟",
      description: "1v1深度沟通,搞清楚你的业务场景和自动化需求,确认可行性和预期目标。"
    },
    {
      icon: FileText,
      week: "第2-3周",
      title: "方案评审会",
      duration: "30分钟",
      description: "交付定制落地方案+技术选型+最短学习路径,明确60天的实施计划。"
    },
    {
      icon: Wrench,
      week: "第4-5周",
      title: "中期攻关会",
      duration: "30-45分钟",
      description: "排除最大障碍,解决技术难题,必要时调整方案,确保项目不卡壳。"
    },
    {
      icon: Trophy,
      week: "第8周",
      title: "上线验收会",
      duration: "30-45分钟",
      description: "确认自动化流程跑通,交接迭代能力,让你能够独立维护和优化。"
    }
  ];
  
  return (
    <section id="solution-section" className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            60天陪跑流程
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            4次关键节点1v1辅导 + 全程社群答疑 + 周打卡反馈
          </p>
        </div>
        
        {/* 时间线可视化 */}
        <div className="mb-16">
          <img 
            src="https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-5_1770466840000_na1fn_dGltZWxpbmUtcm9hZG1hcA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTVfMTc3MDQ2Njg0MDAwMF9uYTFmbl9kR2x0Wld4cGJtVXRjbTloWkcxaGNBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Fq5~PWEYsaASQDSb5D~Cs5RVN9vcxQKpid67~fWNWIYo~VdIvh95RZ~W6vkvDFQWbSuk2P8mlRXYdaQ7aKrNlZC3Ou7fpyBjrxf0r6Hl77NE~0z00dqWS77p20DYQaGoPvqBWK1V0vLowX8vX-MdW7iiadNDX8b42nHcp57FIgmZmNqEbC7~D0wbgvhZmy-lJjpEkuRXGjAlj28nFrwgtq-tvMq7J9DLoM5t1K7dqwL6GhKquhIgZq56j4l1jkzJJ2h1H6CqHluBVDo4EgZ0Fut9k29HfGkvBgssWHXzGWMFsj2ThGD9wMfuphNC00zrN2Jbv2qtozX9-oskhPNutQ__"
            alt="60天陪跑时间线"
            className="w-full max-w-4xl mx-auto rounded-lg"
          />
        </div>
        
        {/* 里程碑详情 */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {milestones.map((milestone, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-purple-500/20 card-hover"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <milestone.icon className="w-6 h-6 text-purple-400" />
                  </div>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-fuchsia-400 font-medium">{milestone.week}</span>
                    <span className="text-sm text-muted-foreground">{milestone.duration}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* 日常交付 */}
        <div className="mt-12 max-w-3xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 border-purple-500/30">
            <h3 className="font-heading text-2xl font-bold mb-4 text-center">
              全程陪伴,不只是4次会议
            </h3>
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">每周</div>
                <div className="text-muted-foreground">打卡反馈</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">每天</div>
                <div className="text-muted-foreground">社群答疑</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">随时</div>
                <div className="text-muted-foreground">里程碑检查</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 成功案例区组件(占位,等待真实案例)
function CaseStudySection() {
  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            真实落地案例
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            看看其他企业主如何通过陪跑营实现业务自动化
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-purple-500/20">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <img 
                  src="https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-3_1770466833000_na1fn_c3VjY2Vzcy1kYXNoYm9hcmQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTNfMTc3MDQ2NjgzMzAwMF9uYTFmbl9jM1ZqWTJWemN5MWtZWE5vWW05aGNtUS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=VMA0-erPSSae2qvFjUDWQqXp36jMfozAFfFnQ4QdRMyIPytL-yIN68xuTElEvTIjK6DlT9pYkYV-SuNGLBIDQSXrF8ktzCTGqrDV0Q-teLxehCigR1dMJdf-oi6Cy0Fngxqatinfh1pgHhV7ybQqZrFgRs5pQkLSGcQ0eK3ylaZ-lzJ3S~lkr4vDgxjmEhjHXytP4nKSVlGlk2TbEWxdH7JpkUga1birdQLtRwRb2HHQ2ULV8ZXasS9t4UeXTfWc2vhuQ36pMqgRd9uDQp6pblAS7JGwRQ0lHh7bSFuMV5A9mh~nfr8N~FsxUuDjXe2DR7u82c1LbRsfH-u8S-m2Eg__"
                  alt="成功案例数据"
                  className="rounded-lg"
                />
              </div>
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-400 text-sm font-medium">
                  电商行业
                </div>
                <h3 className="font-heading text-2xl font-bold">
                  客户跟进自动化,节省80%人工时间
                </h3>
                <p className="text-muted-foreground">
                  某电商企业通过n8n搭建自动化客户跟进流程,整合CRM、邮件、微信通知,
                  将原本需要3名客服手动处理的工作,缩减到仅需1人监控,效率提升3倍。
                </p>
                <div className="pt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-purple-400" />
                    <span>60天完成从诊断到上线</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-purple-400" />
                    <span>每月节省人力成本¥15,000+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-purple-400" />
                    <span>客户响应速度提升3倍</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground italic">
                    "Alex和Michael导师非常专业,不仅帮我们设计了方案,还手把手教会了我们的技术团队。
                    现在我们已经能够独立开发新的自动化流程了。" —— 张总,某电商公司CEO
                  </p>
                </div>
              </div>
            </div>
          </Card>
          
          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              更多成功案例将在咨询时详细分享
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 双导师介绍区组件
function MentorsSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            双导师陪跑,实战经验护航
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            我们不只是教你工具,更陪你跑通业务场景
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto mb-12">
          <img 
            src="https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-4_1770466828000_na1fn_bWVudG9yLWNvbGxhYm9yYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTRfMTc3MDQ2NjgyODAwMF9uYTFmbl9iV1Z1ZEc5eUxXTnZiR3hoWW05eVlYUnBiMjQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=lXgLBzo08WWXrTJ1OvOBkNvWPLMzBirzli9fvqabCx4lgK5lUODAdD0vR0TUyCUnm2K049aZgsiG5RbWUkjEvrMLXWUvSTB~uOf3bKGO3y2pYUAbr8dGnRRmXxmeF-cgkA7swWhlH-ghBDrC7Ygkq2HFpmeBGGnyF~s9axyhWUK1BOeO7mrxAh4r~pyHFOkhuNeYuKVDHQ2wZ-BQPoMcB9Rwi6nKzcAKP28LvAsBLVP6YbCOzMK5RriqMhjdAsDNWFbkZACBj9vBOmFTlC3FKKN4YtMGAxc50sfg6s2rP2nCK0l5hrJd7EIfy3wF3lmdK3Dw__"
            alt="双导师协作"
            className="w-full rounded-lg"
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Alex导师 */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-purple-500/20 card-hover">
            <div className="space-y-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl font-bold">
                A
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold mb-2">Alex</h3>
                <p className="text-purple-400 font-medium mb-4">n8n实战专家 · AI自动化架构师</p>
                <p className="text-muted-foreground mb-4">
                  5年AI自动化实战经验,帮助100+企业落地自动化方案。
                  精通n8n、AI Agent开发、业务流程设计,擅长将复杂业务需求转化为可落地的自动化方案。
                </p>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="text-muted-foreground">擅长领域:</span>
                    <span className="ml-2">AI Agent开发、n8n深度定制、流程优化</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Michael导师 */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-purple-500/20 card-hover">
            <div className="space-y-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-accent flex items-center justify-center text-3xl font-bold">
                M
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold mb-2">Michael</h3>
                <p className="text-purple-400 font-medium mb-4">自动化架构师 · 业务流程专家</p>
                <p className="text-muted-foreground mb-4">
                  深耕企业数字化转型领域,擅长从业务视角设计自动化方案。
                  帮助多家企业实现从0到1的自动化落地,注重方案的可维护性和可扩展性。
                </p>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="text-muted-foreground">擅长领域:</span>
                    <span className="ml-2">需求诊断、技术选型、架构设计</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="text-center mt-12">
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/20 to-secondary/20 border-purple-500/30">
            <p className="text-lg font-medium">
              "我们不只是教你工具,更陪你跑通业务场景"
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 价值拆解区组件
function PricingSection() {
  const valueItems = [
    { label: "1v1需求诊断 + 定制落地方案", value: 5000 },
    { label: "定制最短学习路径 + 技术选型方案", value: 3000 },
    { label: "n8n AI自动化n8n AI自动化 | 智能体训练营完整课程(永久)", value: 3999 },
    { label: "4次关键节点1v1辅导(共约3小时)", value: 4500 },
    { label: "60天社群答疑 + 周度反馈", value: 2000 },
    { label: "结营验收 + 迭代指南", value: 1301 }
  ];
  
  const totalValue = valueItems.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            这样的服务,价值多少?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            我们为你拆解每一项服务的真实价值
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-purple-500/20">
            <div className="space-y-4 mb-6">
              {valueItems.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-border/50 last:border-0">
                  <span className="text-foreground">{item.label}</span>
                  <span className="font-mono text-lg font-semibold">¥{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t-2 border-purple-500/30 pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">总价值</span>
                <span className="font-mono text-3xl font-bold">¥{totalValue.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">当前活动价</span>
                <span className="font-mono text-4xl font-bold text-fuchsia-400">¥9,800</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">你省下了</span>
                <span className="font-mono text-3xl font-bold text-purple-400">¥{(totalValue - 9800).toLocaleString()}</span>
              </div>
            </div>
            
            <div className="mt-8 p-4 rounded-lg bg-accent/10 border border-accent/30">
              <p className="text-center text-fuchsia-400 font-medium">
                💰 相当于<span className="text-2xl font-bold mx-2">{((totalValue - 9800) / totalValue * 100).toFixed(0)}%</span>的折扣
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 倒计时区组件
function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 12,
    minutes: 30,
    seconds: 45
  });
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 border-purple-500/30 text-center">
            <div className="space-y-8">
              <div>
                <div className="inline-block px-4 py-2 rounded-full bg-accent text-background font-bold mb-4">
                  限时优惠
                </div>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
                  种子学员¥7,800仅剩<span className="text-fuchsia-400">3</span>个名额
                </h2>
                <p className="text-lg text-muted-foreground">
                  前10名种子学员享早鸟价¥7,800,当前已报名7人
                </p>
              </div>
              
              <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[
                  { label: '天', value: timeLeft.days },
                  { label: '时', value: timeLeft.hours },
                  { label: '分', value: timeLeft.minutes },
                  { label: '秒', value: timeLeft.seconds }
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
                      <div className="font-mono text-4xl lg:text-5xl font-bold text-purple-400 animate-count-up">
                        {String(item.value).padStart(2, '0')}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                <p className="text-muted-foreground mb-4">
                  名额满后恢复活动价¥9,800
                </p>
                <Button 
                  size="lg"
                  className="text-xl px-12 py-8 bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-background font-bold animate-pulse-glow"
                  onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  立即抢占早鸟名额
                  <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// CTA区组件
function CTASection() {
  return (
    <section id="cta-section" className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold">
            准备好开始你的AI自动化之旅了吗?
          </h2>
          <p className="text-xl text-muted-foreground">
            扫描下方微信二维码,添加导师微信
            <br />
            免费获得<span className="text-purple-400 font-semibold">15分钟业务场景诊断</span>
          </p>
          
          <Card className="p-12 bg-card/50 backdrop-blur-sm border-purple-500/20 inline-block">
            <div className="space-y-6">
              {/* 微信二维码占位 */}
              <div className="w-64 h-64 mx-auto bg-muted/20 rounded-lg flex items-center justify-center border-2 border-dashed border-purple-500/30">
                <div className="text-center space-y-2">
                  <div className="text-6xl">📱</div>
                  <div className="text-sm text-muted-foreground">微信二维码</div>
                  <div className="text-xs text-muted-foreground">(请提供真实二维码)</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="font-medium text-lg">扫码添加导师微信</p>
                <p className="text-sm text-muted-foreground">
                  备注"陪跑营咨询"优先回复
                </p>
              </div>
            </div>
          </Card>
          
          <div className="pt-8 space-y-4">
            <p className="text-muted-foreground">
              咨询后你将获得:
            </p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                <span className="text-sm">免费业务场景诊断</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                <span className="text-sm">定制化方案建议</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                <span className="text-sm">更多成功案例分享</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ区组件
function FAQSection() {
  const faqs = [
    {
      question: "我是零基础,适合陪跑营吗?",
      answer: "陪跑营会根据你的基础定制学习路径,但更适合有明确业务场景的用户。如果你想先系统学习n8n基础,可以了解我们的n8n AI自动化 | 智能体训练营(¥1,999),学完后再升级陪跑营,费用可全额抵扣。"
    },
    {
      question: "60天能保证落地吗?",
      answer: "我们承诺帮你跑通一个自动化流程,并交付迭代能力。具体效果取决于业务场景的复杂度和你的配合度。第一次需求诊断会后,我们会明确告知可行性和预期目标。"
    },
    {
      question: "如果中途发现不适合怎么办?",
      answer: "第一次需求诊断会后(第1周内),如果双方都认为不适合,我们承诺全额退款。诊断会后继续参与,则视为认可方案,不再退款。"
    },
    {
      question: "陪跑营和n8n AI自动化 | 智能体训练营有什么区别?",
      answer: "n8n AI自动化 | 智能体训练营(¥1,999)是系统课程+社群学习,适合想提升技能的个人。陪跑营(¥9,800)是1v1定制+业务落地,适合有明确业务场景的企业主。陪跑营包含n8n AI自动化 | 智能体训练营全部内容。"
    },
    {
      question: "陪跑结束后还能继续咨询吗?",
      answer: "60天陪跑结束后,你将获得n8n AI自动化 | 智能体训练营1年社群答疑权限,可以继续在社群提问。如需深度1v1辅导,可以单独购买咨询服务。"
    }
  ];
  
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            常见问题
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            这里有你关心的答案
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="p-6 bg-card/50 backdrop-blur-sm border-purple-500/20">
              <h3 className="font-heading text-lg font-semibold mb-3">
                {faq.question}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            还有其他问题?
          </p>
          <Button 
            variant="outline"
            className="border-purple-500/30 hover:bg-purple-500/10"
            onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            联系导师咨询
          </Button>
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
              AI自动化落地陪跑营 · 让自动化为你的业务提速
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground mb-2">
              暂时不适合陪跑营?
            </p>
            <button 
              className="text-sm text-purple-400 hover:underline"
              onClick={() => {
                alert('了解其他学习方式:\n\n1. n8n AI自动化n8n AI自动化 | 智能体训练营 - ¥1,999\n   系统课程+1年社群答疑\n\n2. 知识星球 - ¥388/年\n   日常资讯+轻量问答\n\n请添加导师微信了解详情');
              }}
            >
              了解其他学习方式 →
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
