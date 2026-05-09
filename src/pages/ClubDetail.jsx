
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Users, Flame, Check, UserPlus } from "lucide-react";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const allClubs = [
  { id: 1, name: "夜跑特工队", tag: "跑步", members: 12, task: "3人同步夜跑 2km", progress: 66, color: "bg-indigo-500", desc: "夜晚跑步，探索校园每一个角落。每周三、五晚 21:00 集合。", avatars: ["A", "B", "C"] },
  { id: 2, name: "瑜伽冥想社", tag: "瑜伽", members: 8, task: "晨间拉伸 10 分钟", progress: 40, color: "bg-teal-500", desc: "身心合一，寻找内心的平静。每日早晨 7:00 相约操场草坪。", avatars: ["Y", "M", "D"] },
  { id: 3, name: "楼梯战神组", tag: "燃脂", members: 24, task: "单日爬楼 100 层", progress: 85, color: "bg-rose-500", desc: "挑战极限，燃烧卡路里。教学楼楼梯等你来征服。", avatars: ["X", "F", "G"] },
  { id: 4, name: "骑行探索队", tag: "骑行", members: 15, task: "夜骑 5 公里", progress: 30, color: "bg-orange-500", desc: "骑行校园，发现不一样的风景。周末傍晚 18:00 南门集合。", avatars: ["Q", "W", "E"] },
  { id: 5, name: "瑜伽塑形团", tag: "瑜伽", members: 10, task: "每日瑜伽 30 分钟", progress: 55, color: "bg-teal-500", desc: "塑造完美体态，提升身体柔韧性与核心力量。每日早晨 6:30 操场集合。", avatars: ["H", "J", "K"] },
  { id: 6, name: "晨跑活力营", tag: "跑步", members: 20, task: "晨跑打卡 3 公里", progress: 70, color: "bg-indigo-500", desc: "用晨跑唤醒每一天的活力，告别赖床。周一至周五 6:00 操场开跑。", avatars: ["L", "P", "O"] },
];

const ClubDetail = () => {
  const { id } = useParams();
  const club = allClubs.find(c => c.id === Number(id));
  const [joined, setJoined] = useState(() => {
    return localStorage.getItem(`club_joined_${id}`) === "true";
  });

  useEffect(() => {
    localStorage.setItem(`club_joined_${id}`, joined);
  }, [joined, id]);

  if (!club) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">社团不存在</h2>
          <Link to="/clubs" className="mt-2 inline-block text-orange-600">返回社团列表</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
      <div className="mx-auto max-w-md px-4 py-6 space-y-5">
        <div className="flex items-center gap-3">
          <Link to="/clubs" className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-700 dark:text-gray-200">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{club.name}</h1>
        </div>

        <Card className="border-0 shadow-md dark:bg-gray-800">
          <CardContent className="p-4 space-y-4">
            <div className={`h-2 w-full rounded-full ${club.color}`} />
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] font-medium text-gray-600 dark:text-gray-300">{club.tag}</span>
              <span className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500"><Users size={10} /> {club.members} 人</span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">{club.desc}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">当前任务：{club.task}</p>

            <div>
              <div className="mb-1 flex justify-between text-[10px] text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1"><Flame size={10} className="text-orange-500" />团队进度</span>
                <span>{club.progress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                <div className={`h-full rounded-full ${club.color} transition-all`} style={{ width: `${club.progress}%` }} />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {club.avatars.map((char, i) => (
                  <Avatar key={i} className="h-7 w-7 border-2 border-white dark:border-gray-800 bg-gray-200">
                    <AvatarFallback className="text-[9px] font-bold text-gray-600">{char}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-700 text-[9px] text-gray-500">+</div>
              </div>
              <span className="text-xs text-gray-400 dark:text-gray-500">等 {club.members} 位成员</span>
            </div>

            <button
              onClick={() => setJoined(!joined)}
              className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors ${joined ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" : "bg-gray-900 text-white hover:bg-gray-800 dark:bg-orange-600 dark:hover:bg-orange-700"}`}
            >
              {joined ? <><Check size={16} /> 已加入</> : <><UserPlus size={16} /> 加入社团</>}
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClubDetail;

