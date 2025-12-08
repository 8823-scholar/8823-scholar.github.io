import SkillTag from "./SkillTag";

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    description: string;
    dateRange?: string;
    url?: string;
    coverImage?: string;
    tags: string[];
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const coverImageContent = project.coverImage ? (
    <img
      src={project.coverImage}
      alt={project.title}
      className="w-full aspect-video object-cover"
    />
  ) : (
    <div
      className="w-full aspect-video flex items-center justify-center text-white text-lg font-bold"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      {project.title}
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl cursor-pointer">
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {coverImageContent}
        </a>
      ) : (
        coverImageContent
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
            <SkillTag key={tag} skill={tag} size="small" />
          ))}
        </div>
      </div>
    </div>
  );
}
