interface SkillTagProps {
  skill: string;
  isSelected?: boolean;
  onClick?: () => void;
  size?: "small" | "medium";
}

// スキルアイコンのマッピング
const skillIcons: Record<string, string> = {
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "Ruby on Rails": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-plain.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "Vue.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  Go: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
  Kubernetes: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
  AWS: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
  Unity: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Ruby: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
  Terraform: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
  "Claude Code": "/icons/claude.svg",
  Codex: "/icons/codex.svg",
  Grok: "/icons/grok.svg",
  Antigravity: "/icons/antigravity.svg",
  MCP: "/icons/mcp.svg",
};

export default function SkillTag({
  skill,
  isSelected = false,
  onClick,
  size = "medium",
}: SkillTagProps) {
  const sizeClasses = {
    small: "px-3 py-1.5 text-xs rounded-2xl",
    medium: "px-6 py-2.5 text-sm rounded-full",
  };

  const iconSize = size === "small" ? 14 : 18;
  const hasIcon = skill in skillIcons;

  const baseClasses = "font-medium transition-all inline-flex items-center gap-2";
  const interactiveClasses = onClick ? "cursor-pointer" : "";
  const selectedClasses = isSelected
    ? "bg-[#8DB56D] text-white border-2 border-[#8DB56D]"
    : "bg-white text-[#333] border-2 border-[#e0e0e0] hover:border-[#8DB56D]";

  // smallサイズの場合は選択状態を考慮しない
  const finalClasses =
    size === "small"
      ? `${sizeClasses[size]} ${baseClasses} bg-[#f5f5f5] text-[#333] border border-[#e0e0e0]`
      : `${sizeClasses[size]} ${baseClasses} ${interactiveClasses} ${selectedClasses}`;

  const content = (
    <>
      {hasIcon && (
        <img
          src={skillIcons[skill]}
          alt={skill}
          width={iconSize}
          height={iconSize}
          className="inline-block"
        />
      )}
      {skill}
    </>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className={finalClasses}>
        {content}
      </button>
    );
  }

  return <span className={finalClasses}>{content}</span>;
}
