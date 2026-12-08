interface HeaderProps {
  show: boolean;
  profile: {
    name: string;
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
          <div className="w-10 h-10 rounded-full bg-[#8DB56D] text-white text-sm font-bold flex items-center justify-center">
            {profile.name}
          </div>
        </div>
      </div>
    </header>
  );
}
