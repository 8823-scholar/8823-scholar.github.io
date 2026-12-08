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
    <div className="bg-white rounded-xl shadow-md border-2 border-[#8DB56D] overflow-hidden">
      {project.video && (
        <video
          src={project.video}
          poster={project.videoPoster}
          controls
          muted
          playsInline
          preload="metadata"
          className="w-full bg-black"
        />
      )}
      {project.coverImage && (
        <a href={project.coverImage} target="_blank" rel="noopener noreferrer" className="block bg-[#f7faf3]">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full object-contain"
          />
        </a>
      )}
      <div className="p-8">
        <div className="inline-block text-xs font-bold text-white bg-[#8DB56D] rounded-full px-3 py-1 mb-3">
          いま力を入れていること
        </div>
        <h2 className="text-2xl font-bold mb-3">{project.title}</h2>
        <p className="text-sm text-[#555] mb-4 leading-[1.8] whitespace-pre-line">
          {project.description}
        </p>
        {project.comment && (
          <p className="text-sm text-[#6b7a5e] bg-[#f3f8ec] rounded-lg p-3 mb-4 leading-[1.7]">
            {project.comment}
          </p>
        )}
        {project.dateRange && (
          <div className="text-[13px] text-[#999] mb-4">{project.dateRange}</div>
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
