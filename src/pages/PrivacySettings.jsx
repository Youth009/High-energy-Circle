import { ArrowLeft, UserCircle, Eye, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";

const items = [
  { key: "profileVisible", label: "个人资料可见", desc: "允许其他用户查看你的个人资料", icon: UserCircle },
  { key: "dataVisible", label: "运动数据可见", desc: "允许其他用户查看你的运动数据", icon: Globe },
  { key: "dynamicVisible", label: "动态可见", desc: "允许其他用户查看你的动态", icon: Eye },
];

const PrivacySettings = () => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("privacySettings");
    return saved ? JSON.parse(saved) : { profileVisible: true, dataVisible: false, dynamicVisible: true };
  });

  useEffect(() => {
    localStorage.setItem("privacySettings", JSON.stringify(settings));
  }, [settings]);

  const toggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
      <div className="mx-auto max-w-md px-4 py-6 space-y-5">
        <div className="flex items-center gap-3">
          <Link to="/settings" className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-700 dark:text-gray-200">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">隐私设置</h1>
        </div>

        <div className="space-y-3">
          {items.map((item) => {
            const Icon = item.icon;
            const enabled = settings[item.key];
            return (
              <div key={item.key} className="flex items-center gap-3 rounded-xl bg-white dark:bg-gray-800 p-4 shadow-sm">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${enabled ? "bg-orange-50 text-orange-600" : "bg-gray-100 text-gray-400"} dark:bg-gray-700`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">{item.label}</h4>
                  <p className="text-[11px] text-gray-400 dark:text-gray-500">{item.desc}</p>
                </div>
                <Switch checked={enabled} onCheckedChange={() => toggle(item.key)} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PrivacySettings;
