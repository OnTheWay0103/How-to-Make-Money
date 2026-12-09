'use client';

import { useEffect, useMemo, useState } from 'react';

const HEROES = [
  { name: 'Crown Prince', role: 'Elemental / beginner', pack: 'Base game' },
  { name: 'Ao Bai', role: 'Explosives / dual-wield', pack: 'Base game' },
  { name: 'Qing Yan', role: 'Melee / close range', pack: 'Base game' },
  { name: 'Lei Luo', role: 'Sniper / lightning', pack: 'Base game' },
  { name: 'Tao', role: 'High fire-rate', pack: 'Base game' },
  { name: 'Qian Sui', role: 'Tank / mobility', pack: 'Base game' },
  { name: 'Li', role: 'Fire / skill clear', pack: 'Visitors of Spirit Realm' },
  { name: 'Xing Zhe', role: 'Essence / weapon scaling', pack: 'Visitors of Spirit Realm' },
  { name: 'Nona', role: 'Mecha / safe solo', pack: 'Artisan and Magician' },
  { name: 'Zi Xiao', role: 'Scroll-heavy', pack: 'Artisan and Magician' },
  { name: 'Lyn', role: 'Freeze / burst', pack: 'Realm of Frost and Inkwash' },
  { name: 'Momo', role: 'Ink / weapon skills', pack: 'Realm of Frost and Inkwash' },
  { name: 'Yo Yo', role: 'Summon / staff', pack: 'Echoes From Primal Grove' },
  { name: 'Cang Jue', role: 'Charged weapons', pack: 'Echoes From Primal Grove' },
  { name: 'Lang Yao', role: 'Charge / debuff DPS', pack: 'Lunar Melody (12/8)' },
  { name: 'Loong', role: 'Flight / launchers', pack: 'Lunar Melody (12/8)' },
];

const WEAPONS = [
  'Charge rifle',
  'Sniper rifle',
  'SMG',
  'Rifle',
  'Shotgun',
  'Launcher',
  'Pistol',
  'Injector',
];

const BLESSINGS = [
  'Painkiller',
  'Elemental Master',
  'Atomic Bomb',
  'Sustained Dual-Wield',
  'Gradual Improvement',
  'Thunder & Glory',
  'Blazing Meteor',
  'Flare Calling',
  'Presto Rain',
  'Unbidden Notes',
  'Moon Detonation',
  'Clear Shadow Radiance',
];

const SCROLLS = [
  'Spirit Feline',
  'Paranormality',
  'Phantom Skin',
  'Elemental Share (Gemini)',
  'CritX Share (Gemini)',
  'Spore (Gemini)',
  'Magazine Share (Gemini)',
  'Explosion Range',
  'Lucky Shot',
  'Ability cooldown',
];

const FOCUS = ['Elemental', 'Weapon', 'Skill', 'Survival'];

const HERO_PLAN: Record<string, { weapon: string; blessing: string; focus: string; notes: string[] }> = {
  'Crown Prince': {
    weapon: 'SMG',
    blessing: 'Painkiller',
    focus: 'Elemental',
    notes: ['Roll Painkiller at the Act 1 Spiritual Remnant.', 'Apply Corrosion with Smoke Grenade, then spray a high-RoF Lightning or Fire weapon.', 'Link Elemental Share Gemini.'],
  },
  'Ao Bai': {
    weapon: 'Launcher',
    blessing: 'Atomic Bomb',
    focus: 'Weapon',
    notes: ['Use two explosive weapons and keep Dual-Wield active.', 'Take Magazine Share if reloads interrupt the blast loop.', 'Stack explosion radius, not just raw damage.'],
  },
  'Lei Luo': {
    weapon: 'Sniper rifle',
    blessing: 'Gradual Improvement',
    focus: 'Weapon',
    notes: ['Keep a high-CritX sniper in slot one.', 'Link CritX Share to the off-hand.', 'Use Fatal Current for first-shot burst on elites and bosses.'],
  },
  Li: {
    weapon: 'Rifle',
    blessing: 'Blazing Meteor',
    focus: 'Skill',
    notes: ['Fuel Spiritual Flame with a fast Fire rifle or SMG.', 'Use Blazing Meteor for room clear, not single-target chip.', 'Pick up defensive layers before R7.'],
  },
  'Lang Yao': {
    weapon: 'Charge rifle',
    blessing: 'Presto Rain',
    focus: 'Weapon',
    notes: ['Use Firefly or Rainbow Arch for charged shots.', 'Take Chosen Note: Bass in Act 2 to add Vulnerable.', 'Convert charge speed into Lucky Shot chance.'],
  },
  Loong: {
    weapon: 'Launcher',
    blessing: 'Moon Detonation',
    focus: 'Skill',
    notes: ['Stack Flight duration and Moonburst damage.', 'Use Cloudstride Jade to stay airborne.', 'Breeze Guard gives the squad an instant revive.'],
  },
};

function buildPlan(hero: string, weapon: string, blessing: string, focus: string, scrolls: string[]) {
  const preset = HERO_PLAN[hero];
  const lines = [
    `Hero: ${hero}`,
    `Weapon style: ${weapon}`,
    `Spiritual blessing: ${blessing}`,
    `Ascension focus: ${focus}`,
    `Scrolls / Gemini: ${scrolls.length ? scrolls.join(', ') : 'none selected'}`,
  ];
  if (preset) {
    lines.push('', 'Start with:');
    preset.notes.forEach((note) => lines.push(`- ${note}`));
  } else {
    lines.push('', 'Start with:', `- Use ${weapon} as the main weapon and keep ${blessing} as the first blessing target.`, `- Put early ascensions into ${focus.toLowerCase()} before chasing damage.`);
  }
  lines.push('', 'Before the run:', '- Check the current patch notes; card and blessing names can change.', '- Add one defensive scroll before Reincarnation 7.');
  return lines.join('\n');
}

export default function GunfirePlanner() {
  const [hero, setHero] = useState(HEROES[0].name);
  const [weapon, setWeapon] = useState(WEAPONS[0]);
  const [blessing, setBlessing] = useState(BLESSINGS[0]);
  const [focus, setFocus] = useState(FOCUS[0]);
  const [scrolls, setScrolls] = useState<string[]>(['Spirit Feline']);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Read share-link params after paint, not synchronously in the effect body.
    const id = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const h = params.get('h');
      const w = params.get('w');
      const b = params.get('b');
      const f = params.get('f');
      const s = params.get('s');
      if (h && HEROES.some((x) => x.name === h)) setHero(h);
      if (w && WEAPONS.includes(w)) setWeapon(w);
      if (b && BLESSINGS.includes(b)) setBlessing(b);
      if (f && FOCUS.includes(f)) setFocus(f);
      if (s) setScrolls(s.split(',').filter((x) => SCROLLS.includes(x)));
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const plan = useMemo(() => buildPlan(hero, weapon, blessing, focus, scrolls), [hero, weapon, blessing, focus, scrolls]);

  function toggleScroll(scroll: string) {
    setScrolls((prev) => (prev.includes(scroll) ? prev.filter((x) => x !== scroll) : [...prev, scroll]));
  }

  function shareUrl() {
    const params = new URLSearchParams({ h: hero, w: weapon, b: blessing, f: focus, s: scrolls.join(',') });
    return `${window.location.origin}/build-planner?${params.toString()}`;
  }

  async function copyPlan() {
    try {
      await navigator.clipboard.writeText(`${plan}\n\n${shareUrl()}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 space-y-4">
        <div>
          <label htmlFor="hero" className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Hero</label>
          <select id="hero" value={hero} onChange={(e) => setHero(e.target.value)} className="w-full bg-[#071013] border border-[#2a3a44] rounded-md px-3 py-2 text-sm text-gray-200">
            {HEROES.map((h) => <option key={h.name} value={h.name}>{h.name} — {h.role}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="weapon" className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Weapon style</label>
            <select id="weapon" value={weapon} onChange={(e) => setWeapon(e.target.value)} className="w-full bg-[#071013] border border-[#2a3a44] rounded-md px-3 py-2 text-sm text-gray-200">
              {WEAPONS.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="blessing" className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Spiritual blessing</label>
            <select id="blessing" value={blessing} onChange={(e) => setBlessing(e.target.value)} className="w-full bg-[#071013] border border-[#2a3a44] rounded-md px-3 py-2 text-sm text-gray-200">
              {BLESSINGS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="focus" className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Ascension focus</label>
          <select id="focus" value={focus} onChange={(e) => setFocus(e.target.value)} className="w-full bg-[#071013] border border-[#2a3a44] rounded-md px-3 py-2 text-sm text-gray-200">
            {FOCUS.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">Scrolls / Gemini</p>
          <div className="flex flex-wrap gap-2">
            {SCROLLS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggleScroll(s)}
                className={`px-2.5 py-1.5 rounded-md text-xs border transition-colors ${scrolls.includes(s) ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300' : 'bg-[#071013] border-[#2a3a44] text-gray-400 hover:border-gray-500'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="text-white font-semibold">Your checklist</h3>
          <button type="button" onClick={copyPlan} className="text-xs bg-amber-500 hover:bg-amber-400 text-black font-semibold px-3 py-1.5 rounded-md transition-colors">
            {copied ? 'Copied' : 'Copy + share link'}
          </button>
        </div>
        <pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300 font-sans">{plan}</pre>
        <p className="text-xs text-gray-600 mt-4">
          Sharing is URL-only; nothing is stored on a server. Builds are community archetypes, not official rankings.
        </p>
      </div>
    </div>
  );
}
