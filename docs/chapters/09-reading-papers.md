---
sidebar_position: 9
title: "9. Reading papers"
---

You read your first research papers in week 9 and one a week from week 13. This chapter covers how to read a paper, what to write about it, which ten papers come first, and how to reproduce a result.

## The timeline

| Weeks | What you read | What you hand in |
|---|---|---|
| 9–12 | Two short pieces about research itself: Keshav and Hamming | A half page on each |
| 13–22 | The ten papers below, one a week | A half-page summary each week in `#papers` |
| 23–36 | Papers you choose from recent ACL and EMNLP proceedings, in your capstone area | A summary each week |
| 37–48 | The related work for your own paper | Your related-work section |

Start with these two.

- ["How to Read a Paper"](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf), S. Keshav. Three pages on the method below.
- ["You and Your Research"](https://www.cs.virginia.edu/~robins/YouAndYourResearch.html), Richard Hamming. A talk on why some researchers do important work and most do not.

## Three passes

Reading a paper from the first word to the last is the slowest way to understand it. Keshav's method reads it three times, each for a different purpose.

**First pass, ten minutes.** Read the title, the abstract and the introduction. Read the section headings. Look at every figure and table. Read the conclusion. You should now be able to say what the paper claims and whether you need to read more.

**Second pass, one hour.** Read the whole paper and skip the proofs and the fine detail. Mark what you do not understand. Look hard at the results tables: what is compared with what, on which data, by which metric? You should now be able to explain the paper to a pod mate.

**Third pass, several hours.** Rebuild the paper in your head. For each step, ask what you would have done and why they did otherwise. Question every assumption. You do this pass only for papers you will build on or reproduce.

Most papers deserve one pass. The ten below deserve two. The paper you reproduce gets three.

## The half-page summary

Four headings. Write it after the second pass, with the paper closed.

```text
Paper: BERT (Devlin et al., NAACL 2019)

Claim: one sentence. What do the authors say is true that we did not
know before?

Evidence: which experiment supports the claim, on what data, with what
number?

Weakness: what does the paper not test, or what would change your mind
about the claim?

Question: one thing you did not understand or want to ask the authors.
```

The weakness is the hard part and the reason for the exercise. Every paper has one. Finding it is the first step towards reviewing, and towards knowing what your own paper must defend.

Write the summary yourself. [AI session 3](./05-using-ai.md) shows how to compare your summary with a model's afterwards and see what each missed.

## The ten papers

| Week | Paper | Why it is on the list |
|---|---|---|
| 13 | [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781) (Mikolov et al., 2013) | Word2vec. Words as vectors learned from context. Short and readable. |
| 14 | [BLEU: a Method for Automatic Evaluation of Machine Translation](https://aclanthology.org/P02-1040/) (Papineni et al., ACL 2002) | The most used and most criticised metric in the field. Learn how a metric is argued for. |
| 15 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) (Vaswani et al., 2017) | The transformer. You build one in weeks 19 to 22. |
| 16 | [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://aclanthology.org/N19-1423/) (Devlin et al., NAACL 2019) | Pretrain once, fine-tune for each task |
| 17 | [Unsupervised Cross-lingual Representation Learning at Scale](https://aclanthology.org/2020.acl-main.747/) (Conneau et al., ACL 2020) | XLM-R. One model for 100 languages, and the base of much African NLP. |
| 18 | [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) (Brown et al., 2020) | GPT-3. Tasks done from a prompt with no fine-tuning. Read sections 1 to 3. |
| 19 | [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) (Lewis et al., 2020) | Giving a model documents to read before it answers |
| 20 | [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) (Hu et al., 2021) | Fine-tuning that fits on a free GPU |
| 21 | [Beyond Accuracy: Behavioral Testing of NLP Models with CheckList](https://aclanthology.org/2020.acl-main.442/) (Ribeiro et al., ACL 2020) | A high score can hide simple failures. A model for how to analyse errors. |
| 22 | [Participatory Research for Low-resourced Machine Translation: A Case Study in African Languages](https://aclanthology.org/2020.findings-emnlp.195/) (Nekoto et al., Findings of EMNLP 2020) | How a community built data and models for more than 30 African languages |

## The reading-group meeting

In the second meeting of each month, two students present. Each has five minutes to present and ten for questions.

Use three slides.

1. The claim, in one sentence, and why anyone should care.
2. The one figure or table that supports it. Explain how to read it.
3. The weakness, and one question for the group.

Do not summarise every section. The group has read the paper.

## After the ten

Choose your own papers from the latest ACL, EMNLP and NAACL proceedings on the [ACL Anthology](https://aclanthology.org). Read in the area where you expect your capstone to be. By week 36 you should have read about 15 papers on your topic, which is the start of your related-work section.

Keep a single file, `notes/papers.md`, with one line per paper: the reference, the claim and why it matters to your project. You will need it in week 39.

## Reproducing a result

You reproduce one published number in Phase 2. [Chapter 7](./07-deep-learning.md) sets the schedule. This is how to choose and how to report.

**Choose a paper that can be reproduced.** Look for public data, a model small enough for a free GPU and a clear description of the setup. Released code helps, though working from the paper alone teaches more.

**Choose one number.** One cell of one table. For example, the accuracy of one baseline on one dataset.

**Write down every guess.** Papers leave things out: the learning rate, the random seed, how the text was cleaned. Each time you fill a gap, note what you chose and why.

**Run it more than once.** Train with three different seeds. Report the mean and the spread. One run tells you little.

**Report what you got.** If the paper says 84.1 and you got 81.7, write 81.7. Then list the differences between your setup and theirs that could explain the gap.

A reproduction that matches is useful. A reproduction that does not match, with a careful account of why, is often more useful, and some of them become papers.
