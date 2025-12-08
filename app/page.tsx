"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface Project {
  id: number;
  title: string;
  description: string;
  dateRange?: string;
  url?: string;
  coverImage?: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform Migration",
    description:
      "レガシーなモノリシックECプラットフォームをRuby on RailsとGoを使用したマイクロサービスアーキテクチャに移行し、スケーラビリティとパフォーマンスを向上させました。",
    dateRange: "2023年1月 - 2023年3月",
    tags: ["Ruby", "Go"],
  },
  {
    id: 2,
    title: "Serverless Data Pipeline",
    description:
      "AWS Lambda、S3、DynamoDBを使用して、サーバーレスのデータ取り込みおよび処理パイプラインを設計および実装しました。",
    dateRange: "2023年4月 - 2023年6月",
    tags: ["AWS", "Terraform", "TypeScript"],
  },
  {
    id: 3,
    title: "Real-time Analytics Dashboard",
    description:
      "TypeScriptとReactを使用して、リアルタイムデータ可視化とビジネスインテリジェンスのためのインタラクティブな分析ダッシュボードを構築しました。",
    dateRange: "2023年7月 - 2023年9月",
    tags: ["TypeScript", "AWS"],
  },
  {
    id: 4,
    title: "Infrastructure as Code Implementation",
    description:
      "Terraformを使用してAWSインフラストラクチャ全体をコード化し、デプロイメントプロセスを自動化し、環境の一貫性を確保しました。",
    dateRange: "2023年10月 - 現在",
    tags: ["Terraform", "AWS", "Go"],
  },
  {
    id: 5,
    title: "Open Source Contribution",
    description:
      "人気のあるOSSプロジェクトに積極的に貢献し、バグ修正や新機能の実装を行いました。（カバー画像なしのOGP取得例）",
    url: "https://example.com",
    tags: ["Ruby", "TypeScript"],
  },
  {
    id: 6,
    title: "Mobile App Backend",
    description:
      "GoとAWSを使用して、モバイルアプリ用の高速なバックエンドAPIを構築しました。",
    dateRange: "2024年1月 - 2024年3月",
    tags: ["Go", "AWS"],
  },
];

const allSkills = ["Ruby", "TypeScript", "Go", "AWS", "Terraform"];

export default function Home() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const profileSection = document.getElementById("profile");
      if (profileSection) {
        const profileBottom =
          profileSection.offsetTop + profileSection.offsetHeight;
        setShowHeader(window.scrollY > profileBottom);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProjects = selectedSkill
    ? projects.filter((project) => project.tags.includes(selectedSkill))
    : projects;

  return (
    <div className="min-h-screen bg-white">
      {/* 固定ヘッダー */}
      <header
        className={`fixed top-0 left-0 right-0 bg-white shadow-md z-50 transition-all duration-300 ${
          showHeader ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/avatar.jpg"
              alt="Profile Avatar"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
            <div className="text-lg font-bold">Engineer Name</div>
          </div>
          <div className="flex gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8DB56D] text-2xl hover:opacity-70 transition-opacity"
            >
              𝕏
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8DB56D] hover:opacity-70 transition-opacity"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* プロフィールセクション */}
      <section id="profile" className="bg-[#f8f9fa] py-20">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <Image
            src="/avatar.jpg"
            alt="Profile Avatar"
            width={120}
            height={120}
            className="rounded-full object-cover mx-auto mb-6"
          />
          <h1 className="text-[32px] font-bold mb-4">Engineer Name</h1>
          <div className="flex justify-center gap-4 mb-6">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8DB56D] text-[32px] hover:opacity-70 transition-opacity"
            >
              𝕏
            </a>
            <a
              href="https://github.com"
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
            経験豊富なソフトウェアエンジニア。バックエンド開発とクラウドインフラを専門とし、スケーラブルで効率的なシステムの構築とオープンソースプロジェクトへの貢献に情熱を注いでいます。複数の言語と技術に精通し、高品質なコードの提供と問題解決に重点を置いています。
          </p>
        </div>
      </section>

      {/* 区切り線 */}
      <div className="h-px bg-[#e0e0e0] mb-10"></div>

      {/* スキルフィルター */}
      <div className="max-w-[1200px] mx-auto px-8 mb-10">
        <div className="flex justify-center gap-3 flex-wrap">
          {allSkills.map((skill) => (
            <button
              key={skill}
              onClick={() =>
                setSelectedSkill(selectedSkill === skill ? null : skill)
              }
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                selectedSkill === skill
                  ? "bg-[#8DB56D] text-white border-2 border-[#8DB56D]"
                  : "bg-white text-[#333] border-2 border-[#e0e0e0] hover:border-[#8DB56D]"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* プロジェクトグリッド */}
      <div className="max-w-[1200px] mx-auto px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:-translate-y-2 hover:shadow-xl cursor-pointer"
            >
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div
                    className="w-full aspect-video flex items-center justify-center text-white text-lg font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    }}
                  >
                    プロジェクト名
                  </div>
                </a>
              ) : (
                <div className="w-full aspect-video bg-[#e0e0e0] flex items-center justify-center text-[#999] text-sm">
                  Cover Image (16:9)
                </div>
              )}
              <div className="p-6">
                <h2 className="text-xl font-bold mb-3">{project.title}</h2>
                <p className="text-sm text-[#555] mb-3 leading-[1.6]">
                  {project.description}
                </p>
                {project.dateRange && (
                  <div className="text-[13px] text-[#999] mb-4">
                    {project.dateRange}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-2xl text-xs bg-[#f5f5f5] text-[#333] border border-[#e0e0e0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
