---
sidebar_position: 8
title: "8. The NLP core"
---

Phase 3 covers weeks 25 to 36. It is twelve NLP topics, one a week, each with a lab. By the end you can take a language task, choose a model, build a dataset, evaluate the result and say how far to trust it.

## Week by week

| Week | Topic | Lab |
|---|---|---|
| 25 | Text processing, tokenisation, subword units | Write a byte-pair-encoding tokeniser from scratch. Compare its output with a library tokeniser. |
| 26 | Language models from n-grams to neural, perplexity | Train an n-gram model and a neural model on the same text. Compare perplexity. |
| 27 | Word and contextual embeddings | Train word2vec. Test what the vectors capture with similarity and analogy probes. |
| 28 | Encoder models, classification, named entity recognition | Fine-tune a BERT-style model for sentiment and for entities |
| 29 | Sequence-to-sequence models, translation, decoding | Train a small translation model. Compare greedy search with beam search. |
| 30 | Pretraining and fine-tuning, LoRA | Fine-tune one model fully and with LoRA. Compare cost and score. |
| 31 | Large language models, prompting, in-context learning | Run zero-shot and few-shot prompts against your week 28 fine-tuned model |
| 32 | Retrieval and question answering | Build a retrieval system over a document set. Sort its errors into types. |
| 33 | Evaluation: metrics, annotation, agreement, significance | Annotate 300 examples with a pod mate. Compute Cohen's kappa. Run a paired bootstrap test. |
| 34 | Multilingual and low-resource NLP | Transfer a model from English to an African language. Measure the drop. |
| 35 | Bias, safety and interpretability | Test a model for one bias. Find a direction in its activations that tracks a concept. |
| 36 | Agents and tool use | Give a model one tool and measure how often it uses the tool correctly |

Weeks 35 and 36 are the gate fortnight. Both meetings are gates, and you study those two topics on your own.

## Where to study

| Resource | Use it for |
|---|---|
| [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), Jurafsky and Martin | The textbook. Free online. Read the chapter for each week's topic. |
| [Stanford CS224N](https://web.stanford.edu/class/cs224n/) | The lectures, on YouTube. Watch the one that matches the week. |
| [Hugging Face courses](https://huggingface.co/learn) | The code: tokenisers, fine-tuning, datasets |
| [ACL Anthology](https://aclanthology.org) | Every NLP paper, free |

## Data to work with

Use data in languages you speak wherever a lab allows it. You will catch errors that no metric shows, and the work leads towards a capstone that few others can do.

| Dataset | Task | Languages |
|---|---|---|
| AfriSenti | Sentiment | 14 African languages |
| MasakhaNER | Named entities | 20 African languages in version 2 |
| AfriQA | Question answering | 10 African languages |
| FLORES-200 | Translation | 200 languages |
| IrokoBench | Reasoning and question answering for large language models | 16 African languages |

All five are on the Hugging Face Hub.

## Week 33 is the important one

Most weak NLP papers fail on evaluation. The model may be fine, but the paper cannot show that the improvement is real.

In week 33 you learn the three habits that prevent this.

**Annotate data yourself.** You and a pod mate label the same 300 examples without talking. Then you compare. You will disagree more than you expect, and each disagreement shows you something the task definition missed.

**Measure agreement.** Compute Cohen's kappa on your two sets of labels. Report it. A dataset without an agreement score is a dataset nobody can judge.

**Test significance.** Your model scores 71.2 and the baseline 70.4. Run a paired bootstrap test to see whether that gap would survive a different test set. Often it would not.

Keep the annotated data. It is a portfolio item and Gate 3 asks for it.

## The phase project

From week 29 you work on one project of your own choosing, alongside the weekly labs. It should take about 30 hours.

Good phase projects are small and specific.

- Does a sentiment model trained on tweets work on news headlines in the same language?
- How many labelled examples does fine-tuning need before it beats few-shot prompting on one task?
- What kinds of entity does a named-entity model miss most in one language, and why?

You write it up as a four-page report in the ACL template on Overleaf. Follow the section order of a real paper: introduction, related work, data, method, results, limitations. This report is the writing sample for your MSc and PhD applications, so treat it as one. [Chapter 12](./12-writing-the-paper.md) covers how to write each section.

## Your capstone proposal

By week 34 you post a two-page proposal for your capstone in `#writing`. It answers four questions.

1. What is the question?
2. What is the baseline you will compare with?
3. What data will you use, and do you have it?
4. What metric decides the answer?

Two students from other pods review each proposal. [Chapter 10](./10-capstone.md) says what makes a capstone the right size.

## What Gate 3 asks for

- Your BPE tokeniser from week 25, with tests.
- The phase project: code and the four-page report.
- Your 300 annotated examples, the guidelines you wrote and the kappa score.
- A five-minute recorded presentation of the project.
- Your capstone claim in one sentence, defended for five minutes.

In the gate, expect to explain why you chose your metric, to say whether your main result is significant and how you know, and to name the weakest point in your own report.

Phase 4 starts in week 37. Go to [Chapter 10](./10-capstone.md).
