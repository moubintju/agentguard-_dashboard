import { Search, ShieldAlert, Activity, TrendingDown } from 'lucide-react';

export default function SecurityStatus() {
  const stats = [
    {
      icon: Search,
      value: '2',
      title: '受保护事件',
      description: '全部受保护动作和扫描',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      icon: ShieldAlert,
      value: '1',
      title: '已拦截威胁',
      description: '捕获的漏洞',
      color: 'text-red-500',
      bg: 'bg-red-500/10',
    },
    {
      icon: Activity,
      value: '2',
      title: '本月已保护',
      description: '当前计费周期',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      icon: TrendingDown,
      value: '50',
      title: '平均风险分',
      description: '越低越好',
      color: 'text-rose-500',
      bg: 'bg-rose-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="bg-surface border border-border rounded-xl p-6 transition-all hover:border-border/80">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${stat.bg}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">{stat.value}</span>
                </div>
                <div className="mt-1">
                  <p className="text-sm font-medium text-text">{stat.title}</p>
                  <p className="text-xs text-text-muted">{stat.description}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
