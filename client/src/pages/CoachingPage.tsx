/**
 * AI自动化落地陪跑营 Landing Page
 * 设计风格: 科技精英主义 (Tech Elitism) - 深蓝+紫色主题
 * 核心卖点: 不是卖课程，是卖确定性和落地结果
 * 三重保障: 过程保障 / 结果保障 / 可持续性保障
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
  Users,
  Shield,
  RefreshCw,
  ChevronDown,
  MessageCircle,
  Calendar,
  BookOpen,
  Rocket,
  Search,
  Bot,
  Mail,
  Globe,
  BarChart3,
  Database,
  Headphones,
  Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      <HeroSection />
      <PainPointsSection />
      <ValuePropositionSection />
      <TripleGuaranteeSection />
      <MentorsSection />
      <MilestoneFlowSection />
      <CaseScenariosSection />
      <PricingSection />
      <WhoIsItForSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}

/* ============================================ */
/* Hero区 */
/* ============================================ */
function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/EnecpRaSP3ItsJGkxWTmC9/sandbox/7P9n7FFH38WgPxR7YbRA5o-img-1_1770466847000_na1fn_aGVyby1iZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRW5lY3BSYVNQM0l0c0pHa3hXVG1DOS9zYW5kYm94LzdQOW43RkZIMzhXZ1B4UjdZYlJBNW8taW1nLTFfMTc3MDQ2Njg0NzAwMF9uYTFmbl9hR1Z5YnkxaVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JYKSknnnpXcGyR3MUb8C92WRCfSfEnjZnfm7mxDuHwNrMkDmzfY3soKv1OjsSi7PAfYK67wfToG00akxtxO57poBAFoVY2xm~kjAEnU-ZmOj6OQU7ODZ2OcahFS8ER-DbVCNB4QYDgfyTij~m7tWDOC36lg1btEqDZgFKkw85uSdo6KpPdpfVj6wo~XBZ-7tE488SaprrKHbuUYAOdzdnxpaw5QTwVJ1whzU4-aDNi-HQPc0VCJLDJn1BABLMeYsTeMmulR~DCC2KW9kRiCZOXUNDAy3eifKIuhxEbcPpI5te7x0SXMFmty6razzcDueU-FQfeux~8DSbsSI090XaQ__')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />

      <div className="container relative z-10 py-20">
        <div className="max-w-4xl space-y-8 animate-fade-in-up">
          {/* 品牌标识 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-purple-500/20">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HknKZtPXdompqjPa.png" 
              alt="JARVIS" 
              className="w-5 h-5 object-contain"
            />
            <span className="text-sm font-medium">
              AI 自动化落地陪跑营 · 每期限 5 人
            </span>
          </div>

          {/* 主标题 */}
          <h1 className="font-heading text-4xl lg:text-6xl font-bold leading-tight">
            <span className="block">
              别再花时间"学 AI"了——
            </span>
            <span className="block bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent mt-2">
              花 60 天，让 AI 在你的
            </span>
            <span className="block bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              业务里跑起来
            </span>
          </h1>

          {/* 副标题 */}
          <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl leading-relaxed">
            双导师 1v1 陪跑 ｜ 为你的业务定制 AI 自动化方案 ｜ 60 天交付可运行的落地流程
          </p>

          {/* 三重保障信任锚点 */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-300">跑不通？免费延期 30 天</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Target className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-300">场景不合适？全额退款</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Users className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-300">每期限 5 人</span>
            </div>
          </div>

          {/* CTA按钮 */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:from-purple-500/90 hover:to-fuchsia-700"
              onClick={() =>
                document
                  .getElementById("cta-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              预约免费诊断 →
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-purple-500/30 hover:bg-purple-500/10"
              onClick={() =>
                document
                  .getElementById("guarantee-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              了解三重保障
            </Button>
          </div>

          {/* 价格预告 */}
          <div className="flex items-baseline gap-3 pt-2">
            <span className="text-muted-foreground line-through text-lg">
              原价 ¥19,987
            </span>
            <span className="text-fuchsia-400 font-mono text-3xl font-bold">
              活动价 ¥9,800
            </span>
            <span className="px-3 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-400 text-sm font-medium">
              省 ¥10,000
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 痛点区 */
/* ============================================ */
function PainPointsSection() {
  const painPoints = [
    {
      emoji: "📚",
      title: "学了一堆，业务里一个都没用上",
      description:
        "看了几十篇 AI 教程，收藏了各种工具，但回到自己的生意里，完全不知道从哪切入、怎么落地。",
    },
    {
      emoji: "🤷",
      title: "想做 AI 自动化，但团队里没人能搞",
      description:
        "你知道 AI 能帮你省人力、提效率，但招一个懂 AI + 自动化的人太贵，外包又怕被坑。你需要的是有人手把手带你跑通第一个流程。",
    },
    {
      emoji: "🔌",
      title: '试了几个工具，但都"跑不通"',
      description:
        "装了 n8n、试了 Dify、玩了 Coze，每个都搞了一半就卡住了。缺的不是工具，是一个从你的业务出发、帮你选型 + 设计 + 调通的人。",
    },
    {
      emoji: "📦",
      title: "花了大钱请外包，交付物自己看不懂也改不了",
      description:
        "外包做完就走了，出了问题你不知道怎么调，业务变了你不知道怎么改。你需要的不只是一个流程，还有理解它、维护它的能力。",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            你可能正在经历这些
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            如果以下任何一条击中了你，陪跑营就是为你设计的
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {painPoints.map((point, index) => (
            <Card
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-purple-500/10 hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0 mt-1">{point.emoji}</div>
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-semibold">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {point.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* 转折文案 */}
        <div className="max-w-3xl mx-auto mt-12 text-center">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 via-fuchsia-500/10 to-purple-500/10 border border-purple-500/20">
            <p className="text-lg lg:text-xl font-medium leading-relaxed">
              这就是陪跑营存在的意义——
              <br />
              <span className="text-purple-400 font-bold">
                不是教你"学 AI"，而是陪你"用 AI 把业务跑通"。
              </span>
              <br />
              <span className="text-fuchsia-400">
                而且我们敢给你三重确定性保障。
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 价值主张区：60天你会得到什么 */
/* ============================================ */
function ValuePropositionSection() {
  const deliverables = [
    {
      icon: Target,
      title: "一份量身定制的 AI 自动化落地方案",
      description:
        "不是通用模板，是基于你的业务场景、现有工具、团队能力，由双导师联合诊断后为你定制的方案。",
      highlight: false,
    },
    {
      icon: Rocket,
      title: "一条最短学习路径",
      description:
        "8 章 60+ 节课里，哪些必看、哪些跳过、先看哪个——我们根据你的落地目标帮你规划，不浪费一分钟。",
      highlight: false,
    },
    {
      icon: Wrench,
      title: "一套跑通的 AI 自动化工作流",
      description:
        "60 天结束时，你将拥有至少一套在你的真实业务中运行的 AI 自动化流程。不是 Demo，是真正在干活的东西。",
      tag: "入营即确认验收标准，跑不通免费延期",
      highlight: true,
    },
    {
      icon: Users,
      title: "双导师 4 次关键节点 1v1 辅导（共约 3 小时）",
      description:
        '不是"有问题随时问"的敷衍承诺。是在 4 个关键节点上，由两位导师分别从技术和商业两个维度给你把关。',
      tag: "里程碑不通过不往前走",
      highlight: false,
    },
    {
      icon: MessageCircle,
      title: "60 天专属社群 + 周度反馈 + 48h 卡点响应",
      description:
        "专属小群，每周反馈你的进度、解答卡点、调整方向。遇到技术卡点 48 小时内给你可执行的解决方向。",
      highlight: false,
    },
    {
      icon: FileText,
      title: "结营验收 + 迭代指南 + 独立维护能力确认",
      description:
        "结营不是终点。我们不只帮你验收成果，还确保你自己能理解、能维护、能迭代这套流程。你不会依赖任何人。",
      highlight: false,
    },
  ];

  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            60 天，你会得到什么
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            你带着业务场景来，60 天后带着一套跑通的 AI 自动化流程走
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {deliverables.map((item, index) => (
            <Card
              key={index}
              className={`p-6 backdrop-blur-sm transition-all duration-300 hover:translate-y-[-2px] ${
                item.highlight
                  ? "bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20 border-purple-500/40"
                  : "bg-card/50 border-purple-500/10 hover:border-purple-500/30"
              }`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-heading text-lg font-semibold leading-snug">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
                {item.tag && (
                  <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <span className="text-emerald-400 text-xs font-medium">
                      {item.tag}
                    </span>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 三重保障区（核心转化板块） */
/* ============================================ */
function TripleGuaranteeSection() {
  return (
    <section
      id="guarantee-section"
      className="py-24 bg-gradient-to-b from-card/30 to-background"
    >
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            三重保障，让你的投资明明白白
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            市面上的高价课程和训练营，收了钱就结束了。我们不一样——我们卖的是确定性，所以我们敢把保障写在前面。
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* 过程保障 */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center">
                  <Shield className="w-7 h-7 text-blue-400" />
                </div>
                <div>
                  <div className="text-blue-400 text-xs font-bold tracking-wider uppercase">
                    过程保障
                  </div>
                  <h3 className="font-heading text-xl font-bold">
                    每一步都有人盯
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                "你不会孤军奋战，每一步都有人盯、有人推、有人接。"
              </p>

              <div className="space-y-3">
                {[
                  "4 次里程碑强制检查",
                  "卡点 48h 内响应",
                  "每周进度同步 + 反馈",
                  "支持弹性冻结（最多 2 周）",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                <p className="text-xs text-blue-300 leading-relaxed">
                  里程碑不是"有问题再约"，是"到点必须过"。不通过就不往前走，确保每一步都是实的。
                </p>
              </div>
            </div>
          </Card>

          {/* 结果保障 */}
          <Card className="p-8 bg-gradient-to-br from-purple-500/15 to-fuchsia-500/15 backdrop-blur-sm border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-purple-500/20 rounded-bl-lg">
              <span className="text-purple-400 text-xs font-bold">核心</span>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center">
                  <Target className="w-7 h-7 text-purple-400" />
                </div>
                <div>
                  <div className="text-purple-400 text-xs font-bold tracking-wider uppercase">
                    结果保障
                  </div>
                  <h3 className="font-heading text-xl font-bold">
                    跑不通，我们兜底
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                "60 天内跑通至少一个核心业务流程——跑不通，免费延期直到跑通。"
              </p>

              <div className="space-y-3">
                {[
                  "入营即确认验收标准（白纸黑字）",
                  "60 天未达标 → 免费延长 30 天",
                  "场景不可行 → 全额退款",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-purple-300 leading-relaxed">
                  入营第一周就和你确认：做什么、做到什么程度算跑通、怎么验证。不做模糊承诺。
                </p>
              </div>

              <p className="text-center text-xs text-fuchsia-400 font-medium italic">
                我们敢承诺，因为我们有信心
              </p>
            </div>
          </Card>

          {/* 可持续性保障 */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                  <RefreshCw className="w-7 h-7 text-emerald-400" />
                </div>
                <div>
                  <div className="text-emerald-400 text-xs font-bold tracking-wider uppercase">
                    可持续保障
                  </div>
                  <h3 className="font-heading text-xl font-bold">
                    结营后你自己能接着跑
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                "你带走的不只是一套工作流，而是独立维护和迭代它的能力。"
              </p>

              <div className="space-y-3">
                {[
                  "验收确保你能独立维护",
                  "结营输出《迭代指南》路线图",
                  "课程永久访问 + 持续更新",
                  "40+ 工作流模板永久复用",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                <p className="text-xs text-emerald-300 leading-relaxed">
                  教学原则："我做你看 → 我带你做 → 你做我看 → 你独立做"。你不会变成"离了导师就不行"。
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* 底部引导 */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground text-lg">
            我们不怕你比较，只怕你不了解。
            <button
              className="text-purple-400 hover:underline ml-1 font-medium"
              onClick={() =>
                document
                  .getElementById("cta-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              预约一次免费诊断，亲自感受双导师的专业度 →
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 双导师区 */
/* ============================================ */
function MentorsSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            两位导师，从"技术"和"商业"两条线帮你落地
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            市面上很少有训练营同时覆盖技术和商业两条线
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Alex */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-blue-500/20">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/30 to-blue-600/30 flex items-center justify-center border border-blue-500/20 overflow-hidden">
                  <img 
                    src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/VMXbYPzZmkVNUdAf.png" 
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
                n8n AI 自动化体系课程核心开发者与主讲人。深耕 AI 自动化领域，精通 n8n 平台从基础自动化到 RAG、MCP、Multi-Agent 的全技术栈。擅长将复杂的 AI Agent 架构转化为可视化工作流。
              </p>

              <div className="space-y-2">
                <p className="text-sm font-medium text-blue-400">在陪跑营中负责：</p>
                {[
                  "1v1 需求诊断：理解业务场景，明确自动化切入点",
                  "定制最短学习路径：从 60+ 节课中量身规划",
                  "技术选型：帮你选择最适合的模型、工具和架构",
                  "工作流搭建指导：关键节点排障、优化、调通",
                  "过程保障执行人：里程碑检查、48h 卡点响应",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-1" />
                    <span className="text-xs text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Michaell */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-fuchsia-500/20">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/30 to-fuchsia-600/30 flex items-center justify-center border border-fuchsia-500/20 p-3">
                  <img 
                    src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HknKZtPXdompqjPa.png" 
                    alt="JARVIS" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold">Michaell</h3>
                  <p className="text-fuchsia-400 text-sm font-medium">
                    商业落地 + SaaS 战略导师
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                资深 SaaS 行业专家，拥有丰富的企业数字化转型与商业化落地经验。擅长从商业视角审视技术方案，确保 AI 自动化不只是"能跑"，而是"能为业务创造真实价值"。
              </p>

              <div className="space-y-2">
                <p className="text-sm font-medium text-fuchsia-400">
                  在陪跑营中负责：
                </p>
                {[
                  "商业场景诊断：识别业务中 ROI 最高的自动化切入点",
                  "方案可行性把关：从成本、维护、扩展性等维度评估",
                  "落地策略设计：制定从 MVP 到规模化的落地节奏",
                  "价值验证：帮你量化 AI 自动化带来的实际业务提升",
                  "结果保障共同责任人：验收标准制定、商业价值确认",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0 mt-1" />
                    <span className="text-xs text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* 双导师协作流程 */}
        <div className="max-w-4xl mx-auto mt-12">
          <Card className="py-5 px-8 bg-gradient-to-r from-blue-500/5 via-purple-500/10 to-fuchsia-500/5 border-purple-500/20">
            <h4 className="text-center font-heading text-lg font-bold -mb-2">
              双导师协作模式
            </h4>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2">
              {[
                { label: "你的业务场景", color: "text-white" },
                { label: "→", color: "text-purple-500" },
                { label: "Alex 诊断技术可行性", color: "text-blue-400" },
                { label: "+", color: "text-purple-500" },
                { label: "Michaell 诊断商业价值", color: "text-fuchsia-400" },
                { label: "→", color: "text-purple-500" },
                { label: "联合输出定制方案", color: "text-purple-400" },
                { label: "→", color: "text-purple-500" },
                { label: "60 天陪跑落地", color: "text-emerald-400" },
              ].map((step, i) => (
                <span
                  key={i}
                  className={`${step.color} text-sm font-medium whitespace-nowrap`}
                >
                  {step.label}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 60天四个里程碑流程 */
/* ============================================ */
function MilestoneFlowSection() {
  const milestones = [
    {
      id: "M1",
      week: "第 1 周",
      icon: Search,
      title: "诊断 + 定制方案",
      color: "purple",
      items: [
        "入营问卷：行业、业务流程、现有工具、团队情况",
        "1v1 诊断会（第 1 次）：Alex + Michaell 联合诊断，约 45-60 分钟",
        "输出：《AI 自动化落地方案》+《最短学习路径》+ 技术选型 + 商业价值评估",
      ],
      deliverable: "你清楚地知道——要自动化什么、用什么方案、先学什么、什么算'跑通'",
      guarantee: "🛡️ 方案不满意可反复调整 ｜ 🎯 场景不可行全额退款",
    },
    {
      id: "M2",
      week: "第 2-3 周",
      icon: Wrench,
      title: "打地基 + 搭环境",
      color: "blue",
      items: [
        "按定制路径学习基础模块（部署 + 核心节点 + 数据流转）",
        "完成 n8n 平台部署，打通关键外部连接",
        "1v1 检查点（第 2 次）：Alex 检查环境 + 基础能力",
      ],
      deliverable: "你的 n8n 平台跑起来了，基础自动化能力到位，随时可进入 AI 模块",
      guarantee: "🛡️ 检查不通过则加开补课辅导，地基不牢不往前走",
    },
    {
      id: "M3",
      week: "第 4-6 周",
      icon: Bot,
      title: "AI 能力搭建 + 核心工作流开发",
      color: "fuchsia",
      items: [
        "按场景需求学习 LLM 接入 / RAG / MCP / Multi-Agent 等模块",
        "在导师指导下搭建你的业务核心 AI 自动化工作流",
        "1v1 辅导（第 3 次）：Alex 技术调优 + Michaell 商业验证，约 45 分钟",
      ],
      deliverable: "你的核心 AI 自动化工作流搭建完成，进入测试和优化阶段",
      guarantee: "🛡️ 进度落后协商延长 1-2 周并增加辅导密度",
    },
    {
      id: "M4",
      week: "第 7-8 周",
      icon: Trophy,
      title: "测试优化 + 验收交付",
      color: "emerald",
      items: [
        "在真实业务场景中跑通工作流，发现并修复问题",
        "根据实测数据调优 Prompt、流程逻辑、异常处理",
        "结营 1v1（第 4 次）：成果验收 + 能力验收 + 迭代指南输出，约 45 分钟",
      ],
      deliverable: "流程验收 ✅ + 能力验收 ✅ = 你真正独立了",
      guarantee: "🎯 未达标免费延长 30 天 ｜ 🔄 输出《迭代指南》后续路线图",
    },
  ];

  const colorMap: Record<string, { bg: string; border: string; text: string; dot: string }> = {
    purple: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/30",
      text: "text-purple-400",
      dot: "bg-purple-500",
    },
    blue: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      text: "text-blue-400",
      dot: "bg-blue-500",
    },
    fuchsia: {
      bg: "bg-fuchsia-500/10",
      border: "border-fuchsia-500/30",
      text: "text-fuchsia-400",
      dot: "bg-fuchsia-500",
    },
    emerald: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      text: "text-emerald-400",
      dot: "bg-emerald-500",
    },
  };

  return (
    <section
      id="solution-section"
      className="py-24 bg-gradient-to-b from-card/30 to-background"
    >
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            60 天，四个里程碑，步步落地
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            每一步都有保障兜底——你想掉队都难
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {milestones.map((m, index) => {
            const colors = colorMap[m.color];
            return (
              <div key={index} className="relative">
                {/* 连接线 */}
                {index < milestones.length - 1 && (
                  <div className="absolute left-6 top-full w-0.5 h-8 bg-gradient-to-b from-purple-500/30 to-transparent hidden md:block" />
                )}

                <Card
                  className={`p-6 md:p-8 ${colors.bg} backdrop-blur-sm ${colors.border} transition-all duration-300 hover:translate-y-[-2px]`}
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* 左侧标识 */}
                    <div className="flex md:flex-col items-center md:items-start gap-3 flex-shrink-0">
                      <div
                        className={`w-12 h-12 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}
                      >
                        <m.icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <div>
                        <div className={`font-mono text-xs font-bold ${colors.text}`}>
                          {m.id}
                        </div>
                        <div className="text-sm font-medium">{m.week}</div>
                      </div>
                    </div>

                    {/* 右侧内容 */}
                    <div className="flex-1 space-y-4">
                      <h3 className="font-heading text-xl font-bold">{m.title}</h3>

                      <div className="space-y-2">
                        {m.items.map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <div
                              className={`w-1.5 h-1.5 rounded-full ${colors.dot} flex-shrink-0 mt-2`}
                            />
                            <span className="text-sm text-muted-foreground">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 rounded-lg bg-card/50 border border-border/50">
                        <p className="text-sm">
                          <span className="font-medium">交付标准：</span>
                          {m.deliverable}
                        </p>
                      </div>

                      <p className="text-xs text-muted-foreground">{m.guarantee}</p>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 商业落地案例参考 */
/* ============================================ */
function CaseScenariosSection() {
  const scenarios = [
    {
      icon: Headphones,
      title: "7×24 WhatsApp / 微信智能客服",
      problem: "人工客服成本高、响应慢、非工作时间无人值守",
      tech: "AI Agent + 即时通讯对接 + RAG 知识库",
    },
    {
      icon: Globe,
      title: "网站 / 落地页智能聊天机器人",
      problem: "访客咨询无人接待，错失转化机会",
      tech: "网站嵌入式 Chatbot + LLM",
    },
    {
      icon: Search,
      title: "AI 驱动的自动获客系统",
      problem: "手动找客户效率低、触达话术千篇一律",
      tech: "Apify 数据采集 + AI 个性化生成",
    },
    {
      icon: Mail,
      title: "智能邮件助手",
      problem: "每天花大量时间处理邮件，重复劳动多",
      tech: "Gmail Agent + MCP + 多模态",
    },
    {
      icon: Database,
      title: "企业知识库 + 内部问答机器人",
      problem: "内部知识分散、新人培训成本高",
      tech: "RAG + 向量数据库 + 文档分块",
    },
    {
      icon: FileText,
      title: "AI 内容生成流水线",
      problem: "日常内容产出耗时耗力",
      tech: "LLM Chain + 结构化输出 + 定时触发",
    },
    {
      icon: BarChart3,
      title: "多源信息聚合 + AI 研报",
      problem: "需要从多个渠道收集信息并生成分析报告",
      tech: "Multi-Agent + Research Agent",
    },
    {
      icon: Zap,
      title: "订单 / 数据自动化处理",
      problem: "手动录入数据、人工流转订单效率低下",
      tech: "基础自动化 + 逻辑判断 + API 对接",
    },
  ];

  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            这些场景，都可以在 60 天内跑通
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            以下仅为参考。入营第一周的 1v1 诊断会根据你的具体业务确定最适合的落地方向
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {scenarios.map((s, index) => (
            <Card
              key={index}
              className="p-5 bg-card/50 backdrop-blur-sm border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 hover:translate-y-[-2px]"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="font-heading text-sm font-bold leading-snug">
                  {s.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {s.problem}
                </p>
                <div className="flex flex-wrap gap-1">
                  {s.tech.split(" + ").map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] bg-purple-500/10 text-purple-300 border border-purple-500/10"
                    >
                      {t.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 价值拆解区 */
/* ============================================ */
function PricingSection() {
  // 核心产品价值（1v1陪跑相关）
  const coreValueItems = [
    {
      label: "1v1 需求诊断 + 定制落地方案",
      value: 5000,
    },
    { label: "定制学习路径 + 技术选型", value: 3000 },
    {
      label: "4 次 1v1 辅导（共约 3 小时）",
      value: 4500,
    },
    {
      label: "60 天专属 1v1 社群 + 周度反馈 + 48h 响应",
      value: 2000,
    },
    {
      label: "结营后 1 年运维咨询支持（工作流优化、问题排查、新场景指导）",
      value: 1800,
    },
  ];

  // 增值服务（赠送资源）
  const bonusValueItems = [
    {
      label: "n8n AI 自动化完整课程",
      value: 1999,
    },
    {
      label: "知识星球 1 年会员",
      value: 588,
    },
    {
      label: "贾维斯 API 1000 点",
      value: 1100,
    },
  ];

  const valueItems = [...coreValueItems, ...bonusValueItems];

  const totalValue = valueItems.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            ¥9,800 里装了什么？
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            我们为你拆解每一项服务的真实价值
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-purple-500/20">
            {/* 核心产品价值 */}
            <div className="mb-8">
              <h4 className="text-lg font-bold text-fuchsia-400 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-fuchsia-400 rounded-full"></span>
                核心产品价值（¥{coreValueItems.reduce((sum, item) => sum + item.value, 0).toLocaleString()}）
              </h4>
              <p className="text-sm text-muted-foreground mb-4">全部是 1v1 陪跑相关服务</p>
              <div className="space-y-3">
                {coreValueItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-3 border-b border-border/30 last:border-0"
                  >
                    <span className="text-sm text-foreground pr-4">
                      {item.label}
                    </span>
                    <span className="font-mono text-lg font-semibold text-muted-foreground flex-shrink-0">
                      ¥{item.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 增值服务 */}
            <div className="mb-8">
              <h4 className="text-lg font-bold text-amber-400 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-amber-400 rounded-full"></span>
                增值服务（¥{bonusValueItems.reduce((sum, item) => sum + item.value, 0).toLocaleString()}）
              </h4>
              <p className="text-sm text-muted-foreground mb-4">赠送的资源</p>
              <div className="space-y-3">
                {bonusValueItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-3 border-b border-border/30 last:border-0"
                  >
                    <span className="text-sm text-foreground pr-4">
                      {item.label}
                    </span>
                    <span className="font-mono text-lg font-semibold text-amber-400 flex-shrink-0">
                      ¥{item.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t-2 border-purple-500/30 pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">总价值</span>
                <span className="font-mono text-2xl font-bold">
                  ¥{totalValue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">当前活动价</span>
                <span className="font-mono text-3xl font-bold text-fuchsia-400">
                  ¥9,800
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">你省下了</span>
                <span className="font-mono text-2xl font-bold text-purple-400">
                  ¥{(totalValue - 9800).toLocaleString()}
                </span>
              </div>
            </div>

            {/* 额外确定性 */}
            <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 border border-purple-500/20">
              <p className="text-sm font-medium text-center mb-3">
                额外获得的确定性（无法定价，但这才是核心）：
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span className="text-xs text-blue-300">过程不卡壳</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-purple-400" />
                  <span className="text-xs text-purple-300">
                    跑不通免费延期 / 不可行退款
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-emerald-300">
                    结营后独立维护和进化
                  </span>
                </div>
              </div>
            </div>

            {/* 升级提示 */}
            <div className="mt-6 p-3 rounded-lg bg-card/80 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground">
                已是伴学营学员？费用全额抵扣，只需补差价{" "}
                <span className="text-fuchsia-400 font-bold">¥7,801</span>{" "}
                即可升级，享受全部三重保障
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 适合谁区 */
/* ============================================ */
function WhoIsItForSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            陪跑营专为这类人设计
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* 适合的人 */}
          {[
            {
              emoji: "✅",
              title: "有明确业务场景，想用 AI 降本提效的企业主 / 团队负责人",
              description:
                "你不需要成为技术专家，但你需要一套属于自己的 AI 自动化系统。我们帮你从 0 到 1 跑通它——跑不通我们兜底。",
            },
            {
              emoji: "✅",
              title: '试过各种 AI 工具但始终"跑不通最后一公里"的人',
              description:
                "你不缺学习能力，缺的是一个能根据你的具体场景帮你选型、设计、调通的人。我们就是那个人，而且 48 小时内响应你的任何卡点。",
            },
            {
              emoji: "✅",
              title: "想把 AI 自动化作为服务能力对外交付的个人 / 小团队",
              description:
                "你想接 AI 自动化的单子，但需要一个成功案例来证明自己。陪跑营就是你的第一个完整交付——不只帮你做出来，还确保你有能力独立复制。",
            },
          ].map((item, index) => (
            <Card
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="flex gap-4">
                <span className="text-2xl flex-shrink-0">{item.emoji}</span>
                <div>
                  <h3 className="font-heading text-lg font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}

          {/* 不适合的人 */}
          <Card className="p-6 bg-card/30 backdrop-blur-sm border-amber-500/20">
            <div className="flex gap-4">
              <span className="text-2xl flex-shrink-0">❌</span>
              <div>
                <h3 className="font-heading text-lg font-semibold mb-2 text-amber-400">
                  不适合：没有具体业务场景、只想泛泛了解 AI 的人
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  建议从{" "}
                  <button
                    className="text-purple-400 hover:underline"
                    onClick={() => (window.location.href = "/bootcamp")}
                  >
                    伴学营（¥1,999）
                  </button>{" "}
                  开始。陪跑营有结果承诺，所以我们也需要你有明确的落地方向。以后如果想升级陪跑营，伴学营费用全额抵扣。
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* FAQ区 */
/* ============================================ */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "我没有技术背景，能参加陪跑营吗？",
      answer:
        "可以。课程本身零编程门槛，导师会根据你的技术水平定制学习路径。陪跑营卖的不是技术培训，是落地结果。过程保障确保你每一步都不会卡住。",
    },
    {
      question: "60 天内一定能跑通吗？",
      answer:
        "我们的目标是确保你在 60 天内跑通至少一个核心业务流程。入营第一周就会和你确认验收标准，白纸黑字写清楚。如果 60 天内未达标，我们免费延长最多 30 天继续辅导直到跑通。如果第一周诊断后发现场景不可行，我们会坦诚沟通，调整方案或全额退款。",
    },
    {
      question: "和直接请外包做有什么区别？",
      answer:
        "外包给你一个黑盒，出了问题你改不了，业务变了你扩展不了。陪跑营给你的是三样东西：一套跑通的流程（结果保障）、自己能维护迭代的能力（可持续性保障）、以及一份清晰的后续路线图（《迭代指南》）。授人以鱼不如授人以渔，但我们连鱼也一起给你。",
    },
    {
      question: "中途太忙了跟不上怎么办？",
      answer:
        "可以申请最多 2 周的弹性冻结期，暂停计时，忙完后继续。这就是过程保障的弹性设计，不怕你临时有事。",
    },
    {
      question: "我已经是伴学营学员了，可以升级吗？",
      answer:
        "可以，伴学营费用全额抵扣。你只需补差价 ¥7,801 即可升级到陪跑营，享受全部三重保障。",
    },
    {
      question: "4 次 1v1 辅导怎么安排的？",
      answer:
        "分布在 4 个里程碑节点：第 1 周诊断、第 3 周检查、第 5-6 周联合辅导、第 8 周验收。每次 45-60 分钟，由 Alex 和 Michaell 根据议题分工协作。这是强制检查点，不是可选的。",
    },
    {
      question: "结营之后还有支持吗？",
      answer:
        "结营时会做双重验收（流程 + 能力），确保你自己能独立维护。同时输出《迭代指南》，给你 1-6 个月的优化路线图。课程永久访问，新模块自动解锁。你不会变成'离了导师就不行'的状态。",
    },
    {
      question: "和其他 AI 训练营有什么区别？",
      answer:
        "最大的区别就是我们敢做结果承诺。很多训练营是'教完就走'，你学没学会、能不能用是你的事。我们是入营第一天就确认验收标准，跑不通免费延期，不适合全额退款。另外我们是双导师——Alex 负责技术选型和搭建，Michaell 负责商业价值和落地策略。",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">
            常见问题
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-purple-500/10 overflow-hidden cursor-pointer transition-all duration-300 hover:border-purple-500/30"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              <div className="p-5 flex items-center justify-between gap-4">
                <h3 className="font-heading text-base font-semibold">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/30 pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 底部CTA区 */
/* ============================================ */
function CTASection() {
  return (
    <section id="cta-section" className="py-24 bg-card/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold">
            60 天后，你的业务里会多一个
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              7×24 小时的 AI 员工
            </span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            名额有限，每期仅接收 5 位学员以保证陪跑质量
            <br />
            当前活动价{" "}
            <span className="text-fuchsia-400 font-bold">¥9,800</span>（原价
            ¥19,987）
          </p>

          {/* 三重保障提醒 */}
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm">
              跑不通免费延期
            </span>
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm">
              场景不合适全额退款
            </span>
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm">
              每期限 5 人
            </span>
          </div>

          {/* 微信二维码 */}
          <Card className="p-10 bg-card/50 backdrop-blur-sm border-purple-500/20 inline-block">
            <div className="space-y-6">
              <div className="w-56 h-56 mx-auto bg-muted/20 rounded-lg flex items-center justify-center border-2 border-dashed border-purple-500/30">
                <div className="text-center space-y-2">
                  <div className="text-5xl">📱</div>
                  <div className="text-sm text-muted-foreground">微信二维码</div>
                  <div className="text-xs text-muted-foreground">
                    (请提供真实二维码)
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-lg">预约免费诊断</p>
                <p className="text-sm text-muted-foreground">
                  备注"陪跑营"优先回复
                </p>
              </div>
            </div>
          </Card>

          <div className="pt-4">
            <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
              预约后将有导师与你简要沟通业务场景，确认是否匹配后再决定是否入营。
              <br />
              <span className="text-purple-400">
                不做硬推销，不合适我们会直接告诉你。
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================ */
/* 页脚 */
/* ============================================ */
function Footer() {
  return (
    <footer className="py-12 border-t border-border/50 bg-card/30">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="font-heading text-xl font-bold mb-2">
              拥有贾维斯吧
            </div>
            <p className="text-sm text-muted-foreground">
              AI 自动化落地陪跑营 · 60 天，让 AI 在你的业务里跑起来
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground mb-2">
              暂时不适合陪跑营？
            </p>
            <button
              className="text-sm text-purple-400 hover:underline"
              onClick={() => (window.location.href = "/bootcamp")}
            >
              了解伴学营（¥1,999）→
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
