import { MapPin, Clock, ChevronRight, Footprints, Dumbbell, Bike } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const quests = [
  {
    id: 1, title: "楼梯挑战", desc: "教学楼A座 → 爬5层楼梯", location: "教学楼A座", time: "课间 10 分钟", reward: "+50 燃力 · 「爬楼侠」称号", tag: "课间副本", icon: <Footprints size={20} />, color: "bg-blue-500", done: false,
  },
  {
    id: 2, title: "操场霸主", desc: "操场慢跑 3 圈", location: "西操场", time: "放学后 15 分钟", reward: "+120 燃力 · 解锁早餐券", tag: "场景副本", icon: <Dumbbell size={20} />, color: "bg-orange-500", done: false,
  },
  {
    id: 3, title: "夜骑探索", desc: "宿舍区骑行 2 公里", location: "宿舍区", time: "20:00 - 21:00", reward: "+80 燃力 · 社团贡献+1", tag: "社团任务", icon: <Bike size={20} />, color: "bg-purple-500", done: true,
  },
];

const DailyQuests = ({ showAction = true }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">今日校园副本</h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">3 个任务 · 1 个已完成</span>
      </div>

      {quests.map((q) => (
        <Card
          key={q.id}
          className={`overflow-hidden border-0 shadow-md transition-all active:scale-[0.98] dark:bg-gray-800 ${
            q.done ? "opacity-60" : ""
          }`}
        >
          <CardContent className="p-0">
            <div className="flex items-stretch">
              <div className={`flex w-14 items-center justify-center ${q.color} text-white`}>
                {q.icon}
              </div>
              <div className="flex-1 p-4">
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded-md bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] font-medium text-gray-600 dark:text-gray-300">
                    {q.tag}
                  </span>
                  {q.done && (
                    <span className="rounded-md bg-green-100 dark:bg-green-900 px-2 py-0.5 text-[10px] font-medium text-green-700 dark:text-green-300">
                      已完成
                    </span>
                  )}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-gray-100">{q.title}</h4>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{q.desc}</p>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-gray-400 dark:text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={10} /> {q.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={10} /> {q.time}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-orange-600">{q.reward}</span>
                  {!q.done && showAction && (
                    <Link
                      to="/quests"
                      className="inline-flex items-center gap-1 h-7 rounded-full bg-gray-900 px-3 text-xs font-medium text-white hover:bg-gray-800 dark:bg-orange-600 dark:hover:bg-orange-700"
                    >
                      去挑战 <ChevronRight size={12} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default DailyQuests;
