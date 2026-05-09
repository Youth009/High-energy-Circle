import { Lock, Trophy } from "lucide-react";

const achievements = [
  {
    id: 1, name: "早八战神", desc: "连续 7 天 8:00 前打卡", unlocked: true, icon: "https://nocode.meituan.com/photo/search?keyword=fire,emoji&width=100&height=100", rarity: "传说", color: "from-yellow-400 to-orange-500",
  },
  {
    id: 2, name: "雨神の拖鞋", desc: "雨天坚持运动", unlocked: true, icon: "https://nocode.meituan.com/photo/search?keyword=rain,slipper&width=100&height=100", rarity: "史诗", color: "from-blue-400 to-cyan-500",
  },
  {
    id: 3, name: "操场幽灵", desc: "夜间跑步 5 次", unlocked: false, icon: "https://nocode.meituan.com/photo/search?keyword=ghost,cute&width=100&height=100", rarity: "稀有", color: "from-purple-400 to-pink-500",
  },
  {
    id: 4, name: "卷王降临", desc: "单日燃力突破 500", unlocked: false, icon: "https://nocode.meituan.com/photo/search?keyword=crown,gold&width=100&height=100", rarity: "传说", color: "from-yellow-400 to-orange-500",
  },
];

const AchievementWall = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          <span className="mr-1">🏆</span> 成就徽章墙
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">已解锁 2 / 20</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {achievements.map((a) => (
          <div
            key={a.id}
            className={`relative overflow-hidden rounded-2xl border p-3 shadow-sm transition-all ${
              a.unlocked ? "border-orange-200 dark:border-orange-900 bg-white dark:bg-gray-800" : "border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 grayscale"
            }`}
          >
            {a.unlocked && (
              <div className={`absolute -right-4 -top-4 h-16 w-16 rounded-full bg-gradient-to-br ${a.color} opacity-20 blur-lg`} />
            )}

            <div className="relative flex items-start gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                <img
                  src={a.icon}
                  alt={a.name}
                  className="mx-auto object-cover h-full w-full"
                />
                {!a.unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Lock size={16} className="text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold text-white bg-gradient-to-r ${a.color}`}>
                    {a.rarity}
                  </span>
                </div>
                <h4 className="mt-1 text-sm font-bold text-gray-900 dark:text-gray-100">{a.name}</h4>
                <p className="mt-0.5 text-[10px] text-gray-500 dark:text-gray-400 leading-tight">{a.desc}</p>
              </div>
            </div>

            {a.unlocked && (
              <div className="mt-2 flex items-center justify-center gap-1 rounded-lg bg-orange-50 dark:bg-orange-900/30 py-1 text-[10px] font-medium text-orange-600 dark:text-orange-400">
                <Trophy size={10} /> 已获得
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementWall;
