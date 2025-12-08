import Image from "next/image";

interface HeaderProps {
  show: boolean;
  profile: {
    name: string;
    alias?: string;
    avatar: string;
    links: {
      twitter: string;
      github: string;
    };
  };
}

export default function Header({ show, profile }: HeaderProps) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 bg-white shadow-md z-50 transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image
            src={profile.avatar}
            alt="Profile Avatar"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <div>
            <div className="text-lg font-bold leading-tight">{profile.name}</div>
            {profile.alias && (
              <div className="text-xs text-[#666] leading-tight mt-0.5">{profile.alias}</div>
            )}
          </div>
        </div>
          <div className="flex items-center gap-4">
            <a
              href={profile.links.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8DB56D] text-[20px] hover:opacity-70 transition-opacity leading-none"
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
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
      </div>
    </header>
  );
}
