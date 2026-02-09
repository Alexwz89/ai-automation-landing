// 学习路径区组件 - 紧凑卡片式布局
import { useState } from "react";
import { Blocks, Brain, Network, Briefcase, Zap, Code2, Target, Sparkles, Database, BookOpen, Globe, FileText, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export function LearningPathSection() {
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
      tag: "n8n AI自动化 | 智能体训练营",
      color: "purple" as const,
      gradient: "from-purple-500 to-violet-400",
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
      color: "amber" as const,
      gradient: "from-amber-500 to-orange-400",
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
    purple: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/30",
      text: "text-purple-400",
      dot: "bg-purple-500",
      tagBg: "bg-purple-500/15",
      hover: "hover:border-purple-500/50 hover:shadow-purple-500/20"
    },
    emerald: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      text: "text-emerald-400",
      dot: "bg-emerald-500",
      tagBg: "bg-emerald-500/15",
      hover: "hover:border-emerald-500/50 hover:shadow-emerald-500/20"
    },
    amber: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      text: "text-amber-400",
      dot: "bg-amber-500",
      tagBg: "bg-amber-500/15",
      hover: "hover:border-amber-500/50 hover:shadow-amber-500/20"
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
              M1基础建设→知识星球 · M2 AI能力深化→n8n AI自动化 | 智能体训练营 · M3生态集成→社群信息差 · M4商业交付→陪跑营
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
