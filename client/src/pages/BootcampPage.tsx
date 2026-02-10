/**
 * n8n AI自动化与智能体训练营 - Landing Page
 * 设计风格:橙色主题,专业技术感,强调实战交付
 * 核心价值线:4周 → 可视化搭建 → 可独立部署运行的AI智能体 → 非编程者的AI钥匙
 * 全网唯一体系化n8n+AI Agent课程
 * 转化策略:价格锚定 + 社会证明 + 紧迫感 + 风险消除
 */

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Check, X, ChevronDown, ChevronUp, ArrowRight, Zap, Eye, Server, Workflow, Bot, Shield, Globe, Rocket, Clock, Code2, Layers, Target, Users, BookOpen, MessageCircle, Star, TrendingUp, Award, Gift, Timer, Flame, ShieldCheck, RefreshCw, Headphones, CalendarCheck } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function BootcampPage() {
  const [expandedStage, setExpandedStage] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // 倒计时 - 限时优惠
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, minutes: 27, seconds: 52 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) { days = 0; hours = 0; minutes = 0; seconds = 0; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToPrice = () => {
    document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFinalCta = () => {
    document.getElementById('final-cta-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* 返回按钮 */}
      <div className="container pt-8">
        <Link href="/">
          <Button variant="ghost" className="text-slate-400 hover:text-orange-400">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回首页
          </Button>
        </Link>
      </div>

      {/* ============================================ */}
      {/* Hero区 - 核心价值主张 + 紧迫感 */}
      {/* ============================================ */}
      <section className="container py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* 限时标签 */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-orange-500/15 to-red-500/15 border border-orange-500/30 rounded-full">
            <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
            <span className="text-orange-400 text-sm font-medium">全网唯一 · 体系化 n8n × AI Agent 实战课程</span>
            <span className="text-slate-500">|</span>
            <span className="text-red-400 text-sm font-semibold">首发优惠进行中</span>
          </div>

          {/* 主标题 */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <img
              src="/image/avatar-jarvis.png"
              alt="JARVIS"
              className="w-12 h-12 md:w-16 md:h-16 object-contain"
            />
            <span className="text-2xl md:text-3xl text-slate-400 font-light">+</span>
            <img
              src="/image/logo-n8n.png"
              alt="n8n"
              className="w-12 h-12 md:w-16 md:h-16 object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            <span className="text-white">6 周，从零搭建</span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              可独立部署运行的 AI 智能体
            </span>
          </h1>

          {/* 副标题 */}
          <p className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            不写一行代码，用 n8n 可视化工作流，搭建出<span className="text-orange-400 font-semibold">真正跑在服务器上的</span> AI 自动化系统
            <br />
            <span className="text-slate-400">—— 不是躺在本机上的 Demo，是 7×24 小时替您干活的生产力资产</span>
          </p>

          {/* 四个核心差异标签 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { icon: <Eye className="w-6 h-6" />, title: "可视化搭建", desc: "拖拽节点，所见即所得", color: "from-blue-500/20 to-blue-600/20", border: "border-blue-500/30", text: "text-blue-400" },
              { icon: <Server className="w-6 h-6" />, title: "可独立部署", desc: "部署到您自己的服务器", color: "from-green-500/20 to-green-600/20", border: "border-green-500/30", text: "text-green-400" },
              { icon: <Zap className="w-6 h-6" />, title: "可持续运行", desc: "7×24小时自动执行", color: "from-orange-500/20 to-orange-600/20", border: "border-orange-500/30", text: "text-orange-400" },
              { icon: <Shield className="w-6 h-6" />, title: "过程可控", desc: "每个节点清晰可调试", color: "from-purple-500/20 to-purple-600/20", border: "border-purple-500/30", text: "text-purple-400" }
            ].map((item, idx) => (
              <div key={idx} className={`p-5 rounded-xl bg-gradient-to-br ${item.color} border ${item.border} text-center space-y-2 hover:scale-105 transition-transform`}>
                <div className={`${item.text} flex justify-center`}>{item.icon}</div>
                <h3 className="text-white font-bold">{item.title}</h3>
                <p className="text-slate-400 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* 数据标签条 */}
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            {["8 章 60+ 课时", "40+ 即用工作流模板", "零编程门槛", "5 大模型生态全覆盖"].map((tag, idx) => (
              <span key={idx} className="px-4 py-2 bg-slate-800/60 border border-slate-700 rounded-full text-slate-300">{tag}</span>
            ))}
          </div>

          {/* Hero CTA - 带价格锚点 */}
          <div className="flex flex-col items-center gap-4 mt-8">
            <div className="flex items-center gap-3">
              <span className="text-slate-500 line-through text-lg">¥5,137</span>
              <span className="text-3xl md:text-4xl font-bold text-orange-400">¥1,999</span>
              <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded">省 ¥3,138</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 text-lg shadow-lg shadow-orange-500/30" onClick={scrollToPrice}>
                立即报名 · 锁定优惠价 →
              </Button>
              <Button size="lg" variant="outline" className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
                onClick={() => document.getElementById('curriculum-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                查看课程大纲
              </Button>
            </div>
            <p className="text-slate-500 text-sm">一次购买，终身学习 · 课程持续更新 · 社群长期答疑</p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 社会证明条 - 信任数据 */}
      {/* ============================================ */}
      <section className="py-8 border-y border-slate-800 bg-slate-900/50">
        <div className="container">
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { number: "500+", label: "n8n 社区成员", icon: <Users className="w-5 h-5" /> },
              { number: "40+", label: "可运行工作流", icon: <Workflow className="w-5 h-5" /> },
              { number: "5", label: "大模型生态覆盖", icon: <Globe className="w-5 h-5" /> },
              { number: "6 周", label: "从零到独立部署", icon: <Clock className="w-5 h-5" /> }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-center">
                <div className="text-orange-400/60">{item.icon}</div>
                <div>
                  <div className="text-2xl font-bold text-white">{item.number}</div>
                  <div className="text-xs text-slate-400">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 核心理念区 - "这门课到底在教什么" */}
      {/* ============================================ */}
      <section className="container py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">这门课到底在教什么？</h2>
            <p className="text-slate-400 text-lg max-w-3xl mx-auto">
              一句话：<span className="text-orange-400 font-semibold">教您用可视化的方式，搭建出可以独立运行的 AI 智能体系统</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-slate-800/40 border-slate-700 relative overflow-hidden group hover:border-orange-500/50 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6">
                  <Workflow className="w-7 h-7 text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">n8n = 您的 AI 编排引擎</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  n8n 是一个开源的可视化自动化平台，全球 50 万+ 用户。您不需要写代码——在画布上拖拽节点、连接数据流，就能搭建出完整的 AI 工作流。
                  <span className="block mt-2 text-orange-400/80 font-medium">它是非编程者进入 AI 自动化世界的那把钥匙。</span>
                </p>
              </div>
            </Card>

            <Card className="p-8 bg-slate-800/40 border-slate-700 relative overflow-hidden group hover:border-orange-500/50 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6">
                  <Bot className="w-7 h-7 text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">搭建的是"系统"，不是"玩具"</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  市面上大多数 AI 课程的终点是一个本地跑的聊天 Demo。我们的终点完全不同——您搭建的每一个工作流，都可以<span className="text-white font-medium">部署到服务器、7×24 小时运行、通过 API 对外提供服务</span>。
                  <span className="block mt-2 text-orange-400/80 font-medium">这是真正的生产级 AI 资产。</span>
                </p>
              </div>
            </Card>

            <Card className="p-8 bg-slate-800/40 border-slate-700 relative overflow-hidden group hover:border-orange-500/50 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6">
                  <Layers className="w-7 h-7 text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">自动化 + AI = 完整闭环</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  只懂 AI 不会自动化，您的 Agent 无法连接真实世界；只会自动化不懂 AI，您的流程缺少智能决策。这门课把两者深度融合——
                  <span className="block mt-2 text-orange-400/80 font-medium">让 AI 不只是"能聊天"，而是"能自己干活"。</span>
                </p>
              </div>
            </Card>
          </div>

          {/* 关键差异强调 */}
          <div className="mt-12 p-8 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20 rounded-2xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-3">为什么选 n8n，而不是 LangChain、Dify、Coze？</h3>
                <p className="text-slate-300 leading-relaxed">
                  LangChain 需要编程基础，Dify/Coze 只能在平台内运行——您搭建的东西不属于您。
                  <span className="text-orange-400 font-semibold"> n8n 是开源的</span>，您可以部署在自己的服务器上，数据完全自主可控。
                  您搭建的每一个工作流，都是<span className="text-white font-semibold">您自己的数字资产</span>，不依赖任何第三方平台。
                </p>
              </div>
              <div className="flex-shrink-0 grid grid-cols-2 gap-3 text-sm">
                {["开源免费", "私有部署", "数据自主", "零代码", "500+ 集成", "全球 50 万+用户"].map((label, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-slate-800/50 rounded-lg">
                    <span>✅</span>
                    <span className="text-slate-300">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 痛点共鸣区 */}
      {/* ============================================ */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              <span className="text-white">您是不是也卡在这里？</span>
            </h2>
            <p className="text-slate-400 text-center mb-12 text-lg">
              学了很多 AI，但始终<span className="text-orange-400 font-semibold">搭不出一个能用的东西</span>
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { emoji: "😩", title: "收藏了 100 篇 AI 教程，打开电脑还是不知道怎么开始", desc: "RAG、Agent、MCP……概念都懂了，但从来没有一个完整的东西跑起来过。您缺的不是知识，是一条从零到完整系统的路径。", highlight: "您需要的是一条完整的搭建路径" },
                { emoji: "🚫", title: "AI 教程全是 Python 代码，非程序员直接劝退", desc: "LangChain、CrewAI、AutoGen……光是环境配置就能消耗所有热情。您不想成为程序员，您只想让 AI 帮您干活。", highlight: "您需要的是不写代码也能搭建 AI 的方式" },
                { emoji: "🧩", title: "学了 AI 不会自动化，学了自动化不会接 AI", desc: "您想让 AI 自动读邮件、写报告、回客户消息——但没人教您怎么把 AI 和业务流程串起来，跑成一个完整的自动化链路。", highlight: "您需要的是自动化 × AI 的深度融合" },
                { emoji: "💀", title: "搭出来的东西只能在本机跑，关掉电脑就没了", desc: "好不容易跟着教程搭了个 Demo，结果只能在自己电脑上演示。不能部署、不能持续运行、不能对外服务——这不是资产，这是作业。", highlight: "您需要的是可部署、可运行的生产级系统" }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 bg-slate-800/30 border-slate-700 hover:border-orange-500/30 transition-all group">
                  <div className="text-3xl mb-3">{item.emoji}</div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.desc}</p>
                  <div className="px-3 py-2 bg-orange-500/10 rounded-lg">
                    <p className="text-orange-400 text-sm font-medium">→ {item.highlight}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 p-8 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 rounded-2xl text-center">
              <p className="text-xl text-white leading-relaxed max-w-3xl mx-auto">
                <span className="font-bold text-orange-400 text-2xl">这门课，就是为了解决以上所有问题而设计的。</span>
                <br /><br />
                我们把 AI Agent 的完整知识体系，搬到了 n8n 可视化平台上——
                <br />
                <span className="text-slate-300">您不需要写代码，但您搭建的每一个工作流，都能<span className="text-white font-semibold">独立部署、持续运行、对外服务</span>。</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* "您将搭建出什么" - 成果展示区 */}
      {/* ============================================ */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                6 周后，您将拥有这些<span className="text-orange-400">可运行的 AI 系统</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-3xl mx-auto">
                不是概念，不是笔记，不是 Demo——是真正部署在服务器上、7×24 小时运行的 AI 智能体
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <Bot className="w-8 h-8" />, title: "AI 首席资讯官", desc: "能读文件、抓邮件、浏览新闻、深度研究的多 Agent 协作系统", tags: ["Multi-Agent", "自动研究", "邮件集成"], level: "高级", levelColor: "text-red-400 bg-red-500/10" },
                { icon: <MessageCircle className="w-8 h-8" />, title: "WhatsApp 智能销售 Agent", desc: "7×24 小时自动回复客户咨询、推荐商品、处理订单的销售机器人", tags: ["即时通讯", "商业落地", "多模态"], level: "商业级", levelColor: "text-amber-400 bg-amber-500/10" },
                { icon: <Globe className="w-8 h-8" />, title: "网站 AI 智能客服", desc: "嵌入任意网站的 AI Chatbot，基于您的知识库回答用户问题", tags: ["RAG", "网站嵌入", "知识库"], level: "商业级", levelColor: "text-amber-400 bg-amber-500/10" },
                { icon: <Target className="w-8 h-8" />, title: "AI 自动获客系统", desc: "从 Google Map 抓取线索 → AI 分析特征 → 生成个性化破冰话术", tags: ["数据采集", "AI 分析", "自动触达"], level: "商业级", levelColor: "text-amber-400 bg-amber-500/10" },
                { icon: <BookOpen className="w-8 h-8" />, title: "RAG 知识库 Chatbot", desc: "基于向量数据库的智能问答系统，支持法律、医疗、教育等任意领域", tags: ["向量数据库", "语义搜索", "Qdrant"], level: "中级", levelColor: "text-blue-400 bg-blue-500/10" },
                { icon: <Zap className="w-8 h-8" />, title: "全能 Gmail Agent", desc: "自动读取、解析附件、智能回复、管理联系人的邮件处理系统", tags: ["MCP 协议", "工具调用", "邮件自动化"], level: "中级", levelColor: "text-blue-400 bg-blue-500/10" }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 bg-slate-800/40 border-slate-700 hover:border-orange-500/40 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-orange-400 group-hover:scale-110 transition-transform">{item.icon}</div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${item.levelColor}`}>{item.level}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, tidx) => (
                      <span key={tidx} className="text-xs px-2 py-1 bg-slate-700/50 text-slate-400 rounded">{tag}</span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-10 text-center">
              <p className="text-slate-400">
                以上只是课程中的<span className="text-orange-400 font-semibold"> 6 个代表性系统</span>，
                完整课程包含 <span className="text-white font-bold">40+ 个可直接导入运行的工作流模板</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 课程定位差异化对比 */}
      {/* ============================================ */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              <span className="text-white">和市面上的 AI 课程有什么不同？</span>
            </h2>
            <p className="text-slate-400 text-center mb-12 text-lg">
              全网唯一：一套将「工作流自动化」与「AI Agent」深度融合的体系课程
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="p-4 text-left text-slate-400 font-medium w-[15%]">维度</th>
                    <th className="p-4 text-left text-slate-500 font-medium w-[35%]">市面主流 AI 课程</th>
                    <th className="p-4 text-left text-orange-400 font-medium w-[50%]">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-orange-400" />
                        本训练营
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    ["技术门槛", "需要 Python + 框架学习（LangChain / CrewAI）", "零编程，n8n 可视化拖拽搭建"],
                    ["搭建方式", "在 IDE 里写代码、调 API", "在画布上拖拽节点、连接数据流——所见即所得"],
                    ["交付物", "代码片段、Jupyter Notebook", "40+ 可直接导入 n8n 运行的工作流模板"],
                    ["能否部署", "大多只能本地运行", "全部可部署到服务器，7×24 小时持续运行"],
                    ["过程可控性", "代码黑箱，出错难排查", "每个节点可视化，数据流向一目了然，逐步调试"],
                    ["AI 覆盖", "通常只用 OpenAI", "DeepSeek / Qwen / GPT / Gemini / Claude 五大生态"],
                    ["自动化能力", "几乎不涉及", "从数据采集、流程控制到 API 对接，系统掌握自动化底层能力"],
                    ["商业落地", "止步于 Demo", "WhatsApp 客服、网站机器人、自动获客——完整商业方案"]
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/30">
                      <td className="p-4 text-slate-300 font-medium">{row[0]}</td>
                      <td className="p-4 text-slate-500">{row[1]}</td>
                      <td className="p-4 text-orange-300 font-medium">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 p-6 bg-slate-800/50 border border-orange-500/20 rounded-xl text-center">
              <p className="text-xl text-white">
                <span className="font-bold text-orange-400">一句话概括：</span>
                别人教您"理解" AI Agent，我们教您<span className="font-bold text-orange-400">"拥有"</span> AI Agent。
              </p>
              <p className="text-slate-400 mt-2">
                学完这门课，您拥有的不是一堆笔记，而是一批可以持续运行、创造价值的 AI 自动化系统。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 三阶段课程体系 */}
      {/* ============================================ */}
      <section id="curriculum-section" className="py-20">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">三个阶段，从入门到独立部署</h2>
              <p className="text-slate-400 text-lg max-w-3xl mx-auto">
                每个阶段都采用「双轨制」教学——左侧是知识体系，右侧是与之对应的实战工作流。
                <br />
                <span className="text-orange-400 font-medium">学一个概念，就搭一个可运行的工作流。</span>
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 mb-12">
              {[
                { color: "bg-blue-500", text: "text-blue-400", label: "打基础" },
                { color: "bg-orange-500", text: "text-orange-400", label: "AI 进阶" },
                { color: "bg-amber-500", text: "text-amber-400", label: "商业落地" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  {idx > 0 && <div className="w-12 h-0.5 bg-slate-700" />}
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className={`text-sm ${item.text} font-medium`}>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              {/* 阶段一 */}
              <Card className="bg-slate-800/50 border-slate-700 overflow-hidden">
                <div className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors" onClick={() => setExpandedStage(expandedStage === 1 ? null : 1)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                        <span className="text-xl font-bold text-blue-400">01</span>
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white">打基础 —— 部署您自己的 n8n，掌握自动化底盘</h3>
                        <p className="text-slate-400 mt-1 text-sm">第一 ~ 三章 ｜ 约 25 课时 ｜ 7 个工作流模板 ｜ <span className="text-blue-400">完成后：您拥有了自己的自动化平台</span></p>
                      </div>
                    </div>
                    {expandedStage === 1 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                  </div>
                </div>
                {expandedStage === 1 && (
                  <div className="p-6 pt-0 space-y-6">
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-slate-300 leading-relaxed">
                        <span className="font-bold text-blue-400">阶段目标：</span> 在您自己的服务器上部署 n8n 平台，掌握自动化工作流的底层逻辑——数据流转、外部连接、流程控制。
                        <span className="text-white font-medium"> 完成这个阶段，您将拥有独立搭建任意自动化流程的基础能力，并且已经搭建出您的第一个 AI Agent。</span>
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg font-bold text-blue-400 mb-4">📚 课程知识线</h4>
                        <div className="space-y-4">
                          {[
                            { chapter: "第一章 · AI 智能体认知课", points: ["从大语言模型到 AI Agent 的行业演进全景", "为什么 n8n 是非编程者进入 AI 自动化的最佳选择", "上手即搭：第一个具备对话 + 新闻查询 + 天气查询的 AI Agent"] },
                            { chapter: "第二章 · 部署您自己的 n8n 平台", points: ["5 种部署方式全覆盖（本地 / Docker / 云服务商 / 阿里云）", "每种方式标注难度等级，按需选择", "特别解决：国内环境下 n8n 镜像拉取的落地方案"] },
                            { chapter: "第三章 · 打通自动化任督二脉", points: ["26 个核心节点精讲：数据操作、逻辑判断、API 调用", "9 种数据处理套路一次掌握", "Webhook + 文件操作 + 错误监控，打通本地与云端"] }
                          ].map((item, idx) => (
                            <div key={idx} className="p-4 bg-slate-800/50 rounded-lg">
                              <h5 className="font-bold text-white mb-2">{item.chapter}</h5>
                              <ul className="space-y-1">
                                {item.points.map((point, pidx) => (
                                  <li key={pidx} className="text-sm text-slate-400 flex items-start gap-2">
                                    <Check className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-blue-400 mb-4">🔧 实战工作流线</h4>
                        <div className="space-y-3">
                          {[
                            { name: "AI Agent 对话工作流", skill: "对接 DeepSeek，搭建您的第一个能对话、查新闻、查天气的 AI Agent" },
                            { name: "自动订单采集工作流", skill: "打通 Google Sheet，实现表单数据自动入库" },
                            { name: "9 种数据操作演练工作流", skill: "一次掌握 n8n 全部数据处理套路" },
                            { name: "智能订单处理工作流", skill: "If 判断 + Gmail 发送，自动化订单确认与通知" },
                            { name: "本地文件操作工作流", skill: "Webhook + 文件读写，打通本地与云端的数据通道" },
                            { name: "错误追踪监控工作流", skill: "工作流异常自动告警与问题定位" }
                          ].map((wf, idx) => (
                            <div key={idx} className="p-3 bg-slate-800/50 rounded border-l-4 border-blue-500">
                              <p className="font-medium text-white text-sm">{wf.name}</p>
                              <p className="text-xs text-slate-400 mt-1">{wf.skill}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 p-4 bg-blue-500/10 rounded-lg">
                          <h5 className="font-bold text-blue-400 mb-2">✅ 阶段交付清单</h5>
                          <ul className="space-y-1 text-sm text-slate-300">
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-blue-400 mt-0.5" />拥有自己的 n8n 平台（本地或云端均可）</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-blue-400 mt-0.5" />掌握 26 个核心节点的使用方法</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-blue-400 mt-0.5" />能独立搭建包含数据采集、逻辑判断、API 调用的自动化流程</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-blue-400 mt-0.5" />获得 7 个可复用的基础工作流模板</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              {/* 阶段二 */}
              <Card className="bg-slate-800/50 border-slate-700 overflow-hidden">
                <div className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors" onClick={() => setExpandedStage(expandedStage === 2 ? null : 2)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                        <span className="text-xl font-bold text-orange-400">02</span>
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white">AI 进阶 —— 掌握 Agent 四大核心技术栈</h3>
                        <p className="text-slate-400 mt-1 text-sm">第四 ~ 七章 ｜ 约 35 课时 ｜ 22 个工作流模板 ｜ <span className="text-orange-400">完成后：您能搭建任意 AI Agent</span></p>
                      </div>
                    </div>
                    {expandedStage === 2 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                  </div>
                </div>
                {expandedStage === 2 && (
                  <div className="p-6 pt-0 space-y-6">
                    <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                      <p className="text-slate-300 leading-relaxed">
                        <span className="font-bold text-orange-400">阶段目标：</span> 系统掌握 AI Agent 的四大核心技术栈——大语言模型接入、RAG 知识增强、MCP 协议工具调用、Multi-Agent 多智能体协作。
                        <span className="text-white font-medium"> 每个技术模块都有对应的可运行工作流，让您在 n8n 中完整复刻业界最前沿的 Agent 架构。</span>
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg font-bold text-orange-400 mb-4">📚 课程知识线</h4>
                        <div className="space-y-4 text-sm">
                          {[
                            { chapter: "第四章 · 把 LLM 大模型融入工作流", points: ["AI 自动化工作流 vs AI 智能体工作流的本质区别", "大语言模型接入实战：Basic LLM Chain、结构化输出、HTML 卡片生成", "API 成本意识建立：DeepSeek 的费用构成与优化策略", "海外模型选型指南：OpenAI / Anthropic / Gemini / Groq 四大家族对比", "多模态实战三连：PDF 文本提取 → Gemini 多模态解析 → Qwen-VL 图片识别"] },
                            { chapter: "第五章 · RAG + 向量数据库 + 长期记忆", points: ["Agent 能力分层与推理范式深入：ReAct、ReWOO、Anthropic 搭建原则", "向量数据库从零入门：语义搜索原理、Qdrant 实操", "RAG 双场景实战：电影推荐机器人 + 法律知识库 Chatbot", "RAG 工程化：构建 Evaluation 评测体系", "国产平替方案：Qwen3 Embedding——完全免费的国产 RAG 解法", "Agent 记忆系统：CoALA 架构 + Supabase 永久记忆实现"] },
                            { chapter: "第六章 · MCP 协议 —— 让 Agent 拥有无限工具", points: ["MCP 核心架构全解：两种模式、三种能力", "三种 MCP 服务配置方式全覆盖", "搭建旅游助手 Agent + Claude Desktop MCP 集成", "在 n8n 上搭建自己的 MCP Server", "综合大作业：全能 Gmail Agent"] },
                            { chapter: "第七章 · Multi-Agent 多智能体协作", points: ["Multi-Agent 协作模式与行业最佳实践", "n8n vs LangGraph：为什么可视化编排更适合 Multi-Agent", "搭建 Research Agent：集成顶级搜索引擎的自动研究智能体", "终极项目：AI 首席资讯官——多 Agent 协作系统"] }
                          ].map((item, idx) => (
                            <div key={idx} className="p-4 bg-slate-800/50 rounded-lg">
                              <h5 className="font-bold text-white mb-2">{item.chapter}</h5>
                              <ul className="space-y-1">
                                {item.points.map((point, pidx) => (
                                  <li key={pidx} className="text-slate-400 flex items-start gap-2">
                                    <Check className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-orange-400 mb-4">🤖 实战工作流线</h4>
                        <div className="space-y-2 text-sm max-h-[600px] overflow-y-auto pr-2">
                          {[
                            "AI 节点分类演示工作流", "每日 AI 新闻卡片生成器", "PDF 文本信息提取工作流", "Gemini 多模态解析工作流", "Qwen-VL 图片识别工作流",
                            "电影推荐 RAG 工作流", "法律知识库 RAG 工作流", "RAG 评测 Evaluation 工作流", "Qwen Embedding RAG 工作流", "Metadata 增强 RAG 工作流",
                            "永久记忆 Chatbot 工作流", "MCP 旅游助手 Agent", "全能 Gmail Agent（含 3 个子工作流）", "轻量级 Research Agent", "AI 首席资讯官系统（含 4 个子 Agent 工作流）"
                          ].map((wf, idx) => (
                            <div key={idx} className="p-2 bg-slate-800/50 rounded border-l-4 border-orange-500">
                              <p className="text-white">{idx + 1}. {wf}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 p-4 bg-orange-500/10 rounded-lg">
                          <h5 className="font-bold text-orange-400 mb-2">✅ 阶段交付清单</h5>
                          <ul className="space-y-1 text-sm text-slate-300">
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />掌握五大模型家族的接入方法与成本优化策略</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />能独立搭建 RAG 知识库系统并进行质量评测</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />理解并实操 MCP 协议，让 Agent 调用任意外部工具</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />具备 Multi-Agent 多智能体架构设计与搭建能力</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              {/* 阶段三 */}
              <Card className="bg-slate-800/50 border-slate-700 overflow-hidden">
                <div className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors" onClick={() => setExpandedStage(expandedStage === 3 ? null : 3)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                        <span className="text-xl font-bold text-amber-400">03</span>
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white">商业落地 —— 让 AI Agent 在真实业务中创造收入</h3>
                        <p className="text-slate-400 mt-1 text-sm">第八章 ｜ 约 10 课时 ｜ 7 个商业级工作流 ｜ <span className="text-amber-400">完成后：您能向客户交付 AI 方案</span></p>
                      </div>
                    </div>
                    {expandedStage === 3 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                  </div>
                </div>
                {expandedStage === 3 && (
                  <div className="p-6 pt-0 space-y-6">
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-slate-300 leading-relaxed">
                        <span className="font-bold text-amber-400">阶段目标：</span> 将前两个阶段的全部技术能力，转化为可直接交付的商业产品。
                        聚焦即时通讯生态对接（WhatsApp）、网站智能客服嵌入、AI 驱动的主动获客三大高价值商业场景。
                        <span className="text-white font-medium"> 完成这个阶段，您将拥有可以直接向客户报价交付的 AI 自动化解决方案。</span>
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg font-bold text-amber-400 mb-4">📚 课程知识线</h4>
                        <div className="space-y-4">
                          {[
                            { title: "场景一：即时通讯 × AI Agent —— WhatsApp 生态", points: ["WhatsApp 与 n8n 基础对接全流程", "商业级案例：7×24 小时蛋糕店销售 Agent", "多模态升级：接入语音理解能力"] },
                            { title: "场景二：网站智能客服", points: ["为任意网站嵌入 AI Chatbot", "从搭建到部署上线的完整交付流程"] },
                            { title: "场景三：AI 驱动的主动获客", points: ["使用 Apify 批量抓取潜在客户线索", "AI 自动分析线索特征，生成个性化破冰话术", "从线索采集 → AI 分析 → 个性化触达的完整获客闭环"] }
                          ].map((item, idx) => (
                            <div key={idx} className="p-4 bg-slate-800/50 rounded-lg">
                              <h5 className="font-bold text-white mb-2">{item.title}</h5>
                              <ul className="space-y-1">
                                {item.points.map((point, pidx) => (
                                  <li key={pidx} className="text-sm text-slate-400 flex items-start gap-2">
                                    <Check className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-amber-400 mb-4">💼 商业工作流线</h4>
                        <div className="space-y-3">
                          {[
                            { name: "WhatsApp 蛋糕店售前 Agent（含 3 个子工作流）", desc: "7×24 小时 C 端销售机器人——可迁移至任何零售 / 服务行业" },
                            { name: "网站嵌入式 AI Chatbot", desc: "官网 / 落地页智能客服——适用于任意有网站的企业" },
                            { name: "Google Map 线索抓取 + AI 个性化破冰", desc: "主动获客自动化——适用于 B2B 销售、本地服务等获客场景" }
                          ].map((wf, idx) => (
                            <div key={idx} className="p-4 bg-slate-800/50 rounded border-l-4 border-amber-500">
                              <p className="font-medium text-white">{wf.name}</p>
                              <p className="text-sm text-slate-400 mt-2">{wf.desc}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 p-4 bg-amber-500/10 rounded-lg">
                          <h5 className="font-bold text-amber-400 mb-2">✅ 阶段交付清单</h5>
                          <ul className="space-y-1 text-sm text-slate-300">
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />掌握 WhatsApp Business API 与 n8n 的完整对接能力</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />具备为任意网站快速部署 AI 智能客服的能力</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />拥有一套从线索抓取到 AI 破冰的自动获客系统</li>
                            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />获得 3 套完整商业级工作流方案</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 数据亮点总览 */}
      {/* ============================================ */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              <span className="text-white">您将带走的，不只是知识</span>
            </h2>
            <p className="text-slate-400 text-center mb-12 text-lg">
              而是一整套<span className="text-orange-400 font-semibold">可以立刻投入使用的 AI 自动化资产</span>
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { number: "40+", unit: "工作流模板", desc: "全部可导入 n8n、可部署运行、可商业复用", icon: <Workflow className="w-6 h-6" /> },
                { number: "8", unit: "章体系课程", desc: "从认知到部署到商业落地的完整路径", icon: <BookOpen className="w-6 h-6" /> },
                { number: "60+", unit: "节课时", desc: "每节 15-30 分钟，碎片时间可学", icon: <Clock className="w-6 h-6" /> },
                { number: "5", unit: "大模型生态", desc: "DeepSeek / Qwen / GPT / Gemini / Claude", icon: <Bot className="w-6 h-6" /> },
                { number: "3", unit: "大商业场景", desc: "WhatsApp 客服 · 网站机器人 · 自动获客", icon: <Rocket className="w-6 h-6" /> },
                { number: "1", unit: "套完整能力", desc: "从搭建到部署到运维的端到端 AI 自动化能力", icon: <Target className="w-6 h-6" /> }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 bg-slate-800/40 border-slate-700 text-center hover:border-orange-500/50 transition-all group">
                  <div className="text-orange-400/60 flex justify-center mb-3 group-hover:text-orange-400 transition-colors">{item.icon}</div>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent mb-2">{item.number}</div>
                  <div className="text-lg font-bold text-white mb-2">{item.unit}</div>
                  <div className="text-sm text-slate-400">{item.desc}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 💰 价格锚定 + 价值拆解区（核心转化区） */}
      {/* ============================================ */}
      <section id="pricing-section" className="py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                您的投入 vs 您的收获
              </h2>
              <p className="text-slate-400 text-lg">
                算一笔账：这门课到底值不值？
              </p>
            </div>

            {/* 价值拆解 */}
            <Card className="p-8 md:p-10 bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-orange-500/30 border-2 relative overflow-hidden">
              {/* 推荐标签 */}
              <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500 to-amber-600 text-white text-sm font-bold px-6 py-2 rounded-bl-xl">
                最受欢迎
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">n8n AI 自动化伴学营</h3>
                <p className="text-slate-400">完整课程 + 1 年社群陪伴 + 持续更新</p>
              </div>

              {/* 价值拆解表 - 核心产品价值 */}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-blue-500 rounded"></span>
                  核心产品价值
                </h4>
                <p className="text-slate-500 text-sm mb-3">课程 + 服务</p>
                <div className="space-y-3">
                  {[
                    { item: "n8n AI 自动化完整课程（8 章 60+ 课时）", value: "¥1,999" },
                    { item: "1 年深度 1v1 答疑", value: "¥800" },
                    { item: "每周干货分享（52 周）", value: "¥800" },
                    { item: "打卡机制 + 学习节奏 + 作业批改", value: "¥400" }
                  ].map((row, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-blue-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm md:text-base">{row.item}</span>
                      </div>
                      <span className="text-slate-400 font-medium text-sm whitespace-nowrap ml-4">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-slate-700/30">
                  <span className="text-slate-500 text-sm">小计</span>
                  <span className="text-blue-400 font-bold">¥3,999</span>
                </div>
              </div>

              {/* 价值拆解表 - 增值服务价值 */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-amber-500 rounded"></span>
                  增值服务
                </h4>
                <p className="text-slate-500 text-sm mb-3">赠送资源</p>
                <div className="space-y-3">
                  {[
                    { item: "1 年知识星球会员 + 工作流广场", value: "¥588" },
                    { item: "贾维斯 API 500 点", value: "¥550" }
                  ].map((row, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-amber-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm md:text-base">{row.item}</span>
                      </div>
                      <span className="text-slate-400 font-medium text-sm whitespace-nowrap ml-4">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-slate-700/30">
                  <span className="text-slate-500 text-sm">小计</span>
                  <span className="text-amber-400 font-bold">¥1,138</span>
                </div>
              </div>

              {/* 总价与活动价 */}
              <div className="bg-slate-900/60 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-400">总价值</span>
                  <span className="text-slate-400 text-lg">¥5,137</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-400">您省下了</span>
                  <span className="text-green-400 font-bold text-lg">- ¥3,138</span>
                </div>
                <div className="h-px bg-slate-700 my-3" />
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold text-lg">首发活动价</span>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500 line-through text-xl">¥5,137</span>
                    <span className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">¥1,999</span>
                  </div>
                </div>
              </div>

              {/* 限时倒计时 */}
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mb-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Timer className="w-5 h-5 text-red-400 animate-pulse" />
                    <span className="text-red-400 font-bold">首发优惠倒计时</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[
                      { value: timeLeft.days, label: "天" },
                      { value: timeLeft.hours, label: "时" },
                      { value: timeLeft.minutes, label: "分" },
                      { value: timeLeft.seconds, label: "秒" }
                    ].map((t, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-xl font-bold text-red-400 font-mono">{String(t.value).padStart(2, '0')}</span>
                        </div>
                        <span className="text-red-400/60 text-xs">{t.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-red-400/80 text-sm text-center mt-3">
                  优惠结束后将恢复原价 ¥5,137，后续每次课程更新都可能调价
                </p>
              </div>

              {/* CTA */}
              <Button size="lg" className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-lg py-6 shadow-lg shadow-orange-500/30" onClick={scrollToFinalCta}>
                立即加入伴学营 · ¥1,999 →
              </Button>

              {/* 保障条 */}
              <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-green-400" />
                  <span>课程永久更新</span>
                </div>
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-green-400" />
                  <span>1 年社群答疑</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                  <span>一次购买终身学习</span>
                </div>
              </div>
            </Card>

            {/* 价值对比 - 算账 */}
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "自学成本",
                  cost: "3-6 个月",
                  desc: "在 YouTube、GitHub 上零散学习，缺乏体系，大量试错，最后可能还是搭不出完整系统",
                  icon: <Clock className="w-6 h-6" />,
                  color: "border-slate-700"
                },
                {
                  title: "外包一个 AI 自动化方案",
                  cost: "¥5,000 - 30,000",
                  desc: "每个场景都要付费，不懂原理无法迭代，永远依赖外包",
                  icon: <Code2 className="w-6 h-6" />,
                  color: "border-slate-700"
                },
                {
                  title: "本训练营",
                  cost: "¥1,999 / 4 周",
                  desc: "体系化学会搭建能力，40+ 模板拿来就用，一次学会终身受益",
                  icon: <Award className="w-6 h-6" />,
                  color: "border-orange-500/50"
                }
              ].map((item, idx) => (
                <Card key={idx} className={`p-6 bg-slate-800/40 ${item.color} text-center`}>
                  <div className={`flex justify-center mb-3 ${idx === 2 ? 'text-orange-400' : 'text-slate-500'}`}>{item.icon}</div>
                  <h4 className="text-white font-bold mb-2">{item.title}</h4>
                  <div className={`text-2xl font-bold mb-3 ${idx === 2 ? 'text-orange-400' : 'text-slate-400'}`}>{item.cost}</div>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 适合谁学 + 风险消除 */}
      {/* ============================================ */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              <span className="text-white">这门课适合您吗？</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: <Check className="w-6 h-6 text-green-400" />, title: "想入局 AI 但被代码劝退的人", desc: "您对 AI 充满兴趣，但不是程序员。您需要的是一条不依赖编程就能真正上手 AI Agent 的路径。n8n 的可视化方式，就是为您设计的。" },
                { icon: <Check className="w-6 h-6 text-green-400" />, title: "有业务场景，想用 AI 提效的创业者 / 运营者", desc: "您有客户、有产品、有流程，缺的是一个能 7×24 小时干活的 AI 助手。这门课直接给您可部署运行的方案——拿来就用。" },
                { icon: <Check className="w-6 h-6 text-green-400" />, title: "想转型 AI 自动化赛道的自由职业者", desc: "「AI + 自动化」的组合能力在市场上极度稀缺。学完这门课，您可以为企业客户提供 AI 自动化方案的搭建与交付服务——这是一个正在爆发的市场。" },
                { icon: <Check className="w-6 h-6 text-green-400" />, title: "已经在用 n8n 但想深入 AI 方向的老用户", desc: "从基础自动化进阶到 RAG、MCP、Multi-Agent，这门课帮您把 n8n 的 AI 能力完全吃透，搭建出真正的智能体系统。" }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">{item.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="mt-6 p-6 bg-red-500/10 border-red-500/30">
              <div className="flex items-start gap-4">
                <X className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-red-400 mb-2">不适合：</h3>
                  <p className="text-slate-300 text-sm">只想了解概念但不打算动手的人。这是一门实战课，每章都需要您跟着搭建工作流——学完就要有东西跑起来。</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 学习方式与交付 */}
      {/* ============================================ */}
      {/* 社区陪伴体系 */}
      {/* ============================================ */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              <span className="text-white">您不是一个人在学</span>
            </h2>
            <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
              购买即加入完整的<span className="text-amber-400 font-semibold">社区陪伴体系</span>——从答疑到打卡到每周干货，确保您学得会、跟得上、用得好
            </p>

            {/* 核心陪伴体系 - 四大板块 */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {/* 1v1 答疑群 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl blur-sm group-hover:blur-md transition-all" />
                <Card className="relative p-6 bg-slate-800/80 border-amber-500/30 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white">AI 自动化训练营 · 1v1 答疑群</h3>
                        <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full font-medium">购买即入</span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-3">
                        购买课程后立即加入专属答疑群。搭建过程中遇到任何问题——节点配置、API 对接、部署报错——直接在群里提问，导师 1v1 解答，不让您卡在任何一步。
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">导师实时答疑</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">问题截图诊断</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">搭建思路指导</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* 知识星球 1 年权益 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl blur-sm group-hover:blur-md transition-all" />
                <Card className="relative p-6 bg-slate-800/80 border-blue-500/30 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                      <Star className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white">知识星球 · 1 年完整权益</h3>
                        <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full font-medium">自动解锁</span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-3">
                        购买即获得 1 年「拥有贾维斯吧」知识星球会员。解锁全年 <span className="text-blue-400 font-medium">52 期 AI 自动化每周干货分享</span> + 工作流广场——持续获取最新的 n8n 实战案例、工作流模板和行业动态。
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">52 期周刊</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">工作流广场</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">行业案例</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* 打卡社群 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl blur-sm group-hover:blur-md transition-all" />
                <Card className="relative p-6 bg-slate-800/80 border-green-500/30 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <CalendarCheck className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white">打卡机制 + 学习节奏保障</h3>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-3">
                        关键节点设有打卡作业：部署 n8n → 搭建第一个 Agent → 部署 Gmail 全能 Agent → 完成商业级项目。每完成一个里程碑，您就离独立交付 AI 方案更近一步。社群同学互相督促，不掉队。
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">阶段打卡</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">里程碑驱动</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">同伴互助</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* 持续更新 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-violet-500/20 rounded-xl blur-sm group-hover:blur-md transition-all" />
                <Card className="relative p-6 bg-slate-800/80 border-purple-500/30 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <RefreshCw className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white">课程持续更新 · 一次购买终身受益</h3>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-3">
                        AI 技术日新月异，n8n 平台持续迭代——我们的课程也一样。新节点、新模型、新玩法，持续更新到课程中。您今天买的不只是 60+ 节课，而是一个<span className="text-purple-400 font-medium">持续增值的 AI 自动化知识库</span>。
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">永久更新</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">新模块自动解锁</span>
                        <span className="px-2.5 py-1 bg-slate-700/60 text-slate-300 text-xs rounded-full">终身学习</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* 2+4 周学习旅程时间线 */}
            <div className="bg-gradient-to-r from-slate-800/60 via-slate-800/80 to-slate-800/60 border border-slate-700/50 rounded-2xl p-8 md:p-10">
              <h3 className="text-xl font-bold text-white text-center mb-2">您的 6 周学习旅程</h3>
              <p className="text-slate-400 text-sm text-center mb-8">2 周自动化筑基 + 4 周 AI 核心课程 = 完整的 AI 自动化能力</p>

              {/* 阶段一：知识星球筑基 */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full">
                    <span className="text-blue-400 text-xs font-bold">阶段一 · 知识星球筑基</span>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-2">
                  {[
                    { week: "第 1 周", action: "安装部署 n8n · 熟悉平台界面与核心概念", icon: "⚙️", detail: "在知识星球跟着教程完成 n8n 私有部署" },
                    { week: "第 2 周", action: "自动化筑基 · 掌握节点体系与数据流", icon: "🔧", detail: "搭建第一批自动化工作流，打好底盘" }
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-xl border border-slate-700/50">
                      <div className="text-2xl mt-0.5">{step.icon}</div>
                      <div>
                        <div className="text-blue-400 font-bold text-sm">{step.week}</div>
                        <div className="text-white text-sm font-medium mt-1">{step.action}</div>
                        <div className="text-slate-500 text-xs mt-1">{step.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 分隔箭头 */}
              <div className="flex items-center justify-center gap-3 my-6">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
                <div className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full">
                  <span className="text-amber-400 text-sm font-bold">筑基完成 → 进入 AI 核心课程</span>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
              </div>

              {/* 阶段二：AI 训练营核心 */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full">
                    <span className="text-amber-400 text-xs font-bold">阶段二 · AI 训练营核心课程</span>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-amber-500/30 to-transparent" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-2">
                  {[
                    { week: "第 3 周", action: "接入核心大语言模型 API · 搭建首个 AI Agent", icon: "🤖", detail: "DeepSeek / GPT / Qwen 对接实战 + 成本控制与模型选型策略" },
                    { week: "第 4 周", action: "RAG 知识库 · 让 Agent 拥有专业知识", icon: "📚", detail: "向量数据库 + 文档分块 + 语义搜索" },
                    { week: "第 5 周", action: "MCP + 记忆系统 · Agent 能力全面进阶", icon: "🧠", detail: "工具调用 + 永久记忆 + Multi-Agent 协作" },
                    { week: "第 6 周", action: "商业级项目交付 · 独立部署上线", icon: "🚀", detail: "WhatsApp 客服 / 网站机器人 / 自动获客" }
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-xl border border-amber-500/10">
                      <div className="text-2xl mt-0.5">{step.icon}</div>
                      <div>
                        <div className="text-amber-400 font-bold text-sm">{step.week}</div>
                        <div className="text-white text-sm font-medium mt-1">{step.action}</div>
                        <div className="text-slate-500 text-xs mt-1">{step.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-center text-slate-500 text-xs mt-8">每节课 15-30 分钟 · 搭配可导入的工作流 JSON 文件 · 边学边搭建 · 当场出成果</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 技术栈全景图 */}
      {/* ============================================ */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              <span className="text-white">一门课，覆盖 AI Agent 完整技术栈</span>
            </h2>
            <p className="text-slate-400 text-center mb-12">从平台部署到商业落地的全链路技术能力</p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "核心平台", items: ["n8n 部署", "节点体系", "数据流", "工作流管理", "错误监控"], color: "border-blue-500/30", titleColor: "text-blue-400" },
                { title: "大语言模型", items: ["DeepSeek", "Qwen", "OpenAI GPT", "Claude", "Gemini", "Groq"], color: "border-orange-500/30", titleColor: "text-orange-400" },
                { title: "多模态能力", items: ["PDF 文本提取", "Gemini 视觉理解", "Qwen-VL 图片识别", "语音转文字"], color: "border-purple-500/30", titleColor: "text-purple-400" },
                { title: "RAG 知识增强", items: ["向量嵌入", "Qdrant", "文档分块", "Metadata 优化", "Evaluation 评测"], color: "border-green-500/30", titleColor: "text-green-400" },
                { title: "工具调用 & 记忆", items: ["MCP 协议", "SSE / HTTP / Stdio", "MCP Server 搭建", "CoALA 记忆架构", "Supabase 永久记忆"], color: "border-cyan-500/30", titleColor: "text-cyan-400" },
                { title: "商业生态对接", items: ["WhatsApp API", "网站 Chatbot", "Apify 数据采集", "Google Sheet", "Gmail"], color: "border-amber-500/30", titleColor: "text-amber-400" }
              ].map((category, idx) => (
                <Card key={idx} className={`p-5 bg-slate-800/40 border ${category.color}`}>
                  <h3 className={`text-base font-bold ${category.titleColor} mb-3`}>{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item, iidx) => (
                      <span key={iidx} className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600">{item}</span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FAQ */}
      {/* ============================================ */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              <span className="text-white">常见问题 FAQ</span>
            </h2>
            <div className="space-y-4">
              {[
                { q: "完全没有编程基础，能学会吗？", a: "可以。这正是这门课最核心的价值——我们使用 n8n 可视化平台，所有操作都在画布上通过拖拽节点完成。您需要的是逻辑思维能力，而不是编程能力。课程中搭建的每一个 AI Agent，都是在可视化界面上完成的。" },
                { q: "搭建出来的工作流真的能独立运行吗？不是只能在本机演示？", a: "这正是我们和其他 AI 课程最大的区别。n8n 可以部署在您自己的服务器上（课程第二章会教您 5 种部署方式），您搭建的所有工作流都可以 7×24 小时持续运行，通过 Webhook 对外提供服务。这不是 Demo，是真正的生产级系统。" },
                { q: "n8n 平台是免费的吗？", a: "n8n 是开源项目，自部署完全免费。课程第二章会详细教您 5 种部署方式，包括最低成本的云端方案和完全免费的本地方案。您搭建的一切都属于您自己，不依赖任何第三方平台。" },
                { q: "课程覆盖国产模型吗？在国内环境能用吗？", a: "全面覆盖。课程专门讲解了 DeepSeek 和 Qwen（通义千问）系列模型的接入，包括 Qwen-VL 多模态和 Qwen3 Embedding 向量模型。部署章节也专门解决了国内阿里云环境下的适配难题。" },
                { q: "和 Dify、Coze 这类平台有什么区别？", a: "Dify 和 Coze 是托管平台——您搭建的东西运行在别人的服务器上，数据不在您手里，平台规则随时可能变化。n8n 是开源的，您可以部署在自己的服务器上，数据完全自主可控。您搭建的每一个工作流都是您自己的数字资产。" },
                { q: "学完能做什么？能变现吗？", a: "学完您将具备「端到端 AI 自动化方案搭建」的能力。您可以：为自己的业务搭建 AI 自动化系统（客服、获客、数据处理等）；为企业客户提供 AI 自动化方案的搭建与交付服务；在 AI 自动化赛道建立稀缺的复合能力壁垒。" },
                { q: "工作流模板可以用于商业项目吗？", a: "可以。全部 40+ 工作流模板都可以直接导入您的 n8n 平台，根据业务需求修改后用于商业交付。这些模板本身就是按商业场景设计的。" },
                { q: "已经买了其他 AI 课程，还有必要学吗？", a: "如果您学完其他课程后，仍然没有一个可以独立运行的 AI 系统，那说明您缺的不是知识，而是一条从学到用的完整路径。这门课的终点不是「您理解了 AI」，而是「您拥有了可运行的 AI 系统」。" }
              ].map((item, idx) => (
                <Card key={idx} className="bg-slate-800/50 border-slate-700 overflow-hidden pt-0 pb-0">
                  <div className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors" onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white pr-4">{item.q}</h3>
                      {expandedFaq === idx ? <ChevronUp className="text-slate-400 flex-shrink-0" /> : <ChevronDown className="text-slate-400 flex-shrink-0" />}
                    </div>
                  </div>
                  {expandedFaq === idx && (
                    <div className="px-6 pb-6">
                      <p className="text-slate-300 leading-relaxed">{item.a}</p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 最终 CTA - 强转化 */}
      {/* ============================================ */}
      <section id="final-cta-section" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column: Main CTA */}
              <div className="text-left space-y-8">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  <span className="text-white">AI应用落地的捷径，</span>
                  <br />
                  <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">就在这里</span>
                </h2>

                <p className="text-xl text-slate-300 leading-relaxed">
                  您不需要成为程序员，也不需要理解复杂的框架代码。
                  <br />
                  您只需要 <span className="text-orange-400 font-bold">4 周时间</span>，跟着课程一步步搭建——
                  <br />
                  <span className="text-white font-semibold">就能手搓出自己的 AI 各种智能体，让它 7×24 小时替您工作，逐步解放自己的双手。</span>
                </p>

                {/* 价格再次展示 */}
                <div className="flex items-center gap-4 pt-4">
                  <span className="text-slate-500 line-through text-2xl">¥5,137</span>
                  <span className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">¥1,999</span>
                  <span className="px-3 py-1 bg-red-500/20 text-red-400 text-sm font-bold rounded-full">首发优惠</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-12 text-lg shadow-lg shadow-orange-500/30" >
                    立即加入伴学营 · ¥1,999 →
                  </Button>
                </div>

                {/* 保障承诺 */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span>一次购买，终身学习</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 text-green-400" />
                    <span>课程持续更新</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-green-400" />
                    <span>40+ 工作流模板即买即用</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Consultation / QR Code */}
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/30 transition-all duration-300">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">课程咨询 & 交流</h3>
                    <p className="text-slate-400 text-base">
                      添加我的企业微信，直接与我沟通
                    </p>
                  </div>

                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg opacity-30 group-hover:opacity-50 blur transition duration-200"></div>
                    <div className="relative bg-white p-2 rounded-lg">
                      <img
                        src="/image/Alex_QR.png"
                        alt="Alex Enterprise WeChat QR Code"
                        className="w-48 h-48 md:w-56 md:h-56 object-contain"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-blue-400 font-bold text-lg">Alex@JARVIS</p>
                    <p className="text-slate-500 text-sm">扫码添加，备注<span className="text-white font-medium">“伴学营”</span></p>
                  </div>


                </div>
              </div>
            </div>

            <div className="text-center mt-16 pt-8 border-t border-slate-800/50">
              <p className="text-slate-500 text-sm">
                已有 n8n 自动化经验？这门课的核心课程只需 4 周，就能帮您打开 AI 世界的大门。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
