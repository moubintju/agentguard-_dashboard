import { MoreHorizontal, Terminal, Shield, RefreshCw, FileCheck, Download, Plus } from 'lucide-react';

type Severity = 'Critical' | 'High' | 'Medium' | 'Info';

interface ActivityItem {
  id: string;
  severity: Severity;
  event: string;
  time: string;
  icon: any;
}

const activities: ActivityItem[] = [
  { id: '1', severity: 'High', event: 'Shell 命令拦截: rm -rf /', time: '2分钟前', icon: Terminal },
  { id: '2', severity: 'Medium', event: 'MCP 扫描完成: 发现 0 个漏洞', time: '12分钟前', icon: RefreshCw },
  { id: '3', severity: 'Info', event: '新策略创建: strict-file-io', time: '1小时前', icon: Shield },
  { id: '4', severity: 'Info', event: 'Agent 网络请求审批已通过', time: '3小时前', icon: FileCheck },
];

const severityConfig = {
  Critical: 'text-red-500 bg-red-500/10 border-red-500/20',
  High: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
  Medium: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
  Info: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
  // Chinese translations for display
  '紧急': 'Critical',
  '高': 'High',
  '中': 'Medium',
  '提示': 'Info'
};

const severityLabelMap = {
  Critical: '紧急',
  High: '高',
  Medium: '中',
  Info: '提示'
};

export default function RecentActivity() {
  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden mb-8">
      <div className="p-5 border-b border-border flex justify-between items-center">
        <h2 className="text-sm font-bold text-text-muted uppercase tracking-widest">最近扫描</h2>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg text-xs font-medium hover:bg-surface-hover transition-colors">
            <Download className="w-3.5 h-3.5" />
            导出审计日志
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-semibold transition-colors">
            <Plus className="w-3.5 h-3.5" />
            新建安全扫描
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border bg-surface-hover/50 text-[10px] font-bold text-text-muted uppercase tracking-wider">
              <th className="px-6 py-3 w-32">风险等级</th>
              <th className="px-6 py-3">事件</th>
              <th className="px-6 py-3 text-right">时间</th>
              <th className="px-6 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {activities.map((activity) => {
              const Icon = activity.icon;
              return (
                <tr key={activity.id} className="hover:bg-surface-hover/30 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${severityConfig[activity.severity]}`}>
                      {severityLabelMap[activity.severity]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-text-muted group-hover:text-text transition-colors" />
                      <span className="text-sm font-medium">{activity.event}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-xs text-text-muted">{activity.time}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-text-muted hover:text-text p-1">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
