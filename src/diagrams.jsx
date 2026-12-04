/** Original teaching drawings. They are not copies of the textbook figures. */

function Frame({ title, caption, children }) {
  return (
    <figure className="figure">
      <figcaption>
        <strong>{title}</strong>
        <span>{caption}</span>
      </figcaption>
      <div className="figure-svg">{children}</div>
    </figure>
  )
}

function AgePower() {
  return (
    <Frame
      title="Age and cancer"
      caption="A schematic, not a data plot. Incidence rises steeply with age. The chapter treats age as the dominant risk."
    >
      <svg viewBox="0 0 360 180" role="img" aria-label="Curve of cancer incidence rising steeply with age">
        <line x1="36" y1="150" x2="340" y2="150" stroke="#1c1612" />
        <line x1="36" y1="150" x2="36" y2="18" stroke="#1c1612" />
        <path d="M36 142 C 120 140, 180 130, 220 100 S 300 30, 336 22" fill="none" stroke="#8e2a33" strokeWidth="3" />
        <text x="150" y="172" fontSize="12" fill="#4a4038">Age</text>
        <text x="8" y="24" fontSize="12" fill="#4a4038">Risk</text>
      </svg>
    </Frame>
  )
}

function CancerSteps() {
  const steps = ['Local growth', 'Invades', 'Enters vessel', 'Seeds a distant site']
  return (
    <Frame title="From a local cell to a distant one" caption="The sequence a solid tumor has to complete. Each step can fail.">
      <svg viewBox="0 0 520 120" role="img" aria-label="Four steps from local growth to a distant seed">
        {steps.map((label, i) => (
          <g key={label} transform={`translate(${16 + i * 126}, 28)`}>
            <rect width="110" height="64" rx="8" fill={i === 3 ? '#8e2a33' : '#f7f1e6'} stroke="#1c1612" />
            <text x="55" y="38" textAnchor="middle" fontSize="13" fill={i === 3 ? '#f7f1e6' : '#1c1612'}>{label}</text>
            {i < 3 && <path d="M114 32 H122" stroke="#1c1612" markerEnd="url(#arrow)" />}
          </g>
        ))}
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6 Z" fill="#1c1612" />
          </marker>
        </defs>
      </svg>
    </Frame>
  )
}

function CellCycle() {
  const phases = [
    ['G1', 'Growth, restriction point'],
    ['S', 'DNA is copied'],
    ['G2', 'The copy is checked'],
    ['M', 'The cell divides'],
  ]
  return (
    <Frame title="The cell cycle" caption="Checkpoints sit between these phases. A cancer cell is one that keeps passing them.">
      <svg viewBox="0 0 440 150" role="img" aria-label="G1, S, G2, and M around a cycle">
        <circle cx="220" cy="78" r="46" fill="none" stroke="#4d3b6b" strokeWidth="10" />
        {phases.map(([name, note], i) => {
          const angle = (-90 + i * 90) * (Math.PI / 180)
          const x = 220 + Math.cos(angle) * 78
          const y = 78 + Math.sin(angle) * 62
          return (
            <g key={name}>
              <text x={x} y={y} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1c1612">{name}</text>
              <text x={x} y={y + 14} textAnchor="middle" fontSize="10" fill="#4a4038">{note}</text>
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

function Tnm() {
  const boxes = [
    ['T', 'How far the primary has grown'],
    ['N', 'Whether regional nodes are involved'],
    ['M', 'Whether there is a distant site'],
  ]
  return (
    <Frame title="T, N, and M" caption="Stage is not one number. Treatment often turns on M, and on what T and N still allow locally.">
      <svg viewBox="0 0 480 110" role="img" aria-label="T N M staging boxes">
        {boxes.map(([letter, note], i) => (
          <g key={letter} transform={`translate(${12 + i * 156}, 16)`}>
            <rect width="144" height="80" rx="8" fill="#f7f1e6" stroke="#1c1612" />
            <text x="16" y="36" fontSize="22" fontWeight="700" fill="#8e2a33">{letter}</text>
            <text x="16" y="58" fontSize="11" fill="#1c1612">{note}</text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

function NeutropeniaClock() {
  return (
    <Frame title="After cytotoxic chemotherapy" caption="The neutrophil count falls, bottoms, then recovers. Fever during the trough is an emergency.">
      <svg viewBox="0 0 420 150" role="img" aria-label="Neutrophil count falling to a nadir then recovering">
        <line x1="28" y1="120" x2="400" y2="120" stroke="#1c1612" />
        <path d="M40 40 C 80 42, 110 70, 160 108 S 250 112, 300 70 S 370 36, 400 34" fill="none" stroke="#8e2a33" strokeWidth="3" />
        <line x1="28" y1="96" x2="400" y2="96" stroke="#4d3b6b" strokeDasharray="4 4" />
        <text x="32" y="90" fontSize="11" fill="#4d3b6b">ANC 500</text>
        <text x="150" y="140" fontSize="12" fill="#4a4038">Days after the dose</text>
        <text x="168" y="20" fontSize="12" fill="#1c1612">Nadir</text>
      </svg>
    </Frame>
  )
}

function Tls() {
  const labs = [
    ['Potassium', 'up'],
    ['Phosphate', 'up'],
    ['Uric acid', 'up'],
    ['Calcium', 'down'],
  ]
  return (
    <Frame title="Tumor lysis, four labs" caption="Cells break open. Nucleic acids become uric acid. Potassium and phosphate rise. Calcium falls as it binds phosphate.">
      <svg viewBox="0 0 440 120" role="img" aria-label="Four laboratory changes in tumor lysis">
        {labs.map(([name, dir], i) => (
          <g key={name} transform={`translate(${16 + (i % 4) * 106}, 20)`}>
            <rect width="96" height="78" rx="8" fill={dir === 'down' ? '#2c4a4a' : '#8e2a33'} />
            <text x="48" y="32" textAnchor="middle" fontSize="12" fill="#f7f1e6">{name}</text>
            <text x="48" y="56" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f7f1e6">{dir}</text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

function Cord() {
  return (
    <Frame title="Where cord compression hurts" caption="Thoracic spine is the usual level. Pain often comes before weakness, and it is worse when the patient lies flat.">
      <svg viewBox="0 0 360 160" role="img" aria-label="Spine with thoracic segment marked as the common site">
        <rect x="168" y="10" width="24" height="140" rx="8" fill="#e7dcc8" stroke="#1c1612" />
        <rect x="160" y="48" width="40" height="62" rx="6" fill="#8e2a33" />
        <text x="16" y="28" fontSize="12" fill="#4a4038">Cervical · about 10%</text>
        <text x="16" y="84" fontSize="12" fill="#8e2a33">Thoracic · about 70%</text>
        <text x="16" y="136" fontSize="12" fill="#4a4038">Lumbosacral · about 20%</text>
      </svg>
    </Frame>
  )
}

function Hypercalcemia() {
  return (
    <Frame title="Hypercalcemia sits in two chapters" caption="Chapter 80 names it as the most common paraneoplastic syndrome and sends the mechanism and treatment to chapter 98.">
      <svg viewBox="0 0 420 90" role="img" aria-label="Arrow from chapter 80 to chapter 98 for hypercalcemia">
        <rect x="16" y="22" width="140" height="48" rx="8" fill="#f7f1e6" stroke="#1c1612" />
        <text x="86" y="52" textAnchor="middle" fontSize="14" fill="#1c1612">Ch. 80 names it</text>
        <path d="M164 46 H240" stroke="#1c1612" />
        <path d="M232 40 L246 46 L232 52" fill="#1c1612" />
        <rect x="250" y="22" width="154" height="48" rx="8" fill="#8e2a33" />
        <text x="327" y="52" textAnchor="middle" fontSize="14" fill="#f7f1e6">Ch. 98 explains it</text>
      </svg>
    </Frame>
  )
}

function Svc() {
  return (
    <Frame title="SVC syndrome" caption="Venous return from the head and arms is blocked. The immediately dangerous part of a mediastinal mass is the airway, not the swelling itself.">
      <svg viewBox="0 0 360 140" role="img" aria-label="Upper chest with a mass beside the airway and the superior vena cava">
        <ellipse cx="180" cy="78" rx="90" ry="50" fill="#f7f1e6" stroke="#1c1612" />
        <rect x="168" y="40" width="16" height="70" rx="6" fill="#e7dcc8" stroke="#1c1612" />
        <circle cx="214" cy="72" r="22" fill="#8e2a33" />
        <text x="20" y="24" fontSize="12" fill="#4a4038">Airway in the middle. Mass to one side.</text>
      </svg>
    </Frame>
  )
}

function AnemiaBranch() {
  return (
    <Frame title="Reading the iron studies" caption="Chapter 102 separates empty stores from iron locked away by inflammation, and both from thalassemia trait.">
      <svg viewBox="0 0 460 150" role="img" aria-label="Three branches of a microcytic anemia">
        {[
          ['Low ferritin', 'Iron deficiency'],
          ['High ferritin, low saturation', 'Inflammation'],
          ['Normal iron studies', 'Thalassemia trait'],
        ].map(([a, b], i) => (
          <g key={b} transform={`translate(${12 + i * 150}, 28)`}>
            <rect width="138" height="96" rx="8" fill="#f7f1e6" stroke="#1c1612" />
            <text x="69" y="36" textAnchor="middle" fontSize="12" fill="#8e2a33">{a}</text>
            <text x="69" y="64" textAnchor="middle" fontSize="13" fill="#1c1612">{b}</text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

function Hemoglobin() {
  return (
    <Frame title="Hemoglobins on a strip" caption="A schematic of where adult, fetal, and A2 hemoglobins sit. The chapter uses the pattern, not a single percent, to name the disorder.">
      <svg viewBox="0 0 420 120" role="img" aria-label="Schematic hemoglobin electrophoresis lanes">
        {['A', 'F', 'A2', 'S'].map((name, i) => (
          <g key={name}>
            <rect x={40 + i * 90} y={30} width="16" height={70 - i * 8} fill={i === 3 ? '#8e2a33' : '#4d3b6b'} />
            <text x={48 + i * 90} y="116" textAnchor="middle" fontSize="12" fill="#1c1612">{name}</text>
          </g>
        ))}
        <text x="16" y="18" fontSize="12" fill="#4a4038">Origin</text>
      </svg>
    </Frame>
  )
}

function Megaloblast() {
  return (
    <Frame title="Nuclear-cytoplasmic lag" caption="In megaloblastic anemia the nucleus matures late. The cytoplasm has already hemoglobinized.">
      <svg viewBox="0 0 360 120" role="img" aria-label="Two cells, one with a mature nucleus and one with an open immature nucleus">
        <circle cx="90" cy="62" r="40" fill="#e7b7b0" stroke="#1c1612" />
        <circle cx="90" cy="62" r="16" fill="#4d3b6b" />
        <text x="90" y="112" textAnchor="middle" fontSize="12" fill="#4a4038">Mature</text>
        <circle cx="250" cy="62" r="40" fill="#e7b7b0" stroke="#1c1612" />
        <circle cx="250" cy="62" r="24" fill="none" stroke="#4d3b6b" strokeWidth="6" />
        <text x="250" y="112" textAnchor="middle" fontSize="12" fill="#4a4038">Megaloblast</text>
      </svg>
    </Frame>
  )
}

function Hemolysis() {
  return (
    <Frame title="Where the red cell fails" caption="Inside the cell: membrane, enzyme, hemoglobin. Outside the cell: antibody, fragmenting vessels, complement.">
      <svg viewBox="0 0 440 130" role="img" aria-label="Intrinsic and extrinsic causes of hemolysis">
        <rect x="16" y="24" width="190" height="84" rx="8" fill="#f7f1e6" stroke="#1c1612" />
        <rect x="230" y="24" width="190" height="84" rx="8" fill="#f7f1e6" stroke="#1c1612" />
        <text x="111" y="50" textAnchor="middle" fontSize="14" fill="#8e2a33">Inside the cell</text>
        <text x="111" y="76" textAnchor="middle" fontSize="12" fill="#1c1612">Membrane, enzyme, hemoglobin</text>
        <text x="325" y="50" textAnchor="middle" fontSize="14" fill="#8e2a33">Outside the cell</text>
        <text x="325" y="76" textAnchor="middle" fontSize="12" fill="#1c1612">Antibody, valve, complement</text>
      </svg>
    </Frame>
  )
}

function Philadelphia() {
  return (
    <Frame title="The Philadelphia rearrangement" caption="Material swaps between chromosomes 9 and 22. The new junction makes BCR-ABL, a tyrosine kinase that does not turn off.">
      <svg viewBox="0 0 420 130" role="img" aria-label="Chromosomes 9 and 22 exchanging material">
        <rect x="40" y="20" width="22" height="90" rx="8" fill="#4d3b6b" />
        <rect x="70" y="20" width="22" height="70" rx="8" fill="#4d3b6b" />
        <rect x="250" y="40" width="18" height="70" rx="8" fill="#8e2a33" />
        <rect x="276" y="20" width="18" height="50" rx="8" fill="#c4a15a" />
        <path d="M100 40 C 160 10, 200 20, 248 36" fill="none" stroke="#1c1612" />
        <text x="40" y="126" fontSize="12" fill="#1c1612">9</text>
        <text x="250" y="126" fontSize="12" fill="#1c1612">22, now shorter</text>
      </svg>
    </Frame>
  )
}

function Coagulation() {
  return (
    <Frame title="Two lab doors into the cascade" caption="A long PT points at factor VII or the shared path. A long aPTT points at the intrinsic factors. Both long: a shared factor, fibrinogen, or consumption.">
      <svg viewBox="0 0 440 140" role="img" aria-label="PT and aPTT joining a common pathway">
        <rect x="20" y="16" width="150" height="40" rx="8" fill="#f7f1e6" stroke="#1c1612" />
        <rect x="270" y="16" width="150" height="40" rx="8" fill="#f7f1e6" stroke="#1c1612" />
        <text x="95" y="42" textAnchor="middle" fontSize="14">PT · factor VII</text>
        <text x="345" y="42" textAnchor="middle" fontSize="14">aPTT · VIII IX XI</text>
        <path d="M95 56 L220 96" stroke="#1c1612" />
        <path d="M345 56 L220 96" stroke="#1c1612" />
        <rect x="120" y="96" width="200" height="32" rx="8" fill="#8e2a33" />
        <text x="220" y="117" textAnchor="middle" fontSize="13" fill="#f7f1e6">Common path · X, V, II, fibrin</text>
      </svg>
    </Frame>
  )
}

function HitTiming() {
  return (
    <Frame title="When heparin-induced thrombocytopenia appears" caption="The count usually falls 5 to 14 days after heparin starts, sooner if heparin was given in the past 3 months.">
      <svg viewBox="0 0 420 110" role="img" aria-label="Timeline marking days 5 to 14 after heparin">
        <line x1="24" y1="60" x2="400" y2="60" stroke="#1c1612" />
        <rect x="140" y="40" width="160" height="40" fill="#8e2a33" opacity="0.85" />
        <text x="24" y="90" fontSize="12">Day 0</text>
        <text x="168" y="28" fontSize="12" fill="#8e2a33">Days 5–14</text>
        <text x="330" y="90" fontSize="12">Later</text>
      </svg>
    </Frame>
  )
}

function Transfusion() {
  return (
    <Frame title="Three products, three jobs" caption="Red cells carry oxygen. Platelets repair primary hemostasis. Plasma carries factors. Each has a reason to give it and a reason not to.">
      <svg viewBox="0 0 440 120" role="img" aria-label="Red cells, platelets, and plasma">
        {[
          ['Red cells', 'Oxygen', '#8e2a33'],
          ['Platelets', 'Primary plug', '#4d3b6b'],
          ['Plasma', 'Clotting factors', '#2c4a4a'],
        ].map(([name, job, color], i) => (
          <g key={name} transform={`translate(${20 + i * 140}, 16)`}>
            <rect width="124" height="88" rx="12" fill={color} />
            <text x="62" y="40" textAnchor="middle" fontSize="14" fill="#f7f1e6">{name}</text>
            <text x="62" y="64" textAnchor="middle" fontSize="12" fill="#f7f1e6">{job}</text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

function StemCell() {
  return (
    <Frame title="One cell, many daughters" caption="A hematopoietic stem cell can renew itself or feed the lineages. Failure can be of the cell, of its niche, or of a later committed stage.">
      <svg viewBox="0 0 400 140" role="img" aria-label="Stem cell branching into red cells, white cells, and platelets">
        <circle cx="200" cy="28" r="16" fill="#c4a15a" stroke="#1c1612" />
        <path d="M200 44 L80 90 M200 44 L200 90 M200 44 L320 90" stroke="#1c1612" fill="none" />
        {['Red cells', 'White cells', 'Platelets'].map((label, i) => (
          <text key={label} x={80 + i * 120} y="118" textAnchor="middle" fontSize="13" fill="#1c1612">{label}</text>
        ))}
      </svg>
    </Frame>
  )
}

function MdsLineage() {
  return (
    <Frame title="Marrow failure is not one disease" caption="Aplastic anemia is empty marrow. Myelodysplasia is cellular marrow that makes bad cells. The count may look similar. The marrow does not.">
      <svg viewBox="0 0 420 120" role="img" aria-label="Empty marrow compared with a cellular dysplastic marrow">
        <rect x="20" y="20" width="180" height="80" rx="8" fill="#f7f1e6" stroke="#1c1612" />
        <rect x="220" y="20" width="180" height="80" rx="8" fill="#f7f1e6" stroke="#1c1612" />
        <text x="110" y="64" textAnchor="middle" fontSize="14">Empty · aplasia</text>
        <circle cx="270" cy="55" r="6" fill="#4d3b6b" />
        <circle cx="300" cy="70" r="8" fill="#8e2a33" />
        <circle cx="340" cy="48" r="5" fill="#4d3b6b" />
        <text x="310" y="92" textAnchor="middle" fontSize="13">Cellular · dysplasia</text>
      </svg>
    </Frame>
  )
}

export const DIAGRAMS = {
  'age-power': AgePower,
  'cancer-steps': CancerSteps,
  'cell-cycle': CellCycle,
  tnm: Tnm,
  'neutropenia-clock': NeutropeniaClock,
  tls: Tls,
  cord: Cord,
  hypercalcemia: Hypercalcemia,
  svc: Svc,
  'anemia-branch': AnemiaBranch,
  hemoglobin: Hemoglobin,
  megaloblast: Megaloblast,
  hemolysis: Hemolysis,
  philadelphia: Philadelphia,
  coagulation: Coagulation,
  'hit-timing': HitTiming,
  transfusion: Transfusion,
  'stem-cell': StemCell,
  'mds-lineage': MdsLineage,
}

export const FIGURE_ORDER = Object.keys(DIAGRAMS)

export function Diagram({ id }) {
  const Draw = DIAGRAMS[id]
  if (!Draw) return null
  return <Draw />
}
