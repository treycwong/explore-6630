import TreeIcon from './TreeIcon';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TreeIcon className="w-8 h-8 text-white" />
          <span className="text-white text-xl font-light tracking-wider">PRIMLAND</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-white text-sm tracking-wider hover:opacity-70 transition-opacity">RESIDENCES</a>
          <a href="#" className="text-white text-sm tracking-wider hover:opacity-70 transition-opacity">ESTATES</a>
          <a href="#" className="text-white text-sm tracking-wider hover:opacity-70 transition-opacity">LIFESTYLE</a>
          <a href="#" className="text-white text-sm tracking-wider hover:opacity-70 transition-opacity">MEMBERSHIP</a>
          <a href="#" className="text-white text-sm tracking-wider border border-white/30 px-4 py-2 hover:bg-white/10 transition-colors">INQUIRE</a>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
