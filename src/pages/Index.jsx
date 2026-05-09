import BurnCircleHeader from "@/components/BurnCircleHeader";
import DailyQuests from "@/components/DailyQuests";
import AchievementWall from "@/components/AchievementWall";
import TeamHub from "@/components/TeamHub";
import ActivityChart from "@/components/ActivityChart";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
      <div className="mx-auto max-w-md px-4 py-6 space-y-6">
        <BurnCircleHeader />
        <DailyQuests />
        <TeamHub />
        <AchievementWall />
        <ActivityChart />
      </div>
    </div>
  );
};

export default Index;
