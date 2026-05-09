import { ArrowLeft, Camera, Save } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const presetAvatars = [
  "https://nocode.meituan.com/photo/search?keyword=student,portrait&width=200&height=200",
  "https://nocode.meituan.com/photo/search?keyword=cat,cute&width=200&height=200",
  "https://nocode.meituan.com/photo/search?keyword=dog,smile&width=200&height=200",
  "https://nocode.meituan.com/photo/search?keyword=robot,cool&width=200&height=200",
  "https://nocode.meituan.com/photo/search?keyword=anime,character&width=200&height=200",
  "https://nocode.meituan.com/photo/search?keyword=superhero,cartoon&width=200&height=200",
];

const AccountInfo = () => {
  const [nickname, setNickname] = useState(() => localStorage.getItem("nickname") || "早八战神");
  const [avatar, setAvatar] = useState(() => localStorage.getItem("avatar") || presetAvatars[0]);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef(null);

  const handleSave = () => {
    localStorage.setItem("nickname", nickname);
    localStorage.setItem("avatar", avatar);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatar(url);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24">
      <div className="mx-auto max-w-md px-4 py-6 space-y-6">
        <div className="flex items-center gap-3">
          <Link to="/settings" className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-700 dark:text-gray-200">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">账号信息</h1>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="relative cursor-pointer" onClick={() => fileRef.current?.click()}>
            <Avatar className="h-24 w-24 border-4 border-orange-100 dark:border-gray-700">
              <AvatarImage src={avatar} />
              <AvatarFallback className="bg-orange-700 text-white text-2xl">燃</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-white">
              <Camera size={14} />
            </div>
          </div>
          <input type="file" accept="image/*" className="hidden" ref={fileRef} onChange={handleFile} />
          <p className="text-xs text-gray-500 dark:text-gray-400">点击头像上传或选择下方头像</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {presetAvatars.map((url) => (
            <button
              key={url}
              onClick={() => setAvatar(url)}
              className={`rounded-xl overflow-hidden border-2 transition-all ${avatar === url ? "border-orange-500 scale-95" : "border-transparent"}`}
            >
              <img src={url} alt="avatar" className="mx-auto object-cover h-20 w-full" />
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-900 dark:text-gray-100">昵称</label>
          <Input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="请输入昵称"
            className="rounded-xl dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
          />
        </div>

        <Button
          onClick={handleSave}
          className="w-full rounded-xl bg-orange-500 hover:bg-orange-600 text-white"
        >
          <Save size={16} className="mr-1" /> {saved ? "已保存" : "保存修改"}
        </Button>
      </div>
    </div>
  );
};

export default AccountInfo;
