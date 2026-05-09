import { Home, Users, Trophy, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navs = [
  { to: "/", icon: Home, label: "首页" },
  { to: "/clubs", icon: Users, label: "社团" },
  { to: "/rankings", icon: Trophy, label: "排行" },
  { to: "/profile", icon: User, label: "我的" },
];

const BottomActionBar = () => {
  const location = useLocation();
  const current = location.pathname;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 px-6 pb-safe pt-2 backdrop-blur-lg">
      <div className="mx-auto flex max-w-md items-center justify-around py-2">
        {navs.map((n) => {
          const active = current === n.to;
          return (
            <Link
              key={n.to}
              to={n.to}
              className={`flex flex-col items-center gap-0.5 transition-colors ${
                active ? "text-orange-600" : "text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
              }`}
            >
              <n.icon size={22} strokeWidth={active ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{n.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomActionBar;
