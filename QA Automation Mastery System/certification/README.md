# AI Testing Certification track

Study notes, blackboard summaries and chapter quizzes for two ISTQB® specialist certifications. The learning site builds this track from the JSON files in this directory, so you can add a course or a chapter without changing the site code.

| Course | Syllabus | Chapters |
|---|---|---|
| [Testing with Generative AI (CT-GenAI)](ct-genai/course.json) | v1.1 | 5 |
| [AI Testing (CT-AI)](ct-ai/course.json) | v2.0 | 7 |

## Add a course

1. Create a directory named after the course id, for example `ct-tae/`.
2. Add `course.json` with `id`, `code`, `title`, `version`, `level`, `summary`, `outcomes` and `source`. Set `order` to place the course in the list.
3. Add one file per chapter under `chapters/`, named `NN-short-title.json` so the files sort in chapter order.

## Chapter file format

```json
{
  "number": 1,
  "title": "Chapter title",
  "minutes": 100,
  "summary": "One or two sentences on what the chapter covers.",
  "keywords": ["term", "term"],
  "objectives": [{ "code": "GenAI-1.1.1", "level": "K1", "text": "Recall ..." }],
  "sections": [
    {
      "id": "1.1.1",
      "title": "Section title",
      "lead": "The one idea to remember.",
      "points": ["Key point", "Key point"],
      "terms": [{ "term": "Token", "def": "..." }],
      "table": { "head": ["Column", "Column"], "rows": [["cell", "cell"]] },
      "tip": "Exam tip shown as a sticky note.",
      "lab": "Hands-on exercise described in the syllabus."
    }
  ],
  "quiz": [
    {
      "q": "Question?",
      "options": ["A", "B", "C", "D"],
      "answer": 0,
      "explain": "Why the answer is correct.",
      "section": "1.1.1"
    }
  ]
}
```

Only `id`, `title` and `points` are required in a section; `terms`, `table`, `tip` and `lab` are optional. Each section renders as its own blackboard. `answer` is the zero-based index of the correct option. `python3 "QA Automation Mastery System/web/build.py"` rejects a chapter whose quiz answer is out of range or whose quiz refers to a section that does not exist.

## Source and copyright

The notes paraphrase and summarise the ISTQB® syllabi for non-commercial study, as the syllabus copyright notice permits when the source is acknowledged. The syllabi are © International Software Testing Qualifications Board (ISTQB®); ISTQB® is a registered trademark. The author teams are named in each `course.json`. Always study from the official syllabus at [istqb.org](https://www.istqb.org) before an exam. These quizzes are practice questions written for this guide and are not official ISTQB® exam questions.
