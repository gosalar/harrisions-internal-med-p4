# Chapter note schema

Write a JSON array. One object per chapter. Original prose only.

```json
{
  "id": "083",
  "number": 83,
  "title": "Neoplasms of the Lung",
  "section": "neoplastic",
  "author": "As printed under the chapter title, or empty",
  "minutes": 24,
  "lede": "One or two original sentences, under 40 words.",
  "bedside": "70 to 130 words. A fictional bedside scene that frames the chapter. Do not copy a vignette from the extract.",
  "anchors": ["Six to ten short facts. Numbers only if they appear in the extract."],
  "ideas": [{"term": "Term", "gloss": "One or two original sentences."}],
  "path": [
    {
      "id": "staging",
      "kicker": "Staging",
      "title": "What changes treatment",
      "body": "120 to 220 words of original prose.",
      "points": ["Three to six short teaching points."]
    }
  ],
  "tables": [
    {
      "title": "Original table title",
      "caption": "How to use the table. One sentence.",
      "columns": ["Column", "Column"],
      "rows": [["cell", "cell"]]
    }
  ],
  "pitfalls": ["Four to seven mistakes a resident makes with this chapter."],
  "questions": [
    {
      "q": "Application question.",
      "choices": ["A", "B", "C", "D"],
      "answer": 0,
      "why": "40 to 80 words. Teach the reason."
    }
  ],
  "diagrams": ["tnm"],
  "seeAlso": ["080", "084"]
}
```

`section` is `neoplastic` for chapters 73–100, `hematopoietic` for 101–119, and `hemostasis` for 120–123.

`diagrams` may only use: age-power, cancer-steps, cell-cycle, tnm, neutropenia-clock, tls, cord, hypercalcemia, svc, anemia-branch, hemoglobin, megaloblast, hemolysis, philadelphia, coagulation, hit-timing, transfusion, stem-cell, mds-lineage. Use an empty array if none fit.

`seeAlso` ids must be zero-padded chapter numbers from 073 through 123.

Exactly four questions. `answer` is the index of the correct choice.

Short chapters: at least 4 path sections. Long chapters (cell biology, treatment principles, lung, hemolysis, non-Hodgkin lymphoma, hemostatic drugs, and any extract over 1500 lines): at least 8 path sections.

Include a table whenever the extract teaches a classification, staging system, regimen logic, or differential. Paraphrase every cell. Do not paste the book's sentences.

Every number, cutoff, drug, mutation, and named criterion must appear in the extract. If a fact is not in the extract, leave it out. Do not supply it from memory of another edition or from a guideline.

Cover every disease the chapter discusses and every major heading. Do not stop at the first half of the file.
