import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { day: "周一", value: 35 },
  { day: "周二", value: 58 },
  { day: "周三", value: 42 },
  { day: "周四", value: 80 },
  { day: "周五", value: 65 },
  { day: "周六", value: 95 },
  { day: "周日", value: 72 },
];

const ActivityChart = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">本周燃力趋势</h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">总燃力 447</span>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm">
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={data} barCategoryGap="30%">
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="value" radius={[6, 6, 6, 6]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === 5 ? "#F97316" : "#FED7AA"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 dark:from-gray-800 dark:to-gray-700 p-3 text-center">
          <p className="text-xl font-bold text-orange-600">7</p>
          <p className="text-[10px] text-gray-600 dark:text-gray-400">连续打卡(天)</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-700 p-3 text-center">
          <p className="text-xl font-bold text-blue-600">12.5</p>
          <p className="text-[10px] text-gray-600 dark:text-gray-400">本周里程(km)</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 dark:from-gray-800 dark:to-gray-700 p-3 text-center">
          <p className="text-xl font-bold text-purple-600">3</p>
          <p className="text-[10px] text-gray-600 dark:text-gray-400">解锁成就</p>
        </div>
      </div>
    </div>
  );
};

export default ActivityChart;
