import { useState } from "react";
import { Search, Users, Flame, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const clubs = [
  { id: 1, name: "夜跑特工队", tag: "跑步", members: 12, task: "3人同步夜跑 2km", progress: 66, color: "bg-indigo-500", avatars: ["A", "B", "C"] },
  { id: 2, name: "瑜伽冥想社", tag: "瑜伽", members: 8, task: "晨间拉伸 10 分钟", progress: 40, color: "bg-teal-500", avatars: ["Y", "M", "D"] },
  { id: 3, name: "楼梯战神组", tag: "燃脂", members: 24, task: "单日爬楼 100 层", progress: 85, color: "bg-rose-500", avatars: ["X", "F", "G"] },
  { id: 4, name: "骑行探索队", tag: "骑行", members: 15, task: "夜骑 5 公里", progress: 30, color: "bg-orange-500", avatars: ["Q", "W", "E"] },
  { id: 5, name: "瑜伽塑形团", tag: "瑜伽", members: 10, task: "每日瑜伽 30 分钟", progress: 55, color: "bg-teal-500", avatars: ["H", "J", "K"] },
  { id: 6, name: "晨跑活力营", tag: "跑步", members: 20, task: "晨跑打卡 3 公里", progress: 70, color: "bg-indigo-500", avatars: ["L", "P", "O"] },
];

const Clubs = () => {
  const [keyword, setKeyword] = useState("");

  const filtered = keyword.trim()
    ? clubs.filter((c) => {
        const k = keyword.trim().toLowerCase();
        return (
          c.name.toLowerCase().includes(k) ||
          c.tag.toLowerCase().includes(k) ||
          c.task.toLowerCase().includes(k)
        );
      })
    : clubs;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
      <div className="mx-auto max-w-md px-4 py-6 space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">社团副本大厅</h1>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300">
            <Search size={16} />
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={16} />
          <Input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索社团：夜跑、瑜伽..."
            className="pl-9 rounded-xl border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">
            {keyword.trim() ? `搜索结果：${keyword.trim()}` : "推荐社团"}
          </h3>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white dark:bg-gray-800 p-8 shadow-sm">
              <Search size={32} className="text-gray-300 dark:text-gray-600 mb-2" />
              <p className="text-sm text-gray-500 dark:text-gray-400">暂无该社团</p>
            </div>
          ) : (
            filtered.map((t) => (
              <Card key={t.id} className="overflow-hidden border-0 shadow-md dark:bg-gray-800">
                <CardContent className="p-0">
                  <div className={`h-1.5 ${t.color}`} />
                  <div className="p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-md bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] font-medium text-gray-600 dark:text-gray-300">{t.tag}</span>
                      <span className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500"><Users size={10} /> {t.members} 人</span>
                    </div>
                    <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">{t.name}</h4>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t.task}</p>
                    <div className="mt-3">
                      <div className="mb-1 flex justify-between text-[10px] text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1"><Flame size={10} className="text-orange-500" />团队进度</span>
                        <span>{t.progress}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                        <div className={`h-full rounded-full ${t.color} transition-all`} style={{ width: `${t.progress}%` }} />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {t.avatars.map((char, i) => (
                          <Avatar key={i} className="h-6 w-6 border-2 border-white dark:border-gray-800 bg-gray-200">
                            <AvatarFallback className="text-[9px] font-bold text-gray-600">{char}</AvatarFallback>
                          </Avatar>
                        ))}
                        <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-700 text-[9px] text-gray-500">+</div>
                      </div>
                      <Link
                        to={`/clubs/${t.id}`}
                        className="flex items-center gap-1 rounded-full bg-gray-900 px-3 py-1 text-xs font-medium text-white hover:bg-gray-800 dark:bg-orange-600 dark:hover:bg-orange-700"
                      >
                        加入 <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Clubs;
