/**
 * 设计风格:科技精英主义 (Tech Elitism)
 * n8n AI自动化伴学营详情页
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
  MessageCircle
} from "lucide-react";
import { Link } from "wouter";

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
        <button className="absolute top-8 left-8 z-20 flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20 hover:bg-card/70 transition-colors">
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span className="text-sm">返回首页</span>
        </button>
      </Link>
      
      <div className="container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧文字内容 */}
          <div className="space-y-8 animate-fade-in-up">
            {/* 品牌标识 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">拥有贾维斯吧</span>
            </div>
            
            {/* 主标题 */}
            <h1 className="font-heading text-5xl lg:text-7xl font-bold leading-tight">
              <span className="block">n8n AI自动化</span>
              <span className="block gradient-text">伴学营</span>
            </h1>
            
            {/* 副标题 */}
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl">
              成体系的课程 + 1年陪伴式学习
              <br />
              不只是卖课,是帮你学会
            </p>
            
            {/* 核心卖点 */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-lg">完整n8n课程体系</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-lg">1年社群答疑</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-lg">每周干货分享</span>
              </div>
            </div>
            
            {/* CTA按钮 */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 animate-pulse-glow"
                onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                立即加入伴学营
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-primary/30 hover:bg-primary/10"
                onClick={() => document.getElementById('curriculum-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                查看课程大纲
              </Button>
            </div>
            
            {/* 价格预告 */}
            <div className="flex items-baseline gap-3 pt-4">
              <span className="text-muted-foreground line-through text-lg">原价 ¥3,999</span>
              <span className="text-accent font-mono text-3xl font-bold">活动价 ¥1,999</span>
              <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                省 ¥2,000
              </span>
            </div>
          </div>
          
          {/* 右侧视觉元素 */}
          <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <img 
                src="https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-2_1770466842000_na1fn_YXV0b21hdGlvbi13b3JrZmxvdw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTJfMTc3MDQ2Njg0MjAwMF9uYTFmbl9ZWFYwYjIxaGRHbHZiaTEzYjNKclpteHZkdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RjZXw0gL~8OCGz4MBJeaP6D0geYChCC~jxCr4z9VRy4EEAJ8zPMq5NhCsw~kfPfJL3DlPmCbpIRXskRmEPBhZkF-~dorOYe-ex2eHmXV0IH93A9Y2wedfaiN0mVY8XQfREntbulzdS7dY9Dn~lKKy6bxPncyW03Zcu0y-7sxh9R8T3W0t6SRDl3pBB57p6qf-LkXRQ2GXEu0NyWosNCW2eRAtPyHICP1bXUzysqKpcRpCT~iEym2cLR5PVs3xKJIcqLlyiT8MGnEJY4I2up1cQ2ZB0Hg2954QRY90Z9EMtcRucUcLLOlGABmvN7Cgunf48lDQmu3b9WIfv5oDgqYAw__"
                alt="n8n Workflow"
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
      icon: BookOpen,
      title: "想系统学n8n,但网上资料太零散",
      description: "YouTube视频、官方文档、博客文章,看了很多但不成体系,不知道该按什么顺序学。"
    },
    {
      icon: Users,
      title: "自己学习缺少反馈,容易放弃",
      description: "买了课程就吃灰,遇到问题没人问,学习进度拖拖拉拉,最后不了了之。"
    },
    {
      icon: TrendingUp,
      title: "学了基础,但不知道怎么进阶",
      description: "会搭简单流程了,但AI Agent、高级场景不知道怎么做,缺少实战案例参考。"
    },
    {
      icon: MessageCircle,
      title: "担心课程过时,跟不上技术更新",
      description: "AI技术发展太快,担心学完就过时,希望能持续学到最新玩法。"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            你是否遇到这些困扰?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            伴学营帮你解决自学路上的所有痛点
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {painPoints.map((point, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 card-hover"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <point.icon className="w-6 h-6 text-primary" />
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

// 课程内容区组件
function CurriculumSection() {
  const modules = [
    {
      title: "模块一:n8n基础入门",
      topics: ["n8n安装与配置", "节点系统详解", "工作流基本概念", "数据流转机制", "调试技巧"]
    },
    {
      title: "模块二:常用节点实战",
      topics: ["HTTP请求与API对接", "数据库操作", "文件处理", "邮件与通知", "定时任务"]
    },
    {
      title: "模块三:AI集成进阶",
      topics: ["OpenAI节点深度使用", "Claude/Gemini集成", "向量数据库", "RAG检索增强", "多模型协作"]
    },
    {
      title: "模块四:AI Agent开发",
      topics: ["Agent架构设计", "工具调用(Function Calling)", "记忆系统", "多Agent协作", "实战案例拆解"]
    },
    {
      title: "模块五:业务场景落地",
      topics: ["客户跟进自动化", "内容生产流程", "数据分析自动化", "跨平台集成", "错误处理与监控"]
    },
    {
      title: "模块六:进阶技巧",
      topics: ["自定义节点开发", "性能优化", "安全最佳实践", "团队协作", "版本管理"]
    }
  ];
  
  return (
    <section id="curriculum-section" className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            完整课程体系
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            从零基础到AI Agent开发,系统化学习路径
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {modules.map((module, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 card-hover"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">{index + 1}</span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold">
                    {module.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {module.topics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30">
            <p className="text-lg font-medium mb-2">
              📚 课程永久访问,持续更新
            </p>
            <p className="text-sm text-muted-foreground">
              每月新增内容自动解锁,紧跟AI技术发展
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 服务体系区组件
function ServiceSection() {
  const services = [
    {
      icon: BookOpen,
      title: "完整课程体系",
      description: "从零基础到AI Agent开发",
      detail: "永久访问,持续更新"
    },
    {
      icon: Users,
      title: "1年社群答疑",
      description: "每天固定时段集中回复",
      detail: "同学交流 + 导师指导"
    },
    {
      icon: Calendar,
      title: "每周干货分享",
      description: "52期,每周四晚8点",
      detail: "新玩法 + 新趋势 + 案例拆解"
    },
    {
      icon: Award,
      title: "周打卡机制",
      description: "保持学习节奏",
      detail: "连续4周打卡解锁额外案例"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            不只是课程,更是1年陪伴
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            我们帮你保持学习节奏,解决实际问题
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 card-hover text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-2">
                {service.description}
              </p>
              <p className="text-primary text-xs font-medium">
                {service.detail}
              </p>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 max-w-3xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30">
            <h3 className="font-heading text-2xl font-bold mb-6 text-center">
              每周时间投入参考
            </h3>
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2-4小时</div>
                <div className="text-muted-foreground text-sm">学习课程内容</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">1-2小时</div>
                <div className="text-muted-foreground text-sm">实践练习</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">30分钟</div>
                <div className="text-muted-foreground text-sm">参与干货分享</div>
              </div>
            </div>
            <p className="text-center text-muted-foreground text-sm mt-6">
              每周3-6小时,3个月系统掌握n8n AI自动化
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// 学员成果区组件(占位)
function StudentWorksSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
            学员成果展示
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            看看其他同学都做出了什么
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <img 
                  src="https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-2_1770466842000_na1fn_YXV0b21hdGlvbi13b3JrZmxvdw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTJfMTc3MDQ2Njg0MjAwMF9uYTFmbl9ZWFYwYjIxaGRHbHZiaTEzYjNKclpteHZkdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RjZXw0gL~8OCGz4MBJeaP6D0geYChCC~jxCr4z9VRy4EEAJ8zPMq5NhCsw~kfPfJL3DlPmCbpIRXskRmEPBhZkF-~dorOYe-ex2eHmXV0IH93A9Y2wedfaiN0mVY8XQfREntbulzdS7dY9Dn~lKKy6bxPncyW03Zcu0y-7sxh9R8T3W0t6SRDl3pBB57p6qf-LkXRQ2GXEu0NyWosNCW2eRAtPyHICP1bXUzysqKpcRpCT~iEym2cLR5PVs3xKJIcqLlyiT8MGnEJY4I2up1cQ2ZB0Hg2954QRY90Z9EMtcRucUcLLOlGABmvN7Cgunf48lDQmu3b9WIfv5oDgqYAw__"
                  alt="学员作品示例"
                  className="rounded-lg"
                />
              </div>
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                  学员作品
                </div>
                <h3 className="font-heading text-2xl font-bold">
                  AI驱动的内容生产流程
                </h3>
                <p className="text-muted-foreground">
                  学员张同学在学习第4周后,独立搭建了一套AI内容生产流程,
                  整合了GPT-4、Midjourney和自动发布系统,将原本需要2小时的工作缩短到15分钟。
                </p>
                <div className="pt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-primary" />
                    <span>学习4周即可独立搭建</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-primary" />
                    <span>效率提升8倍</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-primary" />
                    <span>已应用到实际工作中</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          
          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              更多学员作品将在社群中持续分享
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 价值拆解区组件
function PricingSection() {
  const valueItems = [
    { label: "n8n AI自动化完整课程(永久更新)", value: 1999 },
    { label: "1年深度社群答疑", value: 800 },
    { label: "52期每周干货分享", value: 800 },
    { label: "打卡机制 + 学习节奏保障", value: 400 }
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
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="space-y-4 mb-6">
              {valueItems.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-border/50 last:border-0">
                  <span className="text-foreground">{item.label}</span>
                  <span className="font-mono text-lg font-semibold">¥{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t-2 border-primary/30 pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">总价值</span>
                <span className="font-mono text-3xl font-bold">¥{totalValue.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">当前活动价</span>
                <span className="font-mono text-4xl font-bold text-accent">¥1,999</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">你省下了</span>
                <span className="font-mono text-3xl font-bold text-primary">¥{(totalValue - 1999).toLocaleString()}</span>
              </div>
            </div>
            
            <div className="mt-8 p-4 rounded-lg bg-accent/10 border border-accent/30">
              <p className="text-center text-accent font-medium">
                💰 相当于<span className="text-2xl font-bold mx-2">5折</span>的优惠
              </p>
            </div>
          </Card>
          
          <div className="text-center mt-8">
            <Card className="inline-block p-6 bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30">
              <p className="text-lg font-medium mb-2">
                💡 可升级陪跑营,费用全额抵扣
              </p>
              <p className="text-sm text-muted-foreground">
                伴学营¥1,999 → 陪跑营仅需补¥7,801
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA区组件
function CTASection() {
  return (
    <section id="cta-section" className="py-24 bg-card/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold">
            准备好系统学习n8n了吗?
          </h2>
          <p className="text-xl text-muted-foreground">
            扫描下方微信二维码,添加导师微信
            <br />
            咨询课程详情并获得<span className="text-primary font-semibold">试听权限</span>
          </p>
          
          <Card className="p-12 bg-card/50 backdrop-blur-sm border-primary/20 inline-block">
            <div className="space-y-6">
              {/* 微信二维码占位 */}
              <div className="w-64 h-64 mx-auto bg-muted/20 rounded-lg flex items-center justify-center border-2 border-dashed border-primary/30">
                <div className="text-center space-y-2">
                  <div className="text-6xl">📱</div>
                  <div className="text-sm text-muted-foreground">微信二维码</div>
                  <div className="text-xs text-muted-foreground">(请提供真实二维码)</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="font-medium text-lg">扫码添加导师微信</p>
                <p className="text-sm text-muted-foreground">
                  备注"伴学营咨询"优先回复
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
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-sm">课程试听权限</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-sm">学习路径规划</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-sm">学员作品案例</span>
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
      question: "我是零基础,能学会吗?",
      answer: "完全可以!课程从零基础开始,循序渐进。我们有完整的基础模块,配合社群答疑和打卡机制,帮你保持学习节奏。"
    },
    {
      question: "课程内容会更新吗?",
      answer: "会持续更新!AI技术发展很快,我们每月都会新增内容,已购学员自动解锁。你买的不只是现在的课程,更是持续的学习资源。"
    },
    {
      question: "1年社群服务到期后怎么办?",
      answer: "课程内容永久访问。1年社群服务到期后,可以续费继续享受答疑和干货分享,续费价格会有优惠。"
    },
    {
      question: "学完能达到什么水平?",
      answer: "能独立搭建中等复杂度的自动化流程,包括AI Agent开发、多平台集成、业务场景落地。如果需要更深度的1v1指导,可以升级陪跑营。"
    },
    {
      question: "和陪跑营有什么区别?",
      answer: "伴学营是系统课程+社群学习,适合想提升技能的个人。陪跑营是1v1定制+业务落地,适合有明确业务场景的企业主。陪跑营包含伴学营全部内容,已购伴学营可全额抵扣升级。"
    }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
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
            <Card key={index} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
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
            className="border-primary/30 hover:bg-primary/10"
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
              n8n AI自动化伴学营 · 系统学习,有人陪伴
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground mb-2">
              想了解其他学习方案?
            </p>
            <Link href="/">
              <button className="text-sm text-primary hover:underline">
                返回首页查看全部方案 →
              </button>
            </Link>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2025 拥有贾维斯吧. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
