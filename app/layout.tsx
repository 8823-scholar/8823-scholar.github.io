import type { Metadata } from "next";
import "./globals.css";
import JSON5 from "json5";
import { readFileSync } from "fs";
import { join } from "path";

interface Profile {
  name: string;
  alias?: string;
  avatar: string;
  bio: string;
  links: {
    twitter: string;
    github: string;
  };
}

// プロフィールデータを読み込み
const profileData: Profile = JSON5.parse(
  readFileSync(join(process.cwd(), "data/profile.json5"), "utf-8")
);

// タイトルを動的に生成
const title = profileData.alias 
  ? `${profileData.name} ${profileData.alias}` 
  : profileData.name;

export const metadata: Metadata = {
  title: title,
  description: profileData.bio,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
