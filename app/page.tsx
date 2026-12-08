import JSON5 from "json5";
import { readFileSync } from "fs";
import { join } from "path";
import ProjectList from "./components/ProjectList";
import PhotoSlider from "./components/PhotoSlider";

interface Project {
  id: number;
  title: string;
  description: string;
  internalName?: string;
  dateRange?: string;
  url?: string;
  coverImage?: string;
  tags: string[];
  comment?: string;
  featured?: boolean;
  video?: string;
  videoPoster?: string;
}

interface PersonalImage {
  filename: string;
  path: string;
  dateTaken: string;
}

interface Profile {
  name: string;
  avatar: string;
  bio: string;
}

export default function Home() {
  // JSON5ファイルを読み込み
  const profileData: Profile = JSON5.parse(
    readFileSync(join(process.cwd(), "data/profile.json5"), "utf-8")
  );
  const projectsData: Project[] = JSON5.parse(
    readFileSync(join(process.cwd(), "data/projects.json5"), "utf-8")
  );

  const personalImagesData: PersonalImage[] = JSON.parse(
    readFileSync(join(process.cwd(), "data/personal_images.json"), "utf-8")
  );

  const profile = profileData;
  const projects = projectsData;

  // 全スキルタグを抽出（LaravelとReduxを除外、Terraformを追加）
  const allSkills = Array.from(
    new Set([...projects.flatMap((project) => project.tags), "Terraform"])
  )
    .filter((skill) => skill !== "Laravel" && skill !== "Redux")
    .sort();

  return (
    <div className="min-h-screen bg-white">
      {/* プロフィールセクション */}
      <section id="profile" className="bg-[#f8f9fa] pt-20 pb-8">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <img
            src={profile.avatar}
            alt=""
            width={120}
            height={120}
            className="rounded-full object-cover mx-auto mb-4 border border-[#e0e0e0]"
          />
          <h1 className="text-[32px] font-bold mb-6">{profile.name}</h1>
          <p className="text-base leading-[1.5] text-[#555] text-left max-w-[800px] mx-auto">
            {profile.bio}
          </p>
        </div>
      </section>

      {/* 個人写真スライダー */}
      <PhotoSlider images={personalImagesData} />

      {/* プロジェクトリスト（クライアントコンポーネント） */}
      <ProjectList projects={projects} allSkills={allSkills} profile={profile} />
    </div>
  );
}
