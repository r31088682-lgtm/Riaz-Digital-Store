import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#09090b] pt-20 pb-10 mt-auto relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 text-white group mb-6 w-fit">
              <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                <GraduationCap className="h-5 w-5 text-indigo-400" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white uppercase tracking-widest text-sm">Riaz Academy</span>
            </Link>
            <p className="text-zinc-500 text-sm font-light leading-relaxed max-w-sm mb-8">
              Empowering the next generation of digital creators, engineers, and designers with premium educational resources. Build your future today.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-6 text-xs tracking-widest uppercase">Resources</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-400 hover:text-indigo-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-indigo-400 transition-colors"></span> Masterclasses</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-indigo-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-indigo-400 transition-colors"></span> Success Stories</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-indigo-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-indigo-400 transition-colors"></span> Blog & Guides</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-indigo-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-indigo-400 transition-colors"></span> Support Center</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-6 text-xs tracking-widest uppercase">Legal</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-400 hover:text-white text-sm transition-colors flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-white transition-colors"></span> Privacy Policy</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white text-sm transition-colors flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-white transition-colors"></span> Terms of Service</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white text-sm transition-colors flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-white transition-colors"></span> Refund Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-zinc-600 text-xs font-mono tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Riaz Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-3 bg-[#121214] border border-white/5 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_2px_rgba(34,197,94,0.4)]"></span>
            <span className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase">Academy Systems Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
