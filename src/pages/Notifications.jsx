import { ArrowLeft, Bell, MessageSquare, Heart, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const notifications = [
  { id: 1, title: "系统通知", desc: "你已连续打卡 7 天，获得「早八战神」称号", icon: Award, color: "text-yellow-500", bg: "bg-yellow-50" },
  { id: 2, title: "社团消息", desc: "夜跑特工队发布了新的团队任务", icon: MessageSquare, color: "text-blue-500", bg: "bg-blue-50" },
  { id: 3, title: "点赞提醒", desc: "燃力之王赞了你的动态", icon: Heart, color: "text-red-500", bg: "bg-red-50" },
];

const Notifications = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
    <div className="mx-auto max-w-md px-4 py-6 space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/profile" className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-700 dark:text-gray-200">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">消息通知</h1>
      </div>
      <div className="space-y-3">
        {notifications.map((n) => {
          const Icon = n.icon;
          return (
            <Card key={n.id} className="border-0 shadow-sm dark:bg-gray-800">
              <CardContent className="flex items-center gap-3 p-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${n.bg} ${n.color}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">{n.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{n.desc}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  </div>
);

export default Notifications;
