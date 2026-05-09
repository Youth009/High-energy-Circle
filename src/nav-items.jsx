import { Flame, Users, Trophy, User } from "lucide-react";
import Index from "./pages/Index.jsx";
import Clubs from "./pages/Clubs.jsx";
import Rankings from "./pages/Rankings.jsx";
import Profile from "./pages/Profile.jsx";

export const navItems = [
  {
    title: "燃圈",
    to: "/",
    icon: <Flame className="h-4 w-4 text-orange-500" />,
    page: <Index />,
  },
  {
    title: "社团",
    to: "/clubs",
    icon: <Users className="h-4 w-4 text-orange-500" />,
    page: <Clubs />,
  },
  {
    title: "排行",
    to: "/rankings",
    icon: <Trophy className="h-4 w-4 text-orange-500" />,
    page: <Rankings />,
  },
  {
    title: "我的",
    to: "/profile",
    icon: <User className="h-4 w-4 text-orange-500" />,
    page: <Profile />,
  },
];
