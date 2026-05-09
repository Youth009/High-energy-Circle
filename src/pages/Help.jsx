import { ArrowLeft, HelpCircle, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const faqs = [
  { q: "如何获得燃力值？", a: "完成每日任务、参与社团活动均可获得燃力值。" },
  { q: "如何加入社团？", a: "在社团页面点击加入按钮即可申请。" },
  { q: "排行榜多久更新一次？", a: "排行榜每周一凌晨更新。" },
];

const Help = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
    <div className="mx-auto max-w-md px-4 py-6 space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/profile" className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-700 dark:text-gray-200">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">帮助与反馈</h1>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <Card key={i} className="border-0 shadow-sm dark:bg-gray-800">
            <CardContent className="p-4 space-y-1">
              <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <HelpCircle size={14} className="text-orange-500" /> {f.q}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 pl-5">{f.a}</p>
            </CardContent>
          </Card>
        ))}
        <Link to="/profile" className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 p-3 text-sm font-bold text-white shadow-sm">
          <MessageCircle size={16} /> 联系客服
        </Link>
      </div>
    </div>
  </div>
);

export default Help;
