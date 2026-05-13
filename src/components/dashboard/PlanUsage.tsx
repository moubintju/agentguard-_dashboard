import { motion } from 'motion/react';
import { Award } from 'lucide-react';

export default function PlanUsage() {
  return (
    <div className="mb-6">
      <div className="bg-[#111827] border border-[#1F2937] rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#1F2937] rounded-xl flex items-center justify-center text-brand shadow-inner">
            <Award className="w-6 h-6 text-brand/80" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-text">当前方案：免费版 (Free)</h3>
              <span className="bg-[#1F2937] text-text-muted text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">ACTIVE</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-text-muted">
              <span>有效期至：2024年12月31日</span>
              <span className="w-1 h-1 bg-[#1F2937] rounded-full" />
              <span>剩余配额：1,240 次扫描</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-6 py-2 rounded-lg font-bold text-sm transition-all">
            立即升级
          </button>
          <button className="bg-[#0B1020] border border-[#1F2937] hover:bg-[#111827] text-text px-6 py-2 rounded-lg font-bold text-sm transition-all">
            查看账单
          </button>
        </div>
      </div>
    </div>
  );
}
