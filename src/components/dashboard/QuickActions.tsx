import { Search, ShieldPlus, Zap, MonitorPlay, ArrowUpRight } from 'lucide-react';

const ActionCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <button className="bg-surface border border-border rounded-xl p-5 text-left transition-all hover:bg-surface-hover hover:border-brand/50 group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-surface-hover rounded-lg border border-border group-hover:border-brand/30 transition-colors">
        <Icon className="w-5 h-5 text-text-muted group-hover:text-brand transition-colors" />
      </div>
      <ArrowUpRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0" />
    </div>
    <h4 className="font-bold text-sm mb-1">{title}</h4>
    <p className="text-xs text-text-muted leading-relaxed">{description}</p>
  </button>
);

export default function QuickActions() {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-text-muted uppercase tracking-widest">快捷操作</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ActionCard 
          icon={Search} 
          title="运行扫描" 
          description="扫描 MCP/工具是否存在安全风险和漏洞。" 
        />
        <ActionCard 
          icon={ShieldPlus} 
          title="创建策略" 
          description="为 Agent 定义运行时限制和护栏。" 
        />
        <ActionCard 
          icon={Zap} 
          title="连接 Agent" 
          description="通过安全桥接保护新的 Agent 运行时。" 
        />
        <ActionCard 
          icon={MonitorPlay} 
          title="监控运行时" 
          description="查看实时运行时活动和追踪日志。" 
        />
      </div>
    </div>
  );
}
