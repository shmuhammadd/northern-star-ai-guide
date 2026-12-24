---
sidebar_position: 3
title: "3. Gates and the portfolio"
---

A gate is how you finish a phase. You show the work you built, and a mentor asks you about it for 15 minutes. There are four gates in the year, and no exams or grades. Phase 0 has no gate. It ends with the completion check in [Chapter 4](./04-learning-to-learn.md).

## The four gates

| Gate | Weeks | You show |
|---|---|---|
| 1. Foundations | 11–12 | Linear regression, logistic regression and k-means written from scratch, with tests. One analysis of a real dataset. |
| 2. Deep learning | 23–24 | A small GPT you trained from scratch. A report on one published result you reproduced. A live coding check. |
| 3. NLP core | 35–36 | Your phase project and a four-page report on it. An annotated dataset with an agreement score. Your capstone claim in one sentence. |
| 4. Capstone | 47–48 | Your submitted paper. A recorded 15-minute talk. Two reviews you wrote. Your application pack. |

## How a gate runs

1. **One week before**, you post a five-minute recorded presentation and a link to your repository.
2. **In the gate meeting**, you get 15 minutes of questions from a mentor. The cohort watches. Camera on.
3. **Within a week**, your mentor posts a short written result: pass, or what to fix.

About eight students fit in one two-hour meeting, so each gate takes both meetings of a fortnight. You keep studying that fortnight's material on your own.

Questions go at the work. Expect to open a file and explain a function, to say why a number came out as it did, or to say what you would change with another month.

## The live coding check at Gate 2

At Gate 2 you also share your screen and solve a small problem in about 10 minutes with no AI assistant. A typical task: write a function that computes softmax, or find the bug in a short training loop.

We compare this with your assisted work. If you can build a GPT with help and cannot write softmax alone, the tool has been doing your thinking. Your mentor will raise it in the next check-in and set a plan.

## The one-sentence claim at Gate 3

At Gate 3 you state what your capstone paper will claim, in one sentence, and defend it for five minutes. "We test whether a model fine-tuned on Hausa sentiment transfers to Kanuri, and find it loses 14 points of F1" is a claim. "We explore cross-lingual transfer" is a topic. [The framing chapter of the Missing NLP Paper Guide](https://shmuhammadd.github.io/missing-guide-nlp/chapters/framing) shows how to get from one to the other.

## If you do not pass

You get four more weeks and a second attempt. You carry on with the next phase's material in the meantime, so you do not fall behind the cohort.

A student who fails a gate twice joins the next cohort at the start of that phase. Leaving is rare when the weekly logs are honest, because your pod and your mentor see the problem months before the gate.

## What makes gate work pass

- **It runs.** A mentor can clone your repository, follow the README and get your result.
- **You can explain it.** Every line, including the ones a tool or a tutorial gave you.
- **It is tested.** Each from-scratch algorithm has tests. The simplest test compares your output with scikit-learn or PyTorch on the same input.
- **It is honest.** You report the numbers you got. A reproduction that falls two points short, with a paragraph on why, passes. A reproduction with numbers copied from the paper does not.

## The portfolio

By week 48 you hold these items. Together they are what a selection panel or an employer will look at.

| Item | Built in |
|---|---|
| A public GitHub repository with tested code and 48 weekly logs | All year |
| Three algorithms from scratch | Phase 1 |
| A small GPT from scratch | Phase 2 |
| A reproduction report | Phase 2 |
| A four-page NLP project report in the ACL template | Phase 3 |
| An annotated dataset with an agreement score | Phase 3 |
| A paper submitted to a workshop or shared task | Phase 4 |
| A recorded 15-minute talk | Phase 4 |
| Two peer reviews and one rebuttal | Phase 4 |
| An application pack: CV, statement, three referees | Months 7–9 |
| A personal website that links to all of it | Month 8 |

[Chapter 17](./17-checklist.md) turns this table into a checklist.
