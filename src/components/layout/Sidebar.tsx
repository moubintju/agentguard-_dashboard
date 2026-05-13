import { 
  LayoutDashboard, 
  Activity, 
  ShieldCheck, 
  CreditCard, 
  Search, 
  BookOpen,
  LogOut,
  Globe,
  Key,
  ChevronRight
} from 'lucide-react';

const NavItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
  <div className="relative px-2">
    {active && (
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-rose-500 rounded-r-md" />
    )}
    <button className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
      active 
        ? 'bg-[#1F2937]/50 text-white' 
        : 'text-text-muted hover:text-text hover:bg-surface-hover/50'
    }`}>
      <div className="flex items-center gap-3">
        <Icon className={`w-5 h-5 ${active ? 'text-rose-400' : ''}`} />
        {label}
      </div>
      {active && <ChevronRight className="w-4 h-4 opacity-50" />}
    </button>
  </div>
);

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-[#1F2937] h-screen flex flex-col fixed left-0 top-0 bg-[#0B1020] z-20 overflow-hidden">
      <div className="p-6 flex items-center gap-3 text-white">
        <div className="w-9 h-9 flex items-center justify-center">
          <svg viewBox="0 0 40 40" className="w-full h-full text-blue-500 fill-current">
            <path d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5ZM20 9L10.5 14.5V25.5L20 31L29.5 25.5V14.5L20 9ZM20 13C23.866 13 27 16.134 27 20C27 23.866 23.866 27 20 27C16.134 27 13 23.866 13 20C13 16.134 16.134 13 20 13ZM20 17C18.3431 17 17 18.3431 17 20C17 21.6569 18.3431 23 20 23C21.6569 23 23 21.6569 23 20C23 18.3431 21.6569 17 20 17Z" />
          </svg>
        </div>
        <span className="font-bold text-lg tracking-[0.1em] uppercase">AgentGuard</span>
      </div>

      <div className="mx-6 border-b border-[#1F2937] mb-6" />

      <nav className="flex-1 space-y-2">
        <NavItem icon={LayoutDashboard} label="控制台" active />
        <NavItem icon={Search} label="扫描" />
        <NavItem icon={Activity} label="运行时" />
        <NavItem icon={ShieldCheck} label="策略" />
        <NavItem icon={Key} label="API 密钥" />
        <NavItem icon={CreditCard} label="用量" />
        <NavItem icon={BookOpen} label="文档" />
      </nav>

      <div className="p-6 space-y-6">
        <div className="border-t border-[#1F2937]" />
        
        <button className="flex items-center gap-2 px-4 py-2 text-sm text-text-muted hover:text-white transition-colors">
          <Globe className="w-4 h-4" />
          <span>中文</span>
        </button>

        <div className="flex items-center justify-between group cursor-pointer hover:bg-surface-hover/30 p-2 rounded-xl transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1F2937] flex items-center justify-center text-xs font-bold text-white border border-white/10 ring-2 ring-transparent group-hover:ring-brand/30 transition-all">
              AG
            </div>
            <span className="text-sm font-bold text-text group-hover:text-white transition-colors">用户</span>
          </div>
          <button className="text-text-muted hover:text-white p-1">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
