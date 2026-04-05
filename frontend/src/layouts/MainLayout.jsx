import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden text-slate-800">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 immersive-grid opacity-50" />
        <div className="absolute left-[-16rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#8dd5c7]/35 blur-3xl" />
        <div className="absolute right-[-10rem] top-8 h-[30rem] w-[30rem] rounded-full bg-[#f7b267]/30 blur-3xl" />
        <div className="absolute bottom-[-16rem] left-1/4 h-[36rem] w-[36rem] rounded-full bg-[#70b8ff]/22 blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[8%] h-[24rem] w-[24rem] rounded-full bg-white/35 blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-10 min-h-screen px-3 pb-6 pt-24 sm:px-5 lg:px-8 lg:pb-8 lg:pt-28">
        <div className="mx-auto w-full max-w-[1600px]">
          <Outlet />
        </div>
      </main>

      <footer className="relative z-10 px-3 pb-4 sm:px-5 lg:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 rounded-[26px] border border-white/45 bg-white/18 px-5 py-4 text-xs uppercase tracking-[0.22em] text-slate-600 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <p>SwiftCart glassmorphism shell</p>
          <p>Catalog, checkout, and admin through frosted layers</p>
        </div>
      </footer>
    </div>
  );
}
