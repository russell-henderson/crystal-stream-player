import { Home, Music, Radio, ListMusic, Heart, Settings, Bot } from 'lucide-react';

const navItems = [
  { icon: <Home />, label: 'Home' },
  { icon: <Music />, label: 'My Library' },
  { icon: <Radio />, label: 'Radio Streams' },
  { icon: <ListMusic />, label: 'Playlists' },
  { icon: <Heart />, label: 'Favorites' },
  { icon: <Settings />, label: 'Settings' },
  { icon: <Bot />, label: 'AI Tools', active: true },
];

const SimpleSidebar = () => (
  <aside className="hidden md:flex flex-col justify-between h-full min-h-screen w-[300px] bg-white/10 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-xl p-8 mr-10">
    <div>
      <div className="flex items-center gap-2 mb-10">
        <span className="text-2xl">🎵</span>
        <span className="font-extrabold text-2xl bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent tracking-wide">NEXUS</span>
      </div>
      <nav className="flex flex-col gap-3">
        {navItems.map((item, i) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all text-white/90 font-medium text-lg ${item.active ? 'bg-cyan-900/30 shadow border border-cyan-400/20 text-cyan-200' : 'hover:bg-cyan-900/10'}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
    <div className="text-xs text-white/60 text-center mt-8">AI Tools</div>
  </aside>
);

export default SimpleSidebar;
