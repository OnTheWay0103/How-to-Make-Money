export default function ClassRoleMap() {
  const nodes = [
    { x: 150, y: 70, name: 'Ranger', role: 'Move / routine', color: '#22d3ee', symbol: '➤' },
    { x: 400, y: 45, name: 'Sniper', role: 'Sightline', color: '#a78bfa', symbol: '◎' },
    { x: 650, y: 70, name: 'Demolisher', role: 'Pressure', color: '#fb923c', symbol: '✹' },
    { x: 150, y: 320, name: 'Engineer', role: 'Build / repair', color: '#facc15', symbol: '⚒' },
    { x: 400, y: 345, name: 'Guardian', role: 'Hold', color: '#4ade80', symbol: '▣' },
    { x: 650, y: 320, name: 'Medic', role: 'Recover', color: '#f472b6', symbol: '✚' },
  ];

  return (
    <figure className="bg-[#0e1b20] border border-[#1d3038] rounded-xl p-4 md:p-6">
      <svg
        viewBox="0 0 800 410"
        role="img"
        aria-labelledby="role-map-title role-map-desc"
        className="w-full h-auto"
      >
        <title id="role-map-title">Starship Troopers: Extermination six-class role map</title>
        <desc id="role-map-desc">
          A diagram of six classes around the squad objective: Ranger moves, Sniper watches sightlines,
          Demolisher breaks density, Engineer builds, Guardian holds, Medic recovers.
        </desc>

        <defs>
          <radialGradient id="objectiveGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0e7490" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0e7490" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="400" cy="205" r="150" fill="url(#objectiveGlow)" />

        {nodes.map((n) => (
          <line
            key={`line-${n.name}`}
            x1="400"
            y1="205"
            x2={n.x}
            y2={n.y}
            stroke={n.color}
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="5 7"
          />
        ))}

        <circle cx="400" cy="205" r="72" fill="#071013" stroke="#22d3ee" strokeWidth="2" />
        <text x="400" y="195" textAnchor="middle" fill="#e5e7eb" fontSize="15" fontWeight="700">
          SQUAD
        </text>
        <text x="400" y="216" textAnchor="middle" fill="#22d3ee" fontSize="13" fontWeight="600">
          OBJECTIVE
        </text>
        <text x="400" y="236" textAnchor="middle" fill="#6b7280" fontSize="10">
          pick by task
        </text>

        {nodes.map((n) => (
          <g key={n.name}>
            <rect
              x={n.x - 95}
              y={n.y - 32}
              width="190"
              height="64"
              rx="12"
              fill="#071013"
              stroke={n.color}
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <circle cx={n.x - 66} cy={n.y} r="18" fill={n.color} fillOpacity="0.15" stroke={n.color} strokeWidth="1.5" />
            <text x={n.x - 66} y={n.y + 6} textAnchor="middle" fill={n.color} fontSize="18">
              {n.symbol}
            </text>
            <text x={n.x - 38} y={n.y - 4} fill="#e5e7eb" fontSize="15" fontWeight="700">
              {n.name}
            </text>
            <text x={n.x - 38} y={n.y + 15} fill="#9ca3af" fontSize="11">
              {n.role}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-xs text-gray-500 leading-relaxed">
        Role map, not a damage tier: the class you pick should answer the squad task in front of you. Exact weapons
        and perks depend on class progression.
      </figcaption>
    </figure>
  );
}
