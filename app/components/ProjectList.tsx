"use client";

import { useState, useEffect } from "react";
import ProjectCard from "./ProjectCard";
import FeaturedProjectCard from "./FeaturedProjectCard";
import SkillTag from "./SkillTag";
import Header from "./Header";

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

interface ProjectListProps {
  projects: Project[];
  allSkills: string[];
  profile: Profile;
}

export default function ProjectList({
  projects,
  allSkills,
  profile,
}: ProjectListProps) {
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
  const featuredProjects = filteredProjects.filter((project) => project.featured);
  const regularProjects = filteredProjects.filter((project) => !project.featured);

  return (
    <>
      {/* 固定ヘッダー */}
      <Header show={showHeader} profile={profile} />

      {/* 区切り線 */}
      <div className="h-px bg-[#e0e0e0] mb-10"></div>

      {/* スキルフィルター */}
      <div className="max-w-[1200px] mx-auto px-8 mb-10">
        <div className="flex justify-center gap-3 flex-wrap">
          <SkillTag
            skill="ALL"
            isSelected={selectedSkill === null}
            onClick={() => setSelectedSkill(null)}
          />
          {allSkills.map((skill) => (
            <SkillTag
              key={skill}
              skill={skill}
              isSelected={selectedSkill === skill}
              onClick={() =>
                setSelectedSkill(selectedSkill === skill ? null : skill)
              }
            />
          ))}
        </div>
      </div>

      {/* プロジェクトグリッド */}
      <div className="max-w-[1200px] mx-auto px-8 pb-20">
        {featuredProjects.map((project) => (
          <div key={project.id} className="mb-10">
            <FeaturedProjectCard project={project} />
          </div>
        ))}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </>
  );
}
