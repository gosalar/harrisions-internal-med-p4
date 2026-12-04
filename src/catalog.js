/** Static map of Harrison's 22e Part 4. Bodies of the notes load separately. */
export const SECTIONS = [
  {
    id: 'neoplastic',
    label: 'Neoplastic disorders',
    range: '73–100',
    line: 'How a cancer declares itself, how it is staged, and how treatment is chosen.',
  },
  {
    id: 'hematopoietic',
    label: 'Hematopoietic disorders',
    range: '101–119',
    line: 'Marrow production, the anemias, leukemias, lymphomas, transfusion, and transplant.',
  },
  {
    id: 'hemostasis',
    label: 'Hemostasis',
    range: '120–123',
    line: 'Platelets, clotting factors, thrombosis, and the drugs that change them.',
  },
]

const RAW = [
  [73, 'Approach to the Patient with Cancer', 'neoplastic'],
  [74, 'Symptom Control in Patients with Cancer', 'neoplastic'],
  [75, 'Prevention and Early Detection of Cancer', 'neoplastic'],
  [76, 'Cancer Genetics', 'neoplastic'],
  [77, 'Cancer Cell Biology', 'neoplastic'],
  [78, 'Principles of Cancer Treatment', 'neoplastic'],
  [79, 'Infections in Patients with Cancer', 'neoplastic'],
  [80, 'Oncologic Emergencies', 'neoplastic'],
  [81, 'Cancer of the Skin', 'neoplastic'],
  [82, 'Head and Neck Cancer', 'neoplastic'],
  [83, 'Neoplasms of the Lung', 'neoplastic'],
  [84, 'Breast Cancer', 'neoplastic'],
  [85, 'Upper Gastrointestinal Tract Cancers', 'neoplastic'],
  [86, 'Colorectal Cancer', 'neoplastic'],
  [87, 'Tumors of the Liver and Biliary Tree', 'neoplastic'],
  [88, 'Pancreatic Cancer', 'neoplastic'],
  [89, 'Gastrointestinal Neuroendocrine Tumors', 'neoplastic'],
  [90, 'Renal Cell Carcinoma', 'neoplastic'],
  [91, 'Cancer of the Bladder and Urinary Tract', 'neoplastic'],
  [92, 'Benign and Malignant Diseases of the Prostate', 'neoplastic'],
  [93, 'Testicular Cancer', 'neoplastic'],
  [94, 'Gynecologic Malignancies', 'neoplastic'],
  [95, 'Primary and Metastatic Tumors of the Nervous System', 'neoplastic'],
  [96, 'Soft Tissue and Bone Sarcomas and Bone Metastases', 'neoplastic'],
  [97, 'Carcinoma of Unknown Primary', 'neoplastic'],
  [98, 'Paraneoplastic Syndromes: Endocrinologic and Hematologic', 'neoplastic'],
  [99, 'Paraneoplastic Neurologic Syndromes and Autoimmune Encephalitis', 'neoplastic'],
  [100, 'Cancer Survivorship and the Long-Term Impact of Cancer and Its Treatment', 'neoplastic'],
  [101, 'Hematopoietic Stem Cells', 'hematopoietic'],
  [102, 'Iron Deficiency and Other Acquired Anemias', 'hematopoietic'],
  [103, 'Disorders of Hemoglobin', 'hematopoietic'],
  [104, 'Megaloblastic Anemias', 'hematopoietic'],
  [105, 'Hemolytic Anemias', 'hematopoietic'],
  [106, 'Anemia Due to Acute Blood Loss', 'hematopoietic'],
  [107, 'Bone Marrow Failure Syndromes', 'hematopoietic'],
  [108, 'Polycythemia Vera and Other Myeloproliferative Neoplasms', 'hematopoietic'],
  [109, 'Acute Myeloid Leukemia', 'hematopoietic'],
  [110, 'Chronic Myeloid Leukemia', 'hematopoietic'],
  [111, 'Acute Lymphoid Leukemia', 'hematopoietic'],
  [112, 'Chronic Lymphocytic Leukemia', 'hematopoietic'],
  [113, "Non-Hodgkin's Lymphoma", 'hematopoietic'],
  [114, "Hodgkin's Lymphoma", 'hematopoietic'],
  [115, 'Less Common Lymphoid and Myeloid Malignancies', 'hematopoietic'],
  [116, 'Plasma Cell Disorders', 'hematopoietic'],
  [117, 'Amyloidosis', 'hematopoietic'],
  [118, 'Transfusion Therapy and Biology', 'hematopoietic'],
  [119, 'Hematopoietic Cell Transplantation', 'hematopoietic'],
  [120, 'Disorders of Platelets and Vessel Wall', 'hemostasis'],
  [121, 'Coagulation Disorders', 'hemostasis'],
  [122, 'Arterial and Venous Thrombosis', 'hemostasis'],
  [123, 'Antiplatelet, Anticoagulant, and Fibrinolytic Drugs', 'hemostasis'],
]

export const CATALOG = RAW.map(([number, title, section]) => ({
  id: String(number).padStart(3, '0'),
  number,
  title,
  section,
}))

export const BENCHES = [
  { id: 'anemia', label: 'Anemia bench', line: 'Sort iron deficiency, inflammation, and thalassemia trait the way chapter 102 does.' },
  { id: 'emergencies', label: 'Emergency desk', line: 'First moves in neutropenic fever, cord compression, SVC syndrome, and tumor lysis.' },
  { id: 'coagulation', label: 'Clotting bench', line: 'Read PT, aPTT, and the ISTH DIC score, and separate TTP from DIC and ITP.' },
  { id: 'transfusion', label: 'Transfusion board', line: 'Thresholds for red cells and platelets, and the times not to transfuse.' },
  { id: 'rounds', label: 'Night rounds', line: 'Eight bedside decisions. Pick a move, then read why.' },
  { id: 'compare', label: 'Side by side', line: 'Hold two look-alike pictures apart before you open the chapters.' },
]

export function sectionOf(id) {
  return SECTIONS.find((s) => s.id === id)
}
