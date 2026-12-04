import { useState } from 'react'
import { CATALOG } from './catalog.js'

function ChapterLink({ id, children }) {
  const chapter = CATALOG.find((item) => item.id === id)
  return (
    <a href={`#/chapter/${id}`}>
      {children || (chapter ? `Chapter ${chapter.number}` : id)}
    </a>
  )
}

function Choice({ options, value, onChange, label }) {
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div className="choice-row">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={value === option.id ? 'chip on' : 'chip'}
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

const IRON_PATTERNS = [
  {
    id: 'ida',
    label: 'Empty stores',
    detail: 'Ferritin ≤15–30 μg/L, transferrin saturation under 10%, MCV under 80.',
    name: 'Iron deficiency',
    read: 'Stores are gone. Erythrocytes become hypochromic and microcytic once saturation falls below about 15–20%. Look for blood loss, low intake, growth, pregnancy, or malabsorption. Intravenous iron is for intolerance, malabsorption, or rapid correction when hemoglobin is 8 g/dL or lower.',
  },
  {
    id: 'ai',
    label: 'Locked stores',
    detail: 'Ferritin above 100 μg/L, saturation under 20%, MCV low or normal.',
    name: 'Anemia of inflammation',
    read: 'Hepcidin is up, driven by IL-6. Iron sits in stores, so ferritin is normal or high while serum iron and saturation are low. Soluble transferrin receptor stays low to normal, unlike iron deficiency.',
  },
  {
    id: 'mixed',
    label: 'Both at once',
    detail: 'Ferritin under about 70–100 μg/L, saturation under 20%.',
    name: 'Mixed iron deficiency and inflammation',
    read: 'Common in inflammatory bowel disease, chronic kidney disease, and older age. The ferritin is not as low as pure iron deficiency and not as high as pure inflammation. Soluble transferrin receptor over log ferritin is above 2, as in iron deficiency.',
  },
  {
    id: 'thal',
    label: 'Trait pattern',
    detail: 'Ferritin normal or high, saturation normal or high, MCV low.',
    name: 'Thalassemia trait',
    read: 'The red cells are small but the iron studies are not those of deficiency. Giving iron will not fix the MCV. Open the hemoglobin chapter before you commit the patient to months of iron.',
  },
]

export function AnemiaBench() {
  const [id, setId] = useState('ida')
  const pattern = IRON_PATTERNS.find((item) => item.id === id)
  return (
    <article className="bench">
      <p className="kicker">Chapter 102</p>
      <h1>Anemia bench</h1>
      <p className="lede">
        Pick the pattern the iron studies make. The four columns are the ones in the chapter’s differential table.
      </p>
      <Choice
        label="Which pattern is on the page?"
        value={id}
        onChange={setId}
        options={IRON_PATTERNS.map((item) => ({ id: item.id, label: item.label }))}
      />
      <div className="verdict">
        <p className="kicker">{pattern.name}</p>
        <p>{pattern.detail}</p>
        <p>{pattern.read}</p>
        <p>
          Then ask whether the marrow is answering. A low reticulocyte count with anemia means production has failed. A high one means loss or hemolysis. Those roads are <ChapterLink id="105">chapter 105</ChapterLink> and <ChapterLink id="106">chapter 106</ChapterLink>.
        </p>
      </div>
    </article>
  )
}

const EMERGENCIES = [
  {
    id: 'nf',
    label: 'Fever while neutropenic',
    story: 'One oral temperature of 38.3°C or higher, or 38.0°C sustained for an hour, with neutrophils under 500/µL or about to fall there within 48 hours.',
    moves: [
      'Examine quickly. Localizing signs are often missing, and infection can move fast.',
      'The well-studied single-drug backbones are ceftazidime, cefepime, imipenem, meropenem, and piperacillin-tazobactam. The choice follows local resistance.',
      'Prolonged neutropenia, ANC under 500 for two weeks or more, raises the risk of invasive mold. Posaconazole prophylaxis has a survival benefit in AML induction.',
    ],
    chapters: ['079', '080'],
  },
  {
    id: 'cord',
    label: 'Back pain, worse when flat',
    story: 'Cord compression complicates 5–10% of cancers. Lung cancer is the most common cause. Pain usually precedes weakness by days or months, and unlike disk pain it worsens when the patient lies down.',
    moves: [
      'If the examination suggests cord compression, start dexamethasone immediately. Do not wait for the scan.',
      'MRI is the imaging study. Thoracic spine accounts for about 70% of cases, lumbosacral 20%, cervical 10%.',
      'Lung, breast, prostate, and myeloma are the usual primaries. Lymphoma and myeloma can also reach the cord through a foramen.',
    ],
    chapters: ['080'],
  },
  {
    id: 'svc',
    label: 'Swollen face and arms',
    story: 'SVC syndrome is blocked venous return from the head, neck, and arms. Lung cancer, lymphoma, and metastases are the usual masses.',
    moves: [
      'The life-threatening piece of a superior mediastinal mass is tracheal obstruction, not the edema.',
      'A central venous catheter can also cause it, with thrombosis.',
      'Stenting is used. Anticoagulation after a stent is controversial in the chapter.',
    ],
    chapters: ['080'],
  },
  {
    id: 'tls',
    label: 'Cells are lysing',
    story: 'Hyperkalemia, hyperphosphatemia, hyperuricemia, and hypocalcemia. Uric acid precipitates in an acid tubule. Acute renal failure is common.',
    moves: [
      'Prevention is allopurinol plus aggressive hydration. Urinary alkalinization is no longer recommended. A high pH drops the solubility of xanthine, hypoxanthine, and calcium phosphate.',
      'Use febuxostat if allopurinol cannot be given, including in renal failure.',
      'The chapter’s figure treats uric acid above 8 mg/dL with creatinine above 1.6 mg/dL as the point to correct renal failure and consider rasburicase. Potassium above 6 or uric acid above 10 is already a dangerous lab.',
    ],
    chapters: ['080'],
  },
  {
    id: 'calcium',
    label: 'High calcium, or low sodium',
    story: 'Hypercalcemia is the most common paraneoplastic syndrome. SIADH is the most common cause of hyponatremia in a patient with cancer. Chapter 80 names both and sends the full account to chapter 98.',
    moves: [
      'Do not invent a fluid rate from chapter 80. It does not contain one.',
      'Read the mechanism and the treatment in the paraneoplastic chapter, then the matching electrolyte chapter if you need the physiology.',
      'Lactic acidosis without hypoxemia, tumor hypoglycemia from big IGF-II, and adrenal failure from metastases or from megestrol are also in chapter 80, and those sections do carry their own treatment notes.',
    ],
    chapters: ['080', '098'],
  },
]

export function EmergencyDesk() {
  const [id, setId] = useState('nf')
  const item = EMERGENCIES.find((entry) => entry.id === id)
  return (
    <article className="bench">
      <p className="kicker">Chapters 79 and 80</p>
      <h1>Emergency desk</h1>
      <p className="lede">Choose the picture in front of you. The moves are the ones these two chapters actually argue for.</p>
      <Choice
        label="What is happening?"
        value={id}
        onChange={setId}
        options={EMERGENCIES.map((entry) => ({ id: entry.id, label: entry.label }))}
      />
      <div className="verdict">
        <p>{item.story}</p>
        <ol>
          {item.moves.map((move) => <li key={move}>{move}</li>)}
        </ol>
        <p className="see">
          {item.chapters.map((chapterId) => (
            <ChapterLink key={chapterId} id={chapterId} />
          ))}
        </p>
      </div>
    </article>
  )
}

const CLOTTING = [
  {
    id: 'pt',
    label: 'Only the PT is long',
    body: 'An isolated long PT points to factor VII, or to an early hit on the vitamin K–dependent factors. VII has the shortest half-life, so warfarin and vitamin K deficiency show here first.',
  },
  {
    id: 'aptt',
    label: 'Only the aPTT is long',
    body: 'A long aPTT points at the intrinsic side: VIII, IX, XI, or contact factors. XII deficiency prolongs the aPTT and does not cause bleeding. Hemophilia is an isolated long aPTT with low VIII or IX. A mixing study that corrects says a factor is missing. One that does not correct says an inhibitor is present.',
  },
  {
    id: 'both',
    label: 'PT and aPTT both long',
    body: 'Shared factors are in play: V, X, II, or fibrinogen. Think vitamin K deficiency, liver failure, or consumption. DIC lives here.',
  },
  {
    id: 'none',
    label: 'PT and aPTT are normal',
    body: 'Bleeding with normal clotting times is platelets, vessels, or a factor the screening tests miss. ITP is isolated thrombocytopenia with mucocutaneous bleeding. TTP and HUS are microangiopathic hemolysis with thrombocytopenia and a normal PT and aPTT. DIC, by contrast, consumes fibrinogen and prolongs the PT and often the aPTT.',
  },
]

function dicPoints(platelets, dimer, pt, fibrinogen) {
  const p = platelets === 'gt100' ? 0 : platelets === 'mid' ? 1 : 2
  const d = dimer === 'normal' ? 0 : dimer === 'mod' ? 2 : 3
  const t = pt === 'lt3' ? 0 : pt === 'mid' ? 1 : 2
  const f = fibrinogen === 'high' ? 0 : 1
  return p + d + t + f
}

export function CoagBench() {
  const [pattern, setPattern] = useState('both')
  const [platelets, setPlatelets] = useState('low')
  const [dimer, setDimer] = useState('severe')
  const [pt, setPt] = useState('gt6')
  const [fibrinogen, setFibrinogen] = useState('low')
  const score = dicPoints(platelets, dimer, pt, fibrinogen)
  const band = score < 5 ? 'The chapter calls a score under 5 low-grade, and says repeat it in 1–2 days.' : score > 5 ? 'The chapter calls a score over 5 overt DIC, and says repeat the labs daily.' : 'The printed note labels under 5 and over 5. A total of exactly 5 is not given its own sentence.'
  const selected = CLOTTING.find((item) => item.id === pattern)

  return (
    <article className="bench">
      <p className="kicker">Chapters 120 and 121</p>
      <h1>Clotting bench</h1>
      <p className="lede">Start with which clock is long. Then, if consumption is possible, add the ISTH points the chapter prints.</p>
      <Choice
        label="Screening tests"
        value={pattern}
        onChange={setPattern}
        options={CLOTTING.map((item) => ({ id: item.id, label: item.label }))}
      />
      <div className="verdict">
        <p>{selected.body}</p>
      </div>
      <h2>ISTH score for overt DIC</h2>
      <p>Do not use this score in pregnancy. D-dimer assays are not standardized, so “moderate” and “severe” follow your own lab’s normal range.</p>
      <Choice label="Platelets" value={platelets} onChange={setPlatelets} options={[
        { id: 'gt100', label: 'Over 100 × 10⁹/L · 0' },
        { id: 'mid', label: '50 to 100 · 1' },
        { id: 'low', label: 'Under 50 · 2' },
      ]} />
      <Choice label="D-dimer" value={dimer} onChange={setDimer} options={[
        { id: 'normal', label: 'Normal · 0' },
        { id: 'mod', label: 'Moderate rise · 2' },
        { id: 'severe', label: 'Severe rise · 3' },
      ]} />
      <Choice label="PT, seconds over control" value={pt} onChange={setPt} options={[
        { id: 'lt3', label: 'Under 3 s · 0' },
        { id: 'mid', label: '3 to under 6 s · 1' },
        { id: 'gt6', label: 'Over 6 s · 2' },
      ]} />
      <Choice label="Fibrinogen" value={fibrinogen} onChange={setFibrinogen} options={[
        { id: 'high', label: 'Over 1 g/L · 0' },
        { id: 'low', label: 'Under 1 g/L · 1' },
      ]} />
      <div className="verdict">
        <p className="score">Score {score}</p>
        <p>{band}</p>
        <p>
          Common drivers in the chapter: sepsis, trauma, abruption, amniotic-fluid embolism, mucin-producing adenocarcinoma, and acute promyelocytic leukemia. Treatment starts with the driver. Read the replacement section in <ChapterLink id="121" /> before you order products.
        </p>
      </div>
    </article>
  )
}

const PRODUCTS = [
  {
    id: 'rbc',
    label: 'Red cells',
    body: 'For a hemodynamically stable patient the chapter’s threshold is under 7 g/dL. Orthopedic surgery, cardiac surgery, and preexisting cardiovascular disease use under 8 g/dL. Acute coronary disease uses under 9–10 g/dL. These cuts do not apply to neonates or to people with severe thrombocytopenia and a chronic transfusion-dependent anemia. Give one unit, then look again: expect about +1 g/dL hemoglobin and +3% hematocrit. Nutritional anemia from iron, B12, or folate is listed as not an indication.',
  },
  {
    id: 'plt',
    label: 'Platelets',
    body: 'Prophylaxis in a stable patient: 5,000/µL or below if there is no fever or infection, and 10,000–20,000/µL if there is fever or infection. Surgery, DIC, endoscopy, and invasive procedures: 50,000/µL. Neurosurgery, eye surgery, or ECMO: 80,000/µL. The chapter says platelet transfusion is not recommended for immune thrombocytopenia, thrombotic microangiopathy, or heparin-induced thrombocytopenia.',
  },
  {
    id: 'special',
    label: 'When the product is modified',
    body: 'Irradiation, about 25–35 Gy, is to prevent transfusion-associated graft-versus-host disease in an immunosuppressed recipient. After irradiation the storage window shortens, often to 24 hours for the product discussed in the processing table. Anti-HLA or anti-HNA antibody in a donor can cause TRALI. TACO was the leading reported cause of transfusion-related death in the chapter’s surveillance note, ahead of TRALI and hemolysis.',
  },
]

export function TransfusionBoard() {
  const [id, setId] = useState('rbc')
  const item = PRODUCTS.find((entry) => entry.id === id)
  return (
    <article className="bench">
      <p className="kicker">Chapter 118</p>
      <h1>Transfusion board</h1>
      <p className="lede">Thresholds from the chapter’s component table. They are not a standing order for every ward.</p>
      <Choice
        label="Which product?"
        value={id}
        onChange={setId}
        options={PRODUCTS.map((entry) => ({ id: entry.id, label: entry.label }))}
      />
      <div className="verdict">
        <p>{item.body}</p>
        <p className="see"><ChapterLink id="118" /> <ChapterLink id="120" /> <ChapterLink id="123" /></p>
      </div>
    </article>
  )
}

const ROUNDS = [
  {
    id: 'fever',
    title: 'Day 9 of induction',
    stem: 'A 54-year-old woman with newly diagnosed AML is day 9 after induction. Neutrophils are 180/µL. One oral temperature is 38.5°C. She has no focal symptom. Blood pressure is normal.',
    choices: [
      { text: 'Wait for the culture to grow before any antibiotic.', correct: false, why: 'The chapter treats first neutropenic fever as a setting where infection may have no localizing sign and can progress quickly. The backbone starts after a swift examination, not after the culture returns.' },
      { text: 'Start one of the studied antipseudomonal monotherapies now.', correct: true, why: 'Ceftazidime, cefepime, imipenem, meropenem, and piperacillin-tazobactam are the backbones named for initial neutropenic fever. Which one you pick follows local resistance.' },
      { text: 'Oral amoxicillin, because she looks well.', correct: false, why: 'Looking well does not change the definition. Neutrophils under 500 with a single temperature of 38.3°C or higher is neutropenic fever.' },
    ],
  },
  {
    id: 'back',
    title: 'Worse when she lies down',
    stem: 'A woman with known breast cancer has had mid-thoracic pain for three weeks. It is worse when she is flat, and today there is a band of tightness around the chest. Leg strength is still nearly normal.',
    choices: [
      { text: 'A nonsteroidal drug and a clinic visit next week.', correct: false, why: 'Pain that worsens when supine, in a patient with cancer, is the chapter’s clinical flag for cord compression. Waiting for weakness means waiting too long. Pain precedes neurologic loss.' },
      { text: 'Dexamethasone now, and an MRI of the spine.', correct: true, why: 'If the examination suggests cord compression, dexamethasone starts immediately and MRI follows. Thoracic level is the most common site, and breast cancer is one of the frequent primaries.' },
      { text: 'Plain films alone, and stop if the pedicles look normal.', correct: false, why: 'Pedicle erosion, the winking-owl sign, is an early plain-film clue, but a normal film does not clear the cord. The study the chapter wants is MRI.' },
    ],
  },
  {
    id: 'lysis',
    title: 'The night the lymphocytes break',
    stem: 'A man with a new bulky lymphoma has just received his first treatment. Potassium is 6.4 mmol/L, phosphate is high, calcium is low, uric acid is 11 mg/dL, and creatinine has risen.',
    choices: [
      { text: 'Sodium bicarbonate infusion to alkalinize the urine.', correct: false, why: 'The chapter says urinary alkalinization is no longer recommended. It dissolves uric acid but precipitates xanthine, hypoxanthine, and calcium phosphate.' },
      { text: 'Treat this as established tumor lysis: hydrate, and do not alkalinize. The uric acid and potassium are already in the figure’s danger range.', correct: true, why: 'The four labs are the syndrome. Prevention for a patient not yet lysing is allopurinol and hydration. This patient is past that: uric acid is over 10 and potassium is over 6. Rasburicase is the recombinant uricase the figure reaches for when uric acid and creatinine are high. Febuxostat replaces allopurinol when allopurinol cannot be used.' },
      { text: 'No extra fluid, because the creatinine is up.', correct: false, why: 'Uric acid precipitates in a concentrated, acid tubule. Aggressive hydration is part of both prevention and treatment. Holding fluid is the opposite of the chapter’s move.' },
    ],
  },
  {
    id: 'ttp',
    title: 'Fragments and a normal PT',
    stem: 'A 36-year-old woman has platelets of 14,000/µL, hemoglobin 8.1 g/dL, creatinine 2.4 mg/dL, and a brief episode of confusion. The smear shows schistocytes. PT and aPTT are normal. Fibrinogen is normal.',
    choices: [
      { text: 'This is DIC. Replace fibrinogen overnight and reassess.', correct: false, why: 'DIC consumes clotting factors. PT and often aPTT prolong, and fibrinogen falls. Here the clocks and the fibrinogen are normal, which is the chapter’s contrast between DIC and TTP.' },
      { text: 'Start therapeutic plasma exchange without waiting for the ADAMTS13 result.', correct: true, why: 'TTP is microangiopathic hemolysis plus thrombocytopenia from uncleaved ultra-large von Willebrand multimers. ADAMTS13 activity under 10% confirms it, but plasma exchange is the treatment and should not wait. Mortality fell from 85–100% to 10–30% with exchange. Platelet transfusion is not recommended for thrombotic microangiopathy.' },
      { text: 'Prednisone alone, as for ITP.', correct: false, why: 'ITP does not fragment red cells. Glucocorticoids are only an adjunct in TTP. Plasma exchange is the mainstay. Rituximab and caplacizumab are added when ADAMTS13 confirms the diagnosis, not instead of exchange.' },
    ],
  },
  {
    id: 'hit',
    title: 'Day 8 of heparin',
    stem: 'After hip surgery, unfractionated heparin was started eight days ago. Platelets have fallen from 240,000 to 95,000/µL. The left leg is newly swollen.',
    choices: [
      { text: 'Platelet transfusion, then continue heparin.', correct: false, why: 'The chapter’s HIT table says do not give platelets. The antibody activates platelets. Transfusion is listed as not recommended, and heparin has to stop.' },
      { text: 'Stop every heparin and start a non-heparin anticoagulant. Do not start warfarin yet.', correct: true, why: 'A fall to under 100,000, or a 50% fall, 5–14 days after heparin, is the chapter’s trigger. Thrombosis is often venous. Stop heparin. Use argatroban, bivalirudin, fondaparinux, or rivaroxaban. Warfarin waits until the platelet count is back, because early warfarin can necrose skin when protein C falls.' },
      { text: 'Switch unfractionated heparin to low-molecular-weight heparin.', correct: false, why: 'HIT antibodies see PF4 bound to heparin. Low-molecular-weight heparin is less likely to cause HIT, but it is not the treatment once HIT is suspected. The alternative is a non-heparin drug.' },
    ],
  },
  {
    id: 'blood',
    title: 'One unit, then look',
    stem: 'A hemodynamically stable man, two days after an uncomplicated hernia repair, has hemoglobin 6.6 g/dL. He has no heart disease and no coronary symptoms. Bleeding has stopped.',
    choices: [
      { text: 'Transfuse up to a hemoglobin of 10 g/dL.', correct: false, why: 'The chapter’s threshold for a stable patient is under 7 g/dL. The higher cuts are for cardiac and orthopedic surgery, known cardiovascular disease, and acute coronary disease.' },
      { text: 'Transfuse one unit and recheck. Expect about 1 g/dL.', correct: true, why: 'Red cells are given one unit at a time in the component table, then judged by symptoms and the new hemoglobin. A unit is listed as raising hemoglobin about 1 g/dL and hematocrit about 3%.' },
      { text: 'No transfusion is ever reasonable under 7 g/dL.', correct: false, why: 'Under 7 g/dL in a stable patient is exactly the threshold the table gives. The “not recommended” line is for using transfusion as the treatment of iron, B12, or folate deficiency.' },
    ],
  },
  {
    id: 'iron',
    title: 'Small cells, which kind',
    stem: 'A 31-year-old woman has hemoglobin 9.4 g/dL and MCV 71 fL. Ferritin is 12 μg/L. Transferrin saturation is 8%.',
    choices: [
      { text: 'Thalassemia trait. Do not give iron.', correct: false, why: 'Trait has a low MCV with normal or high ferritin and a normal or high saturation. Hers are the empty-store numbers.' },
      { text: 'Iron deficiency. Find the lost blood, and replace iron.', correct: true, why: 'Ferritin at or under 15–30 μg/L and saturation under 10% with a low MCV is the chapter’s iron-deficiency column. Oral iron is the usual replacement. Intravenous iron is for intolerance, malabsorption, or hemoglobin at or under 8 g/dL when speed matters.' },
      { text: 'Anemia of inflammation, because she is a young woman.', correct: false, why: 'Inflammation raises ferritin, often above 100 μg/L, and keeps saturation under 20%. A ferritin of 12 is not that pattern. Young women are the group in whom iron deficiency is common: the chapter cites 37–40%.' },
    ],
  },
  {
    id: 'dic',
    label: 'score',
    title: 'Oozing, and a score',
    stem: 'A man with septic shock is oozing from a line. Platelets 40 × 10⁹/L, D-dimer severely elevated for your lab, PT 9 seconds over control, fibrinogen 0.7 g/L.',
    choices: [
      { text: 'Score under 5. This is not DIC. Ignore it.', correct: false, why: 'Platelets under 50 are 2 points, a severe D-dimer rise is 3, PT prolonged more than 6 seconds is 2, fibrinogen under 1 g/L is 1. That is 8. The chapter calls over 5 overt DIC.' },
      { text: 'Score over 5. Treat the sepsis, and read the replacement section before you order products.', correct: true, why: 'The ISTH score in the chapter is a way to name overt DIC and to decide how often to repeat labs. It is not itself a product order. The driver here is sepsis, which the chapter lists among the common causes, along with trauma, obstetric catastrophe, mucinous adenocarcinoma, and acute promyelocytic leukemia.' },
      { text: 'This score is safe to use in pregnancy as written.', correct: false, why: 'The chapter says the score is not to be used in pregnant patients.' },
    ],
  },
]

export function Rounds() {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const round = ROUNDS[index]
  const choice = picked == null ? null : round.choices[picked]

  function go(next) {
    setIndex(next)
    setPicked(null)
  }

  return (
    <article className="bench">
      <p className="kicker">Night rounds · {index + 1} of {ROUNDS.length}</p>
      <h1>{round.title}</h1>
      <p className="lede">{round.stem}</p>
      <div className="choice-row stack">
        {round.choices.map((item, i) => (
          <button
            key={item.text}
            type="button"
            className={picked === i ? (item.correct ? 'chip on' : 'chip bad') : 'chip'}
            onClick={() => setPicked(i)}
          >
            {item.text}
          </button>
        ))}
      </div>
      {choice && (
        <div className="verdict">
          <p className="kicker">{choice.correct ? 'That is the move' : 'Not that one'}</p>
          <p>{choice.why}</p>
        </div>
      )}
      <div className="pager">
        <button type="button" className="text-btn" onClick={() => go((index + ROUNDS.length - 1) % ROUNDS.length)} disabled={index === 0}>
          Previous case
        </button>
        <button type="button" className="text-btn" onClick={() => go((index + 1) % ROUNDS.length)} disabled={index === ROUNDS.length - 1}>
          Next case
        </button>
      </div>
    </article>
  )
}

const PAIRS = [
  {
    id: 'iron',
    label: 'Small red cells',
    left: 'Iron deficiency',
    right: 'Anemia of inflammation',
    rows: [
      ['Ferritin', '≤15–30 μg/L', 'Normal to high, often >100'],
      ['Saturation', 'Under 10%', 'Under 20%'],
      ['Soluble transferrin receptor', 'High', 'Low to normal'],
      ['Hepcidin', 'Very low', 'Normal to high'],
      ['What to do', 'Replace iron and find the loss', 'Treat the inflammation. Iron is sequestered, not absent.'],
    ],
  },
  {
    id: 'micro',
    label: 'Low platelets',
    left: 'TTP',
    right: 'ITP',
    rows: [
      ['Red cells', 'Fragmented, hemolysis labs positive', 'Intact'],
      ['PT and aPTT', 'Normal', 'Normal'],
      ['Mechanism', 'ADAMTS13 under 10%, ultra-large VWF', 'Antibody-coated platelets cleared early'],
      ['First treatment', 'Plasma exchange, do not wait', 'Drugs that slow clearance, cut antibody, or raise production'],
      ['Platelet transfusion', 'Not recommended', 'Not the treatment. The chapter lists ITP among the settings where platelets are not recommended.'],
    ],
  },
  {
    id: 'consume',
    label: 'TTP or DIC',
    left: 'TTP',
    right: 'DIC',
    rows: [
      ['Clotting times', 'Normal', 'PT prolonged, aPTT often prolonged'],
      ['Fibrinogen', 'Not consumed', 'Falls. Under 1 g/L scores a point'],
      ['Driver', 'ADAMTS13 failure', 'Sepsis, trauma, obstetric catastrophe, mucinous cancer, APL'],
      ['Treatment core', 'Plasma exchange', 'Treat the driver. Replace only as the bleeding section directs'],
    ],
  },
  {
    id: 'heparin',
    label: 'A falling platelet count on heparin',
    left: 'HIT',
    right: 'Not HIT',
    rows: [
      ['Timing', '5–14 days, or sooner if heparin in the last 3 months', 'Outside that window, look harder for another cause'],
      ['Depth', 'Under 100,000/µL, or a fall of 50% or more', 'A small drift does not meet the table'],
      ['Clot', 'Venous more often than arterial', 'No new thrombosis'],
      ['Action', 'Stop all heparin. Argatroban, bivalirudin, fondaparinux, or rivaroxaban. No platelets. Warfarin only after recovery.', 'You still need a reason for the count. Do not diagnose HIT on a hunch and also do not ignore a 50% fall.'],
    ],
  },
]

export function Compare() {
  const [id, setId] = useState(PAIRS[0].id)
  const pair = PAIRS.find((item) => item.id === id)
  return (
    <article className="bench">
      <p className="kicker">Side by side</p>
      <h1>Two pictures that get mixed up</h1>
      <Choice
        label="Which pair?"
        value={id}
        onChange={setId}
        options={PAIRS.map((item) => ({ id: item.id, label: item.label }))}
      />
      <div className="table-wrap">
        <table>
          <caption>{pair.left} against {pair.right}</caption>
          <thead>
            <tr>
              <th scope="col">Point</th>
              <th scope="col">{pair.left}</th>
              <th scope="col">{pair.right}</th>
            </tr>
          </thead>
          <tbody>
            {pair.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  )
}

export const BENCH_VIEWS = {
  anemia: AnemiaBench,
  emergencies: EmergencyDesk,
  coagulation: CoagBench,
  transfusion: TransfusionBoard,
  rounds: Rounds,
  compare: Compare,
}
