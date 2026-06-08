import { TrendingUp } from "lucide-react";

const NetWorthCard = () => {
  return (
    <div className="bg-[#242423] border border-[#333] rounded-[14px] p-5 w-[50vw] mx-auto my-3.5">
      <p className="text-[#888] text-[11px] uppercase tracking-widest font-mono mb-2">
        Net worth
      </p>

      <div className="flex items-center gap-2.5 flex-wrap mb-4">
        <span className="text-[#f0f0f0] text-[28px] font-bold tracking-tight">
          ₹4,28,500
        </span>
        <span className="text-green-400 text-xs flex items-center gap-1 font-mono">
          <TrendingUp size={14} />
          +₹12,300 this month
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1">
        <div>
          <p className="text-[#666] text-[10px] font-mono tracking-wide mb-0.5">Assets</p>
          <p className="text-green-400 text-[13px] font-semibold font-mono">₹5,10,000</p>
        </div>
        <div>
          <p className="text-[#666] text-[10px] font-mono tracking-wide mb-0.5">Liabilities</p>
          <p className="text-red-400 text-[13px] font-semibold font-mono">₹81,500</p>
        </div>
        <div>
          <p className="text-[#666] text-[10px] font-mono tracking-wide mb-0.5">Savings rate</p>
          <p className="text-[#f0f0f0] text-[13px] font-semibold font-mono">34%</p>
        </div>
      </div>
    </div>
  );
};

export default NetWorthCard;