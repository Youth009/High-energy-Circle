import { Settings, ChevronRight, Trophy, Users, Flame, Bell, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const menus = [
  { icon: Trophy, label: "我的成就", desc: "已解锁 2 / 20", to: "/achievements" },
  { icon: Users, label: "我的社团", desc: "已加入 1 个社团", to: "/clubs" },
  { icon: Flame, label: "燃力记录", desc: "总燃力 12,580", to: "/rankings" },
  { icon: Bell, label: "消息通知", desc: "3 条未读", to: "/notifications" },
  { icon: Settings, label: "设置", desc: "账号与隐私", to: "/settings" },
  { icon: HelpCircle, label: "帮助与反馈", desc: "", to: "/help" },
];

const Profile = () => {
  const nickname = localStorage.getItem("nickname") || "早八战神";
  const avatar = localStorage.getItem("avatar") || "https://nocode.meituan.com/photo/search?keyword=student,portrait&width=200&height=200";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
      <div className="mx-auto max-w-md px-4 py-6 space-y-5">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">我的</h1>

        <div className="flex items-center gap-4 rounded-2xl bg-white dark:bg-gray-800 p-4 shadow-sm">
          <Avatar className="h-16 w-16 border-4 border-orange-100 dark:border-gray-700">
            <AvatarImage src={avatar} />
            <AvatarFallback className="bg-orange-700 text-white text-xl">燃</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{nickname}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">ID: RAN_8848</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-600 dark:bg-orange-900 dark:text-orange-300">Lv.12 烈焰跑者</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {menus.map((m) => (
            <Link
              key={m.label}
              to={m.to}
              className="flex w-full items-center gap-3 rounded-xl bg-white dark:bg-gray-800 p-3 text-left shadow-sm transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-gray-700">
                <m.icon size={18} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">{m.label}</h4>
                {m.desc && <p className="text-[11px] text-gray-400 dark:text-gray-500">{m.desc}</p>}
              </div>
              <ChevronRight size={16} className="text-gray-300 dark:text-gray-600" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
