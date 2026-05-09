import { ArrowLeft, Shield, User, Bell, Moon, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "@/components/ThemeProvider";
import { Switch } from "@/components/ui/switch";

const settings = [
  { icon: User, label: "账号信息", desc: "修改头像、昵称", to: "/account-info" },
  { icon: Shield, label: "隐私设置", desc: "运动数据可见范围", to: "/privacy-settings" },
  { icon: Bell, label: "消息推送", desc: "开启或关闭推送", to: "/push-settings" },
];

const Settings = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
      <div className="mx-auto max-w-md px-4 py-6 space-y-5">
        <div className="flex items-center gap-3">
          <Link to="/profile" className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-700 dark:text-gray-200">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">设置</h1>
        </div>
        <div className="space-y-2">
          {settings.map((s) => (
            <Link key={s.label} to={s.to} className="flex items-center gap-3 rounded-xl bg-white dark:bg-gray-800 p-3 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-gray-700">
                <s.icon size={18} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">{s.label}</h4>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">{s.desc}</p>
              </div>
            </Link>
          ))}

          <div className="flex items-center gap-3 rounded-xl bg-white dark:bg-gray-800 p-3 shadow-sm">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-gray-700">
              <Moon size={18} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">深色模式</h4>
              <p className="text-[11px] text-gray-400 dark:text-gray-500">{theme === "dark" ? "已开启" : "已关闭"}</p>
            </div>
            <Switch checked={theme === "dark"} onCheckedChange={(v) => setTheme(v ? "dark" : "light")} />
          </div>

          <Link to="/" className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 py-3 text-sm font-bold text-red-600 dark:bg-red-900 dark:text-red-300">
            <LogOut size={16} /> 退出登录
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Settings;
