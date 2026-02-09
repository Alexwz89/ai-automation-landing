/**
 * n8n AI自动化与智能体训练营 - Landing Page
 * 设计风格:橙色主题,专业技术感,强调实战交付
 * 基于完整的Landing Page内容设计方案
 */

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Check, X, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function BootcampPage() {
  const [expandedStage, setExpandedStage] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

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

      {/* Hero区 */}
      <section className="container py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full">
            <span className="text-orange-400 text-sm font-medium">国内首个「n8n自动化 × AI Agent」深度融合课程</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            <span className="text-white">不用代码实现业务流程自动化</span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              用 n8n 可视化搭建方式，搭建起你自己的 “AI 自动化与智能体”资产
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto">
            8 章 70+ 课时 ｜ 40+ 即用工作流模板 ｜ 零编程门槛 ｜ 覆盖 DeepSeek / Qwen / GPT / Gemini / Claude 五大模型生态
          </p>

          {/* 三个核心价值标签 */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: "🧩",
                title: "零代码门槛",
                desc: "不需要 Python,不需要 LangChain。在可视化画布上拖拽节点,即可搭建完整 AI Agent"
              },
              {
                icon: "🔗",
                title: "自动化 × Agent 一体化",
                desc: "市面唯一将工作流自动化与 AI 智能体深度绑定的课程。学完不只是懂 AI,而是能让 AI 自己干活"
              },
              {
                icon: "💰",
                title: "学完即可商业交付",
                desc: "WhatsApp 销售机器人、智能获客、网站客服。每个商业场景都有完整工作流,直接复用"
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 bg-slate-800/50 border-slate-700 hover:border-orange-500/50 transition-all">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8">
              立即报名 →
            </Button>
            <Button size="lg" variant="outline" className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10">
              查看课程大纲
            </Button>
          </div>
        </div>
      </section>

      {/* 痛点共鸣区 */}
      <section className="container py-16 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="text-white">你可能也踩过这些坑</span>
          </h2>
          <p className="text-slate-400 text-center mb-12">为什么你需要这门课</p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "学了一堆 AI 概念,还是搭不出一个能用的东西",
                desc: "看了无数篇 RAG 教程、Agent 框架解读,但打开电脑完全不知道怎么落地。LangChain 代码看不懂,AutoGPT 跑不起来,最后只剩下一堆收藏夹里的文章。"
              },
              {
                title: "AI 教程全是代码,劝退非程序员",
                desc: "市面上 90% 的 AI Agent 教学都建立在 Python + LangChain / CrewAI 之上。你需要先学编程、再学框架、再学部署——光是环境配置就足够消耗所有热情。"
              },
              {
                title: "自动化和 AI 是割裂的",
                desc: "学了 AI,不会自动化;学了自动化,不会接 AI。两者之间始终缺一座桥。你想让 AI 自动读邮件、写报告、回客户消息,但没人教你怎么把这条链路跑通。"
              },
              {
                title: "没有真实商业场景,学完不知道能干什么",
                desc: "大部分课程止步于 Demo,一个简单的聊天机器人就算结课。但真实的商业需求是7×24小时的客服、是自动获客、是多 Agent 协作处理复杂任务。"
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 bg-slate-800/30 border-slate-700">
                <h3 className="text-lg font-bold text-orange-400 mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 rounded-lg">
            <p className="text-lg text-white text-center leading-relaxed">
              <span className="font-bold text-orange-400">这门课,就是为了解决以上所有问题而设计的。</span>
              <br />
              我们把 AI Agent 的核心知识体系,完整地搬到了 n8n 可视化自动化平台上——
              <br />
              你不需要写代码,但你学到的每一个概念,都有一个可以立刻运行的工作流与之对应。
            </p>
          </div>
        </div>
      </section>

      {/* 课程定位差异化 */}
      <section className="container py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="text-white">国内仅有:一套将「自动化」与「AI Agent」深度融合的体系课程</span>
          </h2>
          <p className="text-slate-400 text-center mb-12">这门课到底有什么不同</p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="p-4 text-left text-slate-400 font-medium">维度</th>
                  <th className="p-4 text-left text-slate-400 font-medium">市面主流 AI Agent 课程</th>
                  <th className="p-4 text-left text-orange-400 font-medium">本训练营</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ["门槛", "需要 Python 基础 + 框架学习", "零编程,可视化拖拽搭建"],
                  ["工具", "LangChain / CrewAI / AutoGen 等代码框架", "n8n 可视化自动化平台(开源、全球50万+用户)"],
                  ["教学方式", "概念讲解 + 代码演示", "概念拆解 + 同步搭建对应的工作流"],
                  ["交付物", "代码片段、Notebook", "40+ 可直接导入运行的工作流模板"],
                  ["AI 覆盖", "通常只用 OpenAI", "DeepSeek、Qwen、GPT、Gemini、Claude 五大生态全覆盖"],
                  ["商业落地", "止步于 Demo", "WhatsApp 客服、网站机器人、自动获客等完整商业方案"],
                  ["自动化能力", "几乎不涉及", "从数据采集、流程控制到 API 对接,系统掌握自动化底层能力"]
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/30">
                    <td className="p-4 text-slate-300 font-medium">{row[0]}</td>
                    <td className="p-4 text-slate-500">{row[1]}</td>
                    <td className="p-4 text-orange-300">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xl text-white">
              <span className="font-bold text-orange-400">一句话概括:</span> 别人教你"理解"AI Agent,我们教你"拥有"AI Agent。
            </p>
          </div>
        </div>
      </section>

      {/* 三阶段课程体系 */}
      <section className="container py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="text-white">三个阶段,从入门到商业落地</span>
          </h2>
          <p className="text-slate-400 text-center mb-12 max-w-3xl mx-auto">
            每个阶段都采用「双轨制」教学——左侧是你需要掌握的课程知识,右侧是与之对应的实战工作流。
            学一个概念,就搭一个工作流;学完一个阶段,就拥有一批可复用的自动化能力。
          </p>

          <div className="space-y-6">
            {/* 阶段一 */}
            <Card className="bg-slate-800/50 border-slate-700 overflow-hidden">
              <div 
                className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors"
                onClick={() => setExpandedStage(expandedStage === 1 ? null : 1)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <span className="text-2xl">🟢</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">阶段一:打基础 —— 从零搭建你的自动化底盘</h3>
                      <p className="text-slate-400 mt-1">涵盖章节:第一章 ~ 第三章 ｜ 约 25 课时 ｜ 7 个工作流模板</p>
                    </div>
                  </div>
                  {expandedStage === 1 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </div>
              </div>
              
              {expandedStage === 1 && (
                <div className="p-6 pt-0 space-y-6">
                  <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                    <p className="text-slate-300 leading-relaxed">
                      <span className="font-bold text-blue-400">阶段目标:</span> 掌握 n8n 平台部署与核心操作,理解自动化工作流的底层逻辑,
                      打通数据流转、外部连接、流程控制三大能力。完成这个阶段,你将拥有独立搭建任意自动化流程的基础能力。
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-bold text-blue-400 mb-4">📚 课程知识线</h4>
                      <div className="space-y-4">
                        {[
                          {
                            chapter: "第一章 · AI智能体认知课",
                            points: ["从大语言模型到 AI Agent 的行业演进全景", "为什么 n8n 是 AI 自动化时代最值得押注的平台", "上手即搭:第一个具备对话能力 + 新闻查询 + 天气查询的 AI Agent"]
                          },
                          {
                            chapter: "第二章 · 部署你自己的 n8n 平台",
                            points: ["5 种部署方式全覆盖:本地 Node.js、本地 Docker、云服务商一键部署、阿里云国际版、国内阿里云", "每种方式标注难度等级(🌟 ~ 🌟🌟🌟🌟),按需选择", "特别解决:国内环境下 n8n 镜像拉取的落地方案"]
                          },
                          {
                            chapter: "第三章 · 打通自动化任督二脉",
                            points: ["n8n 六大类节点体系:你手中的自动化积木", "数据流转机制:节点间数据结构 + 9 大数据操作节点", "流程控制:If 逻辑判断 + 循环 + Filter 过滤", "外部连接:HTTP 请求节点 + Webhook 节点", "本地文件操作:下载 / 读写 / 格式转换", "工作流监控:运行状态追踪与错误排查"]
                          }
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
                          { name: "AI Agent 对话工作流", skill: "对接 DeepSeek,搭建你的第一个能对话、查新闻、查天气的 AI Agent" },
                          { name: "自动订单采集工作流", skill: "打通 Google Sheet,实现表单数据自动入库" },
                          { name: "9 种数据操作演练工作流", skill: "一次掌握 n8n 全部数据处理套路" },
                          { name: "智能订单处理工作流", skill: "If 判断 + Gmail 发送,自动化订单确认与通知" },
                          { name: "本地文件操作工作流", skill: "Webhook + 文件读写,打通本地与云端的数据通道" },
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
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-blue-400 mt-0.5" />拥有自己的 n8n 平台(本地或云端均可)</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-blue-400 mt-0.5" />掌握 26 个核心节点的使用方法</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-blue-400 mt-0.5" />能独立搭建包含数据采集、逻辑判断、API 调用、文件处理的自动化流程</li>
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
              <div 
                className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors"
                onClick={() => setExpandedStage(expandedStage === 2 ? null : 2)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                      <span className="text-2xl">🔵</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">阶段二:AI 进阶 —— 从自动化到智能化,掌握 Agent 全栈能力</h3>
                      <p className="text-slate-400 mt-1">涵盖章节:第四章 ~ 第七章 ｜ 约 35 课时 ｜ 22 个工作流模板</p>
                    </div>
                  </div>
                  {expandedStage === 2 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </div>
              </div>
              
              {expandedStage === 2 && (
                <div className="p-6 pt-0 space-y-6">
                  <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                    <p className="text-slate-300 leading-relaxed">
                      <span className="font-bold text-orange-400">阶段目标:</span> 系统掌握 AI Agent 的四大核心技术栈——大语言模型接入、RAG 知识增强、MCP 协议工具调用、Multi-Agent 多智能体协作。
                      每个技术模块都有对应的工作流实战,让你在 n8n 中完整复刻业界最前沿的 Agent 架构。
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-bold text-orange-400 mb-4">📚 课程知识线</h4>
                      <div className="space-y-4 text-sm">
                        {[
                          {
                            chapter: "第四章 · 把 LLM 大模型融入工作流",
                            points: ["AI 自动化工作流 vs AI 智能体工作流的本质区别", "大语言模型接入实战:Basic LLM Chain、结构化输出、HTML 卡片生成", "API 成本意识建立:DeepSeek 的费用构成与优化策略", "海外模型选型指南:OpenAI / Anthropic / Gemini / Groq 四大家族对比", "多模态实战三连:PDF 文本提取 → Gemini 多模态解析 → 国产 Qwen-VL 图片识别"]
                          },
                          {
                            chapter: "第五章 · AI Agent 关键技术:RAG + 向量数据库 + 长期记忆",
                            points: ["Agent 能力分层与推理范式深入:ReAct、ReWOO、Anthropic 搭建原则", "向量数据库从零入门:语义搜索原理、向量嵌入、距离计算、Qdrant 实操", "RAG 全流程双场景实战:电影推荐机器人 + 法律知识库 Chatbot", "RAG 工程化:构建 Evaluation 评测体系,用数据量化 Agent 回答质量", "国产平替方案:Qwen3 Embedding 模型——完全免费的国产 RAG 解法", "Agent 记忆系统:CoALA 架构四种记忆模式 + 基于 Supabase 的永久记忆实现"]
                          },
                          {
                            chapter: "第六章 · MCP 协议 —— 让 Agent 拥有无限工具",
                            points: ["MCP 核心架构全解:两种模式、三种能力、n8n 两大 MCP 预置节点", "三种 MCP 服务配置方式:SSE / Streamable HTTP / Stdio 全覆盖", "搭建旅游助手 Agent + Claude Desktop MCP 集成实操", "进阶:在 n8n 上搭建自己的 MCP Server,构建可复用工具库", "综合大作业:搭建一个全能 Gmail Agent(读取 / 解析附件 / 回复 / 发送 / 联系人管理)"]
                          },
                          {
                            chapter: "第七章 · Multi-Agent 多智能体协作",
                            points: ["Multi-Agent 协作模式与行业最佳实践深度解读", "n8n vs LangGraph:为什么可视化编排更适合 Multi-Agent 场景", "搭建 Research Agent:集成顶级搜索引擎的话题自动研究智能体", "终极项目:AI 首席资讯官——能读文件、抓邮件、浏览新闻、深度研究的多 Agent 系统"]
                          }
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
                          "AI 节点分类演示工作流",
                          "每日 AI 新闻卡片生成器",
                          "PDF 文本信息提取工作流",
                          "Gemini 多模态解析工作流",
                          "Qwen-VL 图片识别工作流",
                          "电影推荐 RAG 工作流",
                          "法律知识库 RAG 工作流",
                          "RAG 评测 Evaluation 工作流",
                          "Qwen Embedding RAG 工作流",
                          "Metadata 增强 RAG 工作流",
                          "永久记忆 Chatbot 工作流",
                          "MCP 旅游助手 Agent",
                          "全能 Gmail Agent(含 3 个子工作流)",
                          "轻量级 Research Agent",
                          "AI 首席资讯官系统(含 4 个子 Agent 工作流)"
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
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />能独立搭建 RAG 知识库系统并进行工程化质量评测</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />理解并实操 MCP 协议,让 Agent 能调用任意外部工具</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />具备 Multi-Agent 多智能体架构设计与搭建能力</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-orange-400 mt-0.5" />获得 22 个 AI Agent 工作流模板(含多个子工作流)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* 阶段三 */}
            <Card className="bg-slate-800/50 border-slate-700 overflow-hidden">
              <div 
                className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors"
                onClick={() => setExpandedStage(expandedStage === 3 ? null : 3)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <span className="text-2xl">🟠</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">阶段三:商业落地 —— 让 AI Agent 在真实业务中创造收入</h3>
                      <p className="text-slate-400 mt-1">涵盖章节:第八章 ｜ 约 10 课时 ｜ 7 个商业级工作流模板</p>
                    </div>
                  </div>
                  {expandedStage === 3 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </div>
              </div>
              
              {expandedStage === 3 && (
                <div className="p-6 pt-0 space-y-6">
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                    <p className="text-slate-300 leading-relaxed">
                      <span className="font-bold text-amber-400">阶段目标:</span> 将前两个阶段的全部技术能力,转化为可直接交付的商业产品。
                      聚焦即时通讯生态对接(WhatsApp)、网站智能客服嵌入、AI 驱动的主动获客三大高价值商业场景。
                      完成这个阶段,你将拥有可以直接向客户报价交付的 AI 自动化解决方案。
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-bold text-amber-400 mb-4">📚 课程知识线</h4>
                      <div className="space-y-4">
                        {[
                          {
                            title: "场景一:即时通讯 × AI Agent —— WhatsApp 生态",
                            points: ["WhatsApp 与 n8n 基础对接全流程:Meta 开发者配置、触发与发送节点", "实用技巧:获取测试号码永久 Token(省去反复申请的麻烦)", "商业级案例:7×24 小时蛋糕店销售 Agent——FAQ 回答、售前咨询、订单查询、商品卡片推送", "多模态升级:接入语音理解能力,让机器人能听懂用户的语音消息"]
                          },
                          {
                            title: "场景二:网站智能客服",
                            points: ["为任意网站 / Landing Page 嵌入 AI Chatbot", "从搭建到部署上线的完整交付流程"]
                          },
                          {
                            title: "场景三:AI 驱动的主动获客",
                            points: ["使用 Apify 从 Google Map 等平台批量抓取潜在客户线索信息", "AI 自动分析线索特征,生成个性化破冰话术", "从线索采集 → AI 分析 → 个性化触达的完整获客闭环"]
                          }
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
                          { name: "WhatsApp 蛋糕店售前 Agent(含 3 个子工作流)", desc: "7×24 小时 C 端销售机器人——可迁移至任何零售 / 服务行业" },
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
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />掌握 WhatsApp Business API 与 n8n 的完整对接能力(含语音多模态)</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />具备为任意网站快速部署 AI 智能客服的能力</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />拥有一套从线索抓取到 AI 破冰的自动获客系统</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />获得 3 套完整商业级工作流方案(含子工作流共 7+ 个)</li>
                          <li className="flex items-start gap-2"><Check className="w-4 h-4 text-amber-400 mt-0.5" />具备直接向客户交付 AI 自动化方案的能力</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* 数据亮点总览 */}
      <section className="container py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="text-white">你将带走的,不只是知识</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { number: "8", unit: "章体系课程", desc: "从认知到商业落地的完整路径" },
              { number: "70+", unit: "节课时", desc: "每节 15-30 分钟,碎片时间可学" },
              { number: "40+", unit: "工作流模板", desc: "全部可导入 n8n、可运行、可商业复用" },
              { number: "5", unit: "大模型生态", desc: "DeepSeek / Qwen / GPT / Gemini / Claude" },
              { number: "3", unit: "大商业场景", desc: "WhatsApp 客服 · 网站机器人 · 自动获客" },
              { number: "26+", unit: "核心节点精讲", desc: "覆盖自动化 + AI 全部核心操作" }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-800/30 border-slate-700 text-center hover:border-orange-500/50 transition-all">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent mb-2">
                  {item.number}
                </div>
                <div className="text-lg font-bold text-white mb-2">{item.unit}</div>
                <div className="text-sm text-slate-400">{item.desc}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 技术栈全景图 */}
      <section className="container py-16 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="text-white">一门课,覆盖 AI Agent 完整技术栈</span>
          </h2>
          <p className="text-slate-400 text-center mb-12">从平台部署到商业落地的全链路技术能力</p>

          <div className="space-y-6">
            {[
              { title: "核心平台", items: ["n8n 部署", "节点体系", "数据流", "工作流管理", "错误监控"], color: "blue" },
              { title: "大语言模型", items: ["DeepSeek", "Qwen", "OpenAI GPT", "Anthropic Claude", "Google Gemini", "Groq"], color: "orange" },
              { title: "多模态能力", items: ["PDF 文本提取", "Gemini 视觉理解", "Qwen-VL 图片识别", "语音转文字", "双语字幕生成"], color: "purple" },
              { title: "RAG 知识增强", items: ["向量嵌入", "Qdrant 向量数据库", "文档分块 Chunking", "Metadata 元数据优化", "Evaluation 评测", "Qwen3 Embedding"], color: "green" },
              { title: "Agent 记忆", items: ["CoALA 四类记忆架构", "Supabase 永久记忆存储"], color: "cyan" },
              { title: "工具调用 MCP", items: ["MCP 协议", "SSE / Streamable HTTP / Stdio", "MCP Server 搭建", "MCP Client 配置"], color: "pink" },
              { title: "多智能体 Multi-Agent", items: ["Agent 协作模式", "Research Agent", "AI 首席资讯官系统"], color: "indigo" },
              { title: "商业生态对接", items: ["WhatsApp Business API", "网站 Chatbot 嵌入", "Apify 数据采集", "Google Sheet", "Gmail", "高德 API"], color: "amber" }
            ].map((category, idx) => (
              <Card key={idx} className="p-6 bg-slate-800/50 border-slate-700">
                <h3 className="text-lg font-bold text-orange-400 mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, iidx) => (
                    <span key={iidx} className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 适合谁学 */}
      <section className="container py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="text-white">这门课适合你吗?</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: <Check className="w-6 h-6 text-green-400" />,
                title: "想入局 AI 但被代码劝退的人",
                desc: "你对 AI 充满兴趣,但不是程序员。你需要的是一条不依赖编程就能真正上手 AI Agent 的路径。"
              },
              {
                icon: <Check className="w-6 h-6 text-green-400" />,
                title: "已有业务场景,想用 AI 提效的创业者 / 运营者",
                desc: "你有客户、有产品、有流程,缺的是一个能 7×24 小时干活的 AI 助手。这门课直接给你拿来就用的方案。"
              },
              {
                icon: <Check className="w-6 h-6 text-green-400" />,
                title: "想转型 AI 自动化赛道的自由职业者 / 技术人",
                desc: "「AI + 自动化」的组合能力在市场上极度稀缺。学完这门课,你可以为企业客户提供 AI 自动化方案的搭建与交付服务。"
              },
              {
                icon: <Check className="w-6 h-6 text-green-400" />,
                title: "已经在用 n8n 但想深入 AI 方向的老用户",
                desc: "从基础自动化进阶到 RAG、MCP、Multi-Agent,这门课帮你把 n8n 的 AI 能力完全吃透。"
              }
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
                <h3 className="text-lg font-bold text-red-400 mb-2">不适合:</h3>
                <p className="text-slate-300 text-sm">只想了解概念但不打算动手的人。这是一门实战课,每章都需要你跟着搭建工作流。</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 学习方式与交付 */}
      <section className="container py-16 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="text-white">你会怎样学这门课</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "📹",
                title: "录播视频 + 工作流模板同步交付",
                desc: "每节课 15-30 分钟,搭配可直接导入 n8n 的工作流 JSON 文件。边看视频边搭建,当场出成果。"
              },
              {
                icon: "📋",
                title: "阶段打卡作业驱动学习",
                desc: "关键节点设有打卡作业:搭建第一个 Agent → 部署迁移到自己的平台 → 调用高德 API 实战 → 搭建 Gmail 全能 Agent。确保每学一段就能动手产出。"
              },
              {
                icon: "💬",
                title: "社群答疑与交流",
                desc: "遇到问题不卡住,训练营社群内随时提问、讨论、分享。"
              },
              {
                icon: "🔄",
                title: "课程持续更新",
                desc: "内容随 n8n 平台迭代和 AI 技术发展持续更新,一次购买、长期受益。"
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 bg-slate-800/50 border-slate-700">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="text-white">常见问题 FAQ</span>
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "完全没有编程基础,能学会吗?",
                a: "可以。这正是这门课最核心的价值——我们使用 n8n 可视化平台,所有操作都在画布上通过拖拽节点完成。你需要的是逻辑思维,而不是编程能力。"
              },
              {
                q: "n8n 平台是免费的吗?",
                a: "n8n 是开源项目,自部署完全免费。课程第二章会详细教你 5 种部署方式,包括最低成本的云端方案和完全免费的本地方案。官方也提供 14 天免费体验,方便零成本起步。"
              },
              {
                q: "课程覆盖国产模型吗?在国内环境能用吗?",
                a: "全面覆盖。课程专门讲解了 DeepSeek 和 Qwen(通义千问)系列模型的接入,包括 Qwen-VL 多模态和 Qwen3 Embedding 向量模型。部署章节也专门解决了国内阿里云环境下的适配难题。"
              },
              {
                q: "工作流模板可以用于商业项目吗?",
                a: "可以。全部 40+ 工作流模板都可以直接导入你的 n8n 平台,根据业务需求修改后用于商业交付。"
              },
              {
                q: "和基于 LangChain 的 AI Agent 课程有什么区别?",
                a: "两个核心区别——第一,零代码门槛,不需要编程基础;第二,我们不仅教 Agent,而是将自动化和 Agent 深度融合。你学完后具备的是「端到端 AI 自动化方案搭建」的能力,而不只是「搭一个聊天机器人」。"
              }
            ].map((item, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-slate-700 overflow-hidden">
                <div 
                  className="p-6 cursor-pointer hover:bg-slate-800/70 transition-colors"
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                >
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
      </section>

      {/* CTA区 */}
      <section className="container py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-white">下一个拥有 AI Agent 的人,</span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">就是你</span>
          </h2>

          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            在智能体经济时代,掌握「自动化 × AI」的组合能力,就是你最大的竞争壁垒。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-12 text-lg">
              立即加入训练营 →
            </Button>
          </div>

          <p className="text-sm text-slate-500 pt-4">
            一次购买,终身学习 · 课程持续更新 · 社群长期答疑
          </p>
        </div>
      </section>
    </div>
  );
}
