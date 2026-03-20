export default function Wallpaper() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 animate-sky-rise" />
      
      <div className="absolute top-1/4 right-2/3 -translate-x-1/2 -translate-y-1/2 animate-sun-rise">
        <div className="relative">
          <div className="w-40 h-40 rounded-full bg-gradient-to-b from-yellow-200 to-yellow-500 animate-sun-glow shadow-[0_0_80px_30px_rgba(250,204,21,0.5)]" />
          <div className="absolute inset-0 w-40 h-40 rounded-full bg-gradient-to-t from-yellow-300 to-transparent opacity-60 animate-pulse" />
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-1/4">
        <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
          <path
            fill="#1a4d1a"
            className="animate-hill-back"
            d="M0,320L48,304C96,288,192,256,288,240C384,224,480,224,576,218.7C672,213,768,203,864,197.3C960,192,1056,192,1152,186.7C1248,181,1344,171,1392,165.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <path
            fill="#2d5a2d"
            className="animate-hill-front"
            d="M0,320L48,312C96,304,192,288,288,277.3C384,267,480,261,576,256C672,251,768,245,864,240C960,235,1056,235,1152,234.7C1248,235,1344,235,1392,234.7L1440,235L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      <div className="absolute inset-0 flex items-center justify-start pl-8 md:pl-16 lg:pl-24">
        <div className="overflow-hidden">
          <h1 className="text-5xl md:text-6xl font-bold text-white animate-typewriter whitespace-nowrap drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
            Good Morning
          </h1>
        </div>
      </div>
    </div>
  );
}
