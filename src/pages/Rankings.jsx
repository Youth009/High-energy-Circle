import { Crown, Flame } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const leaders = [
  { rank: 1, name: "燃力之王", id: "A001", score: 5280, avatar: "https://nocode.meituan.com/photo/search?keyword=fire,warrior&width=100&height=100" },
  { rank: 2, name: "夜跑幽灵", id: "B023", score: 4890, avatar: "https://nocode.meituan.com/photo/search?keyword=night,runner&width=100&height=100" },
  { rank: 3, name: "楼梯战神", id: "C105", score: 4620, avatar: "https://nocode.meituan.com/photo/search?keyword=stairs,athlete&width=100&height=100" },
  { rank: 4, name: "早起鸟儿", id: "D088", score: 3750, avatar: "https://nocode.meituan.com/photo/search?keyword=bird,sunrise&width=100&height=100" },
  { rank: 5, name: "瑜伽仙子", id: "E012", score: 3420, avatar: "https://nocode.meituan.com/photo/search?keyword=yoga,peace&width=100&height=100" },
  { rank: 6, name: "骑行者", id: "F333", score: 3100, avatar: "https://nocode.meituan.com/photo/search?keyword=cycling,road&width=100&height=100" },
];

const RankItem = ({ item }) => {
  const rankColors = ["text-yellow-500", "text-gray-400", "text-orange-400"];
  const bgColors = ["bg-yellow-50", "bg-gray-50", "bg-orange-50"];
  const isTop3 = item.rank <= 3;

  return (
    <div className={`flex items-center gap-3 rounded-2xl p-3 ${isTop3 ? bgColors[item.rank - 1] + " border border-black/5 dark:border-white/5" : "bg-white dark:bg-gray-800"}`}>
      <div className="flex w-8 items-center justify-center">
        {isTop3 ? <Crown size={18} className={rankColors[item.rank - 1]} /> : <span className="text-sm font-bold text-gray-400 dark:text-gray-500">{item.rank}</span>}
      </div>
      <Avatar className="h-10 w-10 border border-gray-100 dark:border-gray-700">
        <AvatarImage src={item.avatar} />
        <AvatarFallback className="bg-orange-100 text-orange-700 text-xs">{item.name[0]}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">{item.name}</h4>
        <p className="text-[10px] text-gray-400 dark:text-gray-500">ID: {item.id}</p>
      </div>
      <div className="flex items-center gap-1 rounded-full bg-orange-50 dark:bg-orange-900/30 px-2.5 py-1 text-xs font-bold text-orange-600 dark:text-orange-400">
        <Flame size={12} /> {item.score}
      </div>
    </div>
  );
};

const Rankings = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
    <div className="mx-auto max-w-md px-4 py-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">燃力排行榜</h1>
        <span className="rounded-full bg-orange-100 dark:bg-orange-900 px-3 py-1 text-xs font-bold text-orange-600 dark:text-orange-300">本周</span>
      </div>

      <div className="space-y-2">
        {leaders.map((item) => (
          <RankItem key={item.rank} item={item} />
        ))}
      </div>

      <div className="flex items-center gap-3 rounded-2xl border-2 border-orange-200 dark:border-orange-900 bg-orange-50 dark:bg-orange-900/20 p-3">
        <div className="flex w-8 items-center justify-center text-sm font-bold text-orange-600 dark:text-orange-400">42</div>
        <Avatar className="h-10 w-10 border-2 border-orange-300 dark:border-orange-700">
          <AvatarImage src="https://nocode.meituan.com/photo/search?keyword=student,portrait&width=100&height=100" />
          <AvatarFallback className="bg-orange-700 text-white text-xs">我</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">早八战神</h4>
          <p className="text-[10px] text-gray-400 dark:text-gray-500">连续打卡 7 天</p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-orange-100 dark:bg-orange-900/30 px-2.5 py-1 text-xs font-bold text-orange-600 dark:text-orange-400">
          <Flame size={12} /> 2,580
        </div>
      </div>
    </div>
  </div>
);

export default Rankings;
