import { Flame, Zap, TrendingUp, Award } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

const BurnCircleHeader = () => {
  const nickname = localStorage.getItem("nickname") || "早八战神";
  const avatar = localStorage.getItem("avatar") || "https://nocode.meituan.com/photo/search?keyword=student,portrait&width=200&height=200";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 p-6 text-white shadow-xl">
      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-yellow-300/20 blur-xl" />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-16 w-16 border-4 border-white/30">
              <AvatarImage src={avatar} />
              <AvatarFallback className="bg-orange-700 text-white text-xl">燃</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-orange-900 shadow">
              12
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold">{nickname}</h2>
            <p className="text-sm text-white/80">连续打卡 7 天</p>
            <div className="mt-1 flex items-center gap-1 text-xs text-yellow-200">
              <Flame size={14} className="animate-pulse" />
              <span>燃力值 2,580</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur-sm">
            <Zap size={12} />
            <span>今日目标 80%</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-white/70">
            <TrendingUp size={12} />
            <span>+15% 超越好友</span>
          </div>
        </div>
      </div>

      <div className="relative mt-5">
        <div className="mb-1 flex justify-between text-xs">
          <span className="flex items-center gap-1">
            <Award size={12} /> Lv.12 烈焰跑者
          </span>
          <span className="text-white/80">Lv.13 还差 420 XP</span>
        </div>
        <Progress value={68} className="h-3 bg-white/20" />
      </div>
    </div>
  );
};

export default BurnCircleHeader;
