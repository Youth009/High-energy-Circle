import { Users, ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const teams = [
  {
    id: 1, name: "夜跑特工队", tag: "跑步", members: 12, task: "3人同步夜跑 2km", progress: 66, color: "bg-indigo-500", avatars: ["A", "B", "C"],
  },
  {
    id: 2, name: "瑜伽冥想社", tag: "瑜伽", members: 8, task: "晨间拉伸 10 分钟", progress: 40, color: "bg-teal-500", avatars: ["Y", "M", "D"],
  },
  {
    id: 3, name: "楼梯战神组", tag: "燃脂", members: 24, task: "单日爬楼 100 层", progress: 85, color: "bg-rose-500", avatars: ["X", "F", "G"],
  },
];

const TeamHub = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">社团副本大厅</h3>
        <Link to="/clubs" className="text-xs font-medium text-orange-600 flex items-center gap-0.5">
          全部社团 <ArrowRight size={12} />
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {teams.map((t) => (
          <Card
            key={t.id}
            className="min-w-[260px] flex-shrink-0 overflow-hidden border-0 shadow-lg dark:bg-gray-800"
          >
            <CardContent className="p-0">
              <div className={`h-2 ${t.color}`} />
              <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-md bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] font-medium text-gray-600 dark:text-gray-300">
                    {t.tag}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500">
                    <Users size={10} /> {t.members} 人
                  </span>
                </div>
                <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">{t.name}</h4>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t.task}</p>

                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[10px] text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Zap size={10} className="text-orange-500" />
                      团队进度
                    </span>
                    <span>{t.progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                    <div
                      className={`h-full rounded-full ${t.color} transition-all`}
                      style={{ width: `${t.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {t.avatars.map((char, i) => (
                      <Avatar
                        key={i}
                        className="h-6 w-6 border-2 border-white dark:border-gray-800 bg-gray-200"
                      >
                        <AvatarFallback className="text-[9px] font-bold text-gray-600">
                          {char}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-700 text-[9px] text-gray-500">
                      +
                    </div>
                  </div>
                  <Link
                    to={`/clubs/${t.id}`}
                    className="rounded-full bg-gray-900 px-3 py-1 text-xs font-medium text-white hover:bg-gray-800 dark:bg-orange-600 dark:hover:bg-orange-700"
                  >
                    加入
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TeamHub;
