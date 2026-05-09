import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import AchievementWall from "@/components/AchievementWall";

const Achievements = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
    <div className="mx-auto max-w-md px-4 py-6 space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/profile" className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-700 dark:text-gray-200">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">我的成就</h1>
      </div>
      <AchievementWall />
    </div>
  </div>
);

export default Achievements;
