import SkillTag from "./SkillTag";

interface FeaturedProjectCardProps {
  project: {
    id: number;
    title: string;
    description: string;
    dateRange?: string;
    coverImage?: string;
    video?: string;
    videoPoster?: string;
    tags: string[];
    comment?: string;
  };
}

export default function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border-2 border-[#8DB56D] overflow-hidden lg:grid lg:grid-cols-[3fr_2fr]">
      <div className="bg-[#f7faf3] flex flex-col">
        {project.video && (
          <video
            src={project.video}
            poster={project.videoPoster}
            controls
            muted
            playsInline
            preload="metadata"
            className="w-full aspect-video bg-black"
          />
        )}
        {project.coverImage && (
          <a href={project.coverImage} target="_blank" rel="noopener noreferrer" className="block">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full aspect-video object-contain"
            />
          </a>
        )}
      </div>
      <div className="p-6">
        <div className="inline-block text-xs font-bold text-white bg-[#8DB56D] rounded-full px-3 py-1 mb-2">
          いま力を入れていること
        </div>
        <h2 className="text-xl font-bold mb-2">{project.title}</h2>
        <p className="text-[13px] text-[#555] mb-3 leading-[1.7] whitespace-pre-line">
          {project.description}
        </p>
        {project.dateRange && (
          <div className="text-[12px] text-[#999] mb-3">{project.dateRange}</div>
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
