import type { Metadata } from 'next';
import Link from 'next/link';
import BuildPlanner from '@/components/BuildPlanner';
import ClassRoleMap from '@/components/ClassRoleMap';

export const metadata: Metadata = {
  title: 'Starship Troopers Extermination Build Planner (Update 13)',
  description:
    'A free role-based build planner for Starship Troopers: Extermination — pick a class, squad job and fight range to get a current-patch loadout checklist for Guardian, Sniper, Medic and the other three classes.',
};

export default function BuildPlannerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
        Starship Troopers: Extermination Build Planner
      </h1>
      <p className="text-gray-400 mb-2">
        Pick a class, the job your squad needs, and the range you expect to fight at. The planner returns a
        current-patch role checklist — not a damage calculator.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Update 13 · checked 2026-12-06 · exact gear depends on class progression
      </div>

      <div className="mb-8">
        <ClassRoleMap />
      </div>

      <BuildPlanner />

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <Link href="/guides/class-builds" className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-4 hover:border-cyan-500 transition-colors">
          <span className="text-white font-semibold block mb-1">All six class builds</span>
          <span className="text-gray-400">Hub and comparison table →</span>
        </Link>
        <Link href="/guides/guardian-build" className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-4 hover:border-cyan-500 transition-colors">
          <span className="text-white font-semibold block mb-1">Guardian build</span>
          <span className="text-gray-400">Hold the lane →</span>
        </Link>
        <Link href="/guides/sniper-build" className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-4 hover:border-cyan-500 transition-colors">
          <span className="text-white font-semibold block mb-1">Sniper build</span>
          <span className="text-gray-400">Own the sightline →</span>
        </Link>
      </div>

      <p className="mt-8 text-xs text-gray-500 leading-relaxed">
        The planner is editorial: it uses the official class roles and the current six-class roster. It does not
        invent weapon stats, damage numbers or a best-in-slot list. Confirm your unlocked gear on the live class
        screen before deploying.
      </p>
    </div>
  );
}
