interface SkillTagProps {
  skill: string;
  isSelected?: boolean;
  onClick?: () => void;
  size?: "small" | "medium";
}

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

  const baseClasses = "font-medium transition-all";
  const interactiveClasses = onClick ? "cursor-pointer" : "";
  const selectedClasses = isSelected
    ? "bg-[#8DB56D] text-white border-2 border-[#8DB56D]"
    : "bg-white text-[#333] border-2 border-[#e0e0e0] hover:border-[#8DB56D]";

  // smallサイズの場合は選択状態を考慮しない
  const finalClasses =
    size === "small"
      ? `${sizeClasses[size]} ${baseClasses} bg-[#f5f5f5] text-[#333] border border-[#e0e0e0]`
      : `${sizeClasses[size]} ${baseClasses} ${interactiveClasses} ${selectedClasses}`;

  if (onClick) {
    return (
      <button onClick={onClick} className={finalClasses}>
        {skill}
      </button>
    );
  }

  return <span className={finalClasses}>{skill}</span>;
}
