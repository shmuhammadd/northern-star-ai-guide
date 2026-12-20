---
sidebar_position: 12
title: "12. Writing the paper"
---

You write your capstone paper in eight steps over 16 weeks, from week 33 to week 48. Each step has a chapter to read, a piece to write and a reviewer.

This chapter gives the order and the deadlines. The craft of each section is in [The Missing NLP Paper Guide](https://shmuhammadd.github.io/missing-guide-nlp/), which was written for first-time authors at ACL venues. We link to its chapters here and do not repeat them.

You practise the whole sequence once before the capstone. The four-page phase report in weeks 29 to 36 uses the same sections on a smaller project.

## The eight steps

| Step | Weeks | You write | Read first |
|---|---|---|---|
| 1 | 33–34 | The claim in one sentence. Three contributions. | [Framing the contribution](https://shmuhammadd.github.io/missing-guide-nlp/chapters/framing) |
| 2 | 35–36 | Figure 1 and the main results table, as empty shells with captions | [Figures and tables](https://shmuhammadd.github.io/missing-guide-nlp/chapters/figures-and-tables) |
| 3 | 37–38 | Method and experimental setup | [Methods](https://shmuhammadd.github.io/missing-guide-nlp/chapters/methods), [Experimental setup](https://shmuhammadd.github.io/missing-guide-nlp/chapters/experimental-setup) |
| 4 | 39–40 | Related work | [Related work](https://shmuhammadd.github.io/missing-guide-nlp/chapters/related-work) |
| 5 | 41–42 | Results and analysis | [Results](https://shmuhammadd.github.io/missing-guide-nlp/chapters/results), [Analysis](https://shmuhammadd.github.io/missing-guide-nlp/chapters/analysis) |
| 6 | 43–44 | Introduction, limitations, ethics | [Introduction](https://shmuhammadd.github.io/missing-guide-nlp/chapters/introduction), [Limitations](https://shmuhammadd.github.io/missing-guide-nlp/chapters/limitations), [Ethics](https://shmuhammadd.github.io/missing-guide-nlp/chapters/ethics) |
| 7 | 45–46 | Title, abstract, conclusion. Full revision. | [Title](https://shmuhammadd.github.io/missing-guide-nlp/chapters/title), [Abstract](https://shmuhammadd.github.io/missing-guide-nlp/chapters/abstract), [Conclusion](https://shmuhammadd.github.io/missing-guide-nlp/chapters/conclusion) |
| 8 | 47–48 | Two reviews of other students' papers. A rebuttal to the reviews of yours. | [How to review well](https://shmuhammadd.github.io/missing-guide-nlp/chapters/reviewing), [The rebuttal](https://shmuhammadd.github.io/missing-guide-nlp/chapters/rebuttal) |

For each step, a pod mate reviews your draft within three days, you revise, and your mentor reads the second draft. Post drafts in `#writing`.

Two skills meetings, in months 10 and 11, are live paper workshops. We put two students' drafts on screen and edit them together.

## Why this order

You write the paper in a different order from the one it is read in.

**The claim comes first** because every other section serves it. If you cannot state the claim, you cannot tell which experiments belong in the paper.

**Tables come before results exist.** Draw the main table with its rows, columns and caption, and leave the cells empty. The empty table is a plan: it tells you exactly which experiments to run, and which you can skip.

**Method and setup come while you run the experiments.** You remember the details now. In six weeks you will not.

**The introduction comes late** because it promises what the paper delivers, and you do not know that until the results are in.

**The title and abstract come last.** They summarise a paper that has to exist first.

## What each step must produce

**Step 1.** One sentence that a stranger could disagree with. Three contributions, each a thing the reader gets: a dataset, a finding, a method. "We explore" is not a contribution.

**Step 2.** A caption that can be understood without the text. A reader who looks only at Figure 1 and Table 1 should know what you did and what you found.

**Step 3.** Enough detail for a pod mate to rerun your experiment: data and splits, model and size, every setting, number of seeds, hardware and time.

**Step 4.** A related-work section that compares. For each group of earlier papers, say what they did and how your work differs. A list of summaries is not related work.

**Step 5.** A results section in which each paragraph opens with its finding, followed by the number that supports it. Then an analysis that looks at errors: where does your system fail, and on what kind of example?

**Step 6.** An introduction of about five paragraphs: the problem, the gap, your approach, your results, your contributions. A limitations section that names real limits, such as one language, one dataset or three seeds.

**Step 7.** Five different drafts of the abstract. Pick the best. Then a reverse outline of the full paper, as in [Chapter 11](./11-writing.md).

**Step 8.** Two reviews written to the standard of the venue, each with a summary, strengths, weaknesses and questions. A rebuttal that answers each point in your own reviews and says what you changed.

## Before you submit

Check the venue's rules a week ahead. Papers are rejected without review for the wrong template, too many pages, a missing limitations section or names left in an anonymous submission.

- The Missing NLP Paper Guide has a [final checklist](https://shmuhammadd.github.io/missing-guide-nlp/chapters/checklist). Go through it line by line.
- Open every reference and confirm that it exists and says what you cite it for.
- Ask a pod mate who has not seen the paper to read it cold and tell you the claim. If they cannot, the introduction needs another pass.
- Add your AI-use statement if the venue asks for one. See [Chapter 5](./05-using-ai.md).

## After you submit

A rejection is the normal first result. Read the reviews two days later, sort the points into those you can fix and those you dispute, and revise for the next venue. The Missing NLP Paper Guide covers [what to do after a rejection](https://shmuhammadd.github.io/missing-guide-nlp/chapters/after-rejection) and [after an acceptance](https://shmuhammadd.github.io/missing-guide-nlp/chapters/after-acceptance).
