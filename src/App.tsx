import Sidebar from './components/layout/Sidebar';
import PlanUsage from './components/dashboard/PlanUsage';
import SecurityStatus from './components/dashboard/SecurityStatus';
import QuickActions from './components/dashboard/QuickActions';
import RecentActivity from './components/dashboard/RecentActivity';
import { Bell, Search as SearchIcon } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Sidebar />
      
      <main className="ml-64 flex-1 text-text">
        {/* Header */}
        <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-bg/80 backdrop-blur-md sticky top-0 z-10">
        </header>

        {/* Dashboard Content */}
        <div className="p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-1">安全概览</h1>
            <p className="text-text-muted">管理您的 Agent 运行时安全并实时监控防护状态。</p>
          </div>

          <PlanUsage />
          <SecurityStatus status="Protected" />
          <QuickActions />
          <RecentActivity />
        </div>
      </main>
    </div>
  );
}

