/**
 * 动态Workflow展示组件 - Hero区右侧（方案1：代码方案）
 * 模拟n8n编辑器界面，带节点流动动画
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  Brain, 
  GitBranch, 
  Database, 
  Bell,
  CheckCircle2,
  Workflow
} from "lucide-react";

const logMessages: Record<string, string> = {
  trigger: "▸ [触发器] 收到新消息，开始执行工作流...",
  ai: "▸ [AI处理] 正在分析消息内容，识别意图...",
  branch: "▸ [条件分支] 判断完成，分发至下游节点...",
  save: "▸ [存储] 数据已写入数据库 ✓",
  notify: "▸ [通知] 消息已推送至企业微信 ✓",
};

export default function WorkflowAnimation() {
  const [activeNode, setActiveNode] = useState("trigger");
  const [activeConns, setActiveConns] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const steps = [
      { node: "trigger", conns: [] as string[], done: [] as string[] },
      { node: "trigger", conns: ["t-a"], done: [] as string[] },
      { node: "ai", conns: ["t-a"], done: ["trigger"] },
      { node: "ai", conns: ["a-b"], done: ["trigger"] },
      { node: "branch", conns: ["a-b"], done: ["trigger", "ai"] },
      { node: "branch", conns: ["b-s", "b-n"], done: ["trigger", "ai"] },
      { node: "save", conns: ["b-s", "b-n"], done: ["trigger", "ai", "branch"] },
      { node: "notify", conns: ["b-s", "b-n"], done: ["trigger", "ai", "branch", "save"] },
    ];

    let timeouts: ReturnType<typeof setTimeout>[] = [];
    
    const run = () => {
      steps.forEach((step, i) => {
        timeouts.push(setTimeout(() => {
          setActiveNode(step.node);
          setActiveConns(step.conns);
          setCompleted(step.done);
        }, i * 900));
      });
      timeouts.push(setTimeout(() => {
        setActiveNode("trigger");
        setActiveConns([]);
        setCompleted([]);
        timeouts = [];
        run();
      }, 8500));
    };

    run();
    return () => timeouts.forEach(clearTimeout);
  }, []);

  const isConn = (id: string) => activeConns.includes(id);
  const isDone = (id: string) => completed.includes(id);

  return (
    <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
      <div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.08]" style={{ background: 'linear-gradient(145deg, #0d1117 0%, #111827 50%, #0d1117 100%)' }}>
        
        {/* 点阵背景 */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} />

        {/* 标题栏 */}
        <div className="h-8 flex items-center px-3 border-b border-white/[0.06]" style={{ background: 'rgba(22,27,34,0.9)' }}>
          <div className="flex gap-1.5 mr-3">
            <div className="w-[9px] h-[9px] rounded-full bg-[#ff5f57]" />
            <div className="w-[9px] h-[9px] rounded-full bg-[#febc2e]" />
            <div className="w-[9px] h-[9px] rounded-full bg-[#28c840]" />
          </div>
          <Workflow className="w-3 h-3 text-blue-400/50 mr-1" />
          <span className="text-[10px] text-slate-500 font-mono">客户消息自动处理.workflow</span>
          <div className="ml-auto flex items-center gap-1">
            <span className="w-[5px] h-[5px] rounded-full bg-green-400 animate-pulse" />
            <span className="text-[9px] text-green-400/70 font-mono">Active</span>
          </div>
        </div>

        {/* 工作区 - 节点和连线 */}
        <div className="relative" style={{ height: 'calc(100% - 2rem - 2.75rem)' }}>
          
          {/* SVG连线层 */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet">
            {/* trigger(75,150) -> ai(200,150) */}
            <line x1="100" y1="150" x2="175" y2="150"
              stroke={isConn("t-a") ? "#3b82f6" : "rgba(255,255,255,0.06)"}
              strokeWidth="2"
              strokeDasharray={isConn("t-a") ? "none" : "5 5"}
              opacity={isConn("t-a") ? 0.6 : 1}
            />
            {isConn("t-a") && (
              <circle r="4" fill="#3b82f6" opacity="0.9">
                <animateMotion dur="0.6s" repeatCount="indefinite" path="M100,150 L175,150" />
              </circle>
            )}

            {/* ai(200,150) -> branch(325,150) */}
            <line x1="250" y1="150" x2="310" y2="150"
              stroke={isConn("a-b") ? "#8b5cf6" : "rgba(255,255,255,0.06)"}
              strokeWidth="2"
              strokeDasharray={isConn("a-b") ? "none" : "5 5"}
              opacity={isConn("a-b") ? 0.6 : 1}
            />
            {isConn("a-b") && (
              <circle r="4" fill="#8b5cf6" opacity="0.9">
                <animateMotion dur="0.6s" repeatCount="indefinite" path="M250,150 L310,150" />
              </circle>
            )}

            {/* branch -> save (上方) */}
            <path d="M370,140 Q400,140 420,80" fill="none"
              stroke={isConn("b-s") ? "#10b981" : "rgba(255,255,255,0.06)"}
              strokeWidth="2"
              strokeDasharray={isConn("b-s") ? "none" : "5 5"}
              opacity={isConn("b-s") ? 0.6 : 1}
            />
            {isConn("b-s") && (
              <circle r="4" fill="#10b981" opacity="0.9">
                <animateMotion dur="0.6s" repeatCount="indefinite" path="M370,140 Q400,140 420,80" />
              </circle>
            )}

            {/* branch -> notify (下方) */}
            <path d="M370,160 Q400,160 420,220" fill="none"
              stroke={isConn("b-n") ? "#f43f5e" : "rgba(255,255,255,0.06)"}
              strokeWidth="2"
              strokeDasharray={isConn("b-n") ? "none" : "5 5"}
              opacity={isConn("b-n") ? 0.6 : 1}
            />
            {isConn("b-n") && (
              <circle r="4" fill="#f43f5e" opacity="0.9">
                <animateMotion dur="0.6s" repeatCount="indefinite" path="M370,160 Q400,160 420,220" />
              </circle>
            )}
          </svg>

          {/* 节点层 - 使用绝对定位 */}
          {/* Trigger */}
          <div className="absolute" style={{ left: '4%', top: '50%', transform: 'translateY(-50%)' }}>
            <Node icon={Zap} label="触发器" sub="新消息" gradient="from-amber-500 to-orange-500" glow="245,158,11"
              active={activeNode === "trigger"} done={isDone("trigger")} />
          </div>
          
          {/* AI */}
          <div className="absolute" style={{ left: '32%', top: '50%', transform: 'translateY(-50%)' }}>
            <Node icon={Brain} label="AI 处理" sub="智能分析" gradient="from-blue-500 to-cyan-500" glow="59,130,246"
              active={activeNode === "ai"} done={isDone("ai")} />
          </div>
          
          {/* Branch */}
          <div className="absolute" style={{ left: '58%', top: '50%', transform: 'translateY(-50%)' }}>
            <Node icon={GitBranch} label="条件分支" sub="路由判断" gradient="from-violet-500 to-purple-500" glow="139,92,246"
              active={activeNode === "branch"} done={isDone("branch")} />
          </div>
          
          {/* Save */}
          <div className="absolute" style={{ right: '3%', top: '15%' }}>
            <Node icon={Database} label="存储" sub="保存数据" gradient="from-emerald-500 to-green-500" glow="16,185,129"
              active={activeNode === "save"} done={isDone("save")} />
          </div>
          
          {/* Notify */}
          <div className="absolute" style={{ right: '3%', bottom: '15%' }}>
            <Node icon={Bell} label="通知" sub="发送提醒" gradient="from-rose-500 to-pink-500" glow="244,63,94"
              active={activeNode === "notify"} done={isDone("notify")} />
          </div>
        </div>

        {/* 底部Console */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/[0.06]" style={{ height: '2.75rem', background: 'rgba(13,17,23,0.95)' }}>
          <div className="px-3 py-1.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-[10px] font-mono text-slate-400 truncate"
              >
                <span className="text-green-400/80">{logMessages[activeNode]?.charAt(0)}</span>
                <span>{logMessages[activeNode]?.slice(1)}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function Node({ 
  icon: Icon, label, sub, gradient, glow, active, done 
}: { 
  icon: React.ElementType; label: string; sub: string; gradient: string; glow: string; active: boolean; done: boolean;
}) {
  return (
    <motion.div
      animate={{ scale: active ? 1.08 : 1 }}
      transition={{ duration: 0.3 }}
    >
      <div 
        className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border transition-all duration-300 whitespace-nowrap
          ${active ? 'border-white/20 bg-white/[0.07]' : done ? 'border-white/10 bg-white/[0.04]' : 'border-white/[0.05] bg-white/[0.02]'}
        `}
        style={{ boxShadow: active ? `0 0 16px rgba(${glow},0.35), 0 0 32px rgba(${glow},0.15)` : 'none' }}
      >
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br ${gradient} ${active ? '' : 'opacity-60'} transition-opacity duration-300`}>
          <Icon className="w-3.5 h-3.5 text-white" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-slate-200 leading-tight">{label}</div>
          <div className="text-[9px] text-slate-500 leading-tight">{sub}</div>
        </div>
        {done && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
