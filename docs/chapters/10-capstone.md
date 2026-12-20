---
sidebar_position: 10
title: "10. The capstone and your first paper"
---

Phase 4 covers weeks 37 to 48. You do one NLP project, alone or with one partner, and write it up as a paper that you submit to a workshop or a shared task.

## Three kinds of capstone

Each of these fits in 12 weeks on free compute.

**A shared-task entry.** A shared task gives every team the same data and the same metric, and ranks the systems. You build a system, submit predictions and write a system description paper. The organisers have already chosen the question, the data and the baseline, so you can spend all your time on the system and the analysis.

**A dataset paper.** You collect and annotate data for a task or a language that lacks it, measure agreement, and report how existing models perform. This needs careful annotation and little compute. If you speak a language with few NLP resources, you can do work here that few others can.

**A reproduction with an extension.** You reproduce a published result, then ask one further question of it. Does it hold in another language? On another domain? With less data? Your Phase 2 reproduction can be the starting point.

## The right size

A capstone is the right size when you can state its result in one sentence before you start, with a blank for the number.

"Fine-tuned AfroXLMR beats few-shot prompting on Hausa sentiment once it has more than ___ labelled examples" is a capstone. "Improving sentiment analysis for African languages" is a research career.

Your two-page proposal, due in week 34, fixes the question, the baseline, the data and the metric. If you cannot name all four, the project is not ready.

## Where to submit

| Venue | What it takes | When |
|---|---|---|
| [SemEval](https://semeval.github.io/) shared tasks | A system and a system description paper. Every team that takes part may submit one, and accepted papers appear in the ACL Anthology. | Tasks usually open in the autumn and close in January. Check this year's dates. |
| Other shared tasks at ACL, EMNLP and their workshops | The same pattern, on other topics | Varies |
| AfricaNLP workshop | A short or long paper on NLP for African languages | Yearly. Check the call. |
| [Deep Learning Indaba](https://deeplearningindaba.com/) and national IndabaX events | A poster or an abstract | Yearly |

Choose your venue by week 36, because its deadline sets your schedule. If the dates do not fit the cohort's calendar, your mentor will help you find one that does.

## The twelve weeks

| Weeks | Experiments | Paper |
|---|---|---|
| 37–38 | Get the data. Run the baseline and match its published score. | Method and experimental setup |
| 39–40 | First version of your system or first round of annotation | Related work |
| 41–42 | Main experiments. Three seeds each. | Results and analysis |
| 43–44 | Error analysis. One ablation. | Introduction, limitations, ethics |
| 45–46 | Final runs. Freeze the numbers. | Title, abstract, full revision |
| 47–48 | Release the code | Mock review, rebuttal, Gate 4 |

The paper column follows the eight steps in [Chapter 12](./12-writing-the-paper.md). You write as you run. A paper written in the last week reads like one.

## Run the baseline first

Before you build anything new, reproduce the baseline and get a score close to the published one. This takes a week and saves a month.

If your baseline scores far below the published number, your data loading or your evaluation has a bug. Every result you build on top of it will carry the same bug.

## Working with a partner

Pairs are allowed and often work better. Agree three things in week 37 and write them in your repository.

1. Who does what. Split by task, for example data and modelling, and both write.
2. Who is first author, and what would change that.
3. How often you meet. Twice a week is usual.

The Missing NLP Paper Guide has a chapter on [working with co-authors](https://shmuhammadd.github.io/missing-guide-nlp/chapters/collaboration), including how author order is decided.

## Data and ethics

If you collect data from people or about people, settle these before you collect anything.

- Do you have the right to use the source? Check the licence or the terms of the site.
- Does the data contain names, phone numbers or other personal details? Remove them.
- If people annotate for you, did they agree, and do they know what the data is for?
- Could the data or the model harm the people it describes?

Your paper will need an ethics section that answers these. The Missing NLP Paper Guide covers [what to write there](https://shmuhammadd.github.io/missing-guide-nlp/chapters/ethics).

## Compute

Free Colab and Kaggle GPUs are enough if you choose the project with them in mind. Fine-tune small and medium models. Study how large models behave through evaluation, which needs inference only. Prefer a careful analysis to a large training run.

If your project needs more, tell your mentor by week 34. Cloud providers give research credits, and applications take weeks.

## What done means

- The paper is submitted, or is complete and waiting for a deadline that falls after week 48.
- The code is public, with a README that reproduces the main table.
- Your data is released, if it is yours to release, with a short data statement.
- You have given a 15-minute talk on it and posted the recording.
- You have written reviews of two other students' papers and answered the reviews of your own.

## What Gate 4 asks for

Gate 4 is your final defence. Bring the paper, the talk, the two reviews you wrote, your rebuttal and your application pack. Expect the questions a reviewer would ask: what is new here, how do you know the gain is real, and what would you do with six more months?
