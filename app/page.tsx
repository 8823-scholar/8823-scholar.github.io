import Image from "next/image";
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
}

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

interface PersonalImage {
  filename: string;
  path: string;
  dateTaken: string;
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
          <Image
            src={profile.avatar}
            alt="Profile Avatar"
            width={120}
            height={120}
            className="rounded-full object-cover mx-auto mb-6"
          />
          <h1 className="text-[32px] font-bold mb-2">{profile.name}</h1>
          {profile.alias && (
            <p className="text-[18px] text-[#666] mb-4">{profile.alias}</p>
          )}
          <div className="flex justify-center items-center gap-4 mb-6">
            <a
              href={profile.links.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8DB56D] text-[32px] hover:opacity-70 transition-opacity leading-none"
            >
              𝕏
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8DB56D] hover:opacity-70 transition-opacity"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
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
