---
sidebar_position: 7
title: "7. Deep learning"
---

Phase 2 covers weeks 13 to 24. You build a neural network from the chain rule up, move to PyTorch, and finish by training a small GPT and reproducing one published result.

Every lab in this phase uses text. You are heading for NLP, so you start working with characters, words and sequences now.

## Fortnight by fortnight

| Weeks | Topic | Study | Build |
|---|---|---|---|
| 13–14 | Backpropagation by hand | Karpathy, "The spelled-out intro to neural networks and backpropagation" | A tiny automatic-differentiation engine with tests. From scratch. |
| 15–16 | PyTorch | Tensors, autograd, the training loop, datasets and loaders | A bag-of-words sentiment classifier |
| 17–18 | Language modelling | Karpathy, "makemore" parts 1 to 3. Word embeddings. | A bigram model, then a neural language model over characters |
| 19–20 | Sequences and attention | Recurrent networks in brief. The attention mechanism. | Self-attention written from scratch in PyTorch |
| 21–22 | The transformer | Karpathy, "Let's build GPT". Initialisation, normalisation, learning rates. | A small GPT trained on a text of your choice. From scratch. |
| 23–24 | Gate fortnight | Finish the reproduction | Gate 2 |

Train your GPT on a text in a language you speak, if you can find one. A model that writes plausible Hausa or Yoruba is a better portfolio piece than one that writes Shakespeare.

## Where to study

| Resource | Use it for |
|---|---|
| [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html), Andrej Karpathy | The spine of this phase. Type the code yourself as you watch. |
| [*Dive into Deep Learning*](https://d2l.ai/) | A free textbook with runnable code for every topic |
| [*Understanding Deep Learning*](https://udlbook.github.io/udlbook/), Simon Prince | A free textbook with clear figures, for the theory |
| [PyTorch tutorials](https://pytorch.org/tutorials/) | The official introduction, in weeks 15 and 16 |

## The reading group starts

From week 13 you read one paper a week from the list in [Chapter 9](./09-reading-papers.md) and post a half-page summary in `#papers`. Word2vec comes first, in week 13. "Attention Is All You Need" comes in week 15, before you build attention yourself in week 19.

## Reproduce one result

Choose one number from one published paper and try to get it yourself. Pick your paper by week 18 and work on it alongside the labs.

Choose small. One cell of one table, from a model you can train on a free GPU in under two hours. A sentiment classifier on a public dataset is a good size. A large language model is not.

Your report is two pages.

1. The claim you chose and where it appears in the paper.
2. What you did, including every detail the paper left out and you had to guess.
3. Your number beside theirs.
4. Why they differ, as far as you can tell.

A gap between your number and theirs is normal and is the interesting part. [Chapter 9](./09-reading-papers.md) has more on choosing a paper and reporting honestly.

## Compute

You need a GPU from week 15. Two free sources are enough for this phase.

- **Google Colab** gives free GPU sessions that end after a few hours or when idle.
- **Kaggle Notebooks** give a weekly quota of free GPU hours and let you run a notebook in the background.

Habits that save you on free compute:

- Save a checkpoint every few hundred steps, to Google Drive or Kaggle output. Sessions end without warning.
- Develop on the CPU with a tiny model and 100 examples. Move to the GPU only when the code runs end to end.
- Keep models small. A GPT with a few million parameters trains in minutes and teaches the same lessons.
- Log your loss to a file, so that a dropped connection does not lose the curve.

## When training goes wrong

Work through this list in order before you ask for help.

1. **Check the loss at the start.** A classifier over `k` classes with random weights should begin near `ln(k)`. For 27 characters that is about 3.3. A very different number means a bug in the loss or the labels.
2. **Overfit one batch.** Train on a single batch of eight examples. The loss should fall to near zero. If it does not, the model or the training loop is broken.
3. **Print the shapes.** Most PyTorch errors are a tensor with the wrong shape. Print the shape after each layer once.
4. **Plot the loss.** A flat line, a spike and a slow fall each point to a different cause. Look before you guess.
5. **Change one thing at a time.** Write down what you changed and what happened.

Then ask, using the question format from [Chapter 2](./02-weekly-rhythm.md). Include what the list above showed.

## Track your experiments

Start the habit now. For every training run, record the date, the code version, the settings and the result. A spreadsheet or a text file is enough.

Three months from now you will need to know which run produced the number in your paper. A reviewer will ask.

## What Gate 2 asks for

- The automatic-differentiation engine, with tests that compare its gradients to PyTorch.
- The small GPT: code, a training curve and sample output.
- The two-page reproduction report.
- A five-minute recorded presentation of either one.
- The [live coding check](./03-gates-and-portfolio.md), with no AI assistant.

In the gate, expect to trace a tensor through your attention layer and give its shape at each step, to explain what the learning rate does, and to say what you would do if your reproduction had come out five points too high.

Phase 3 starts in week 25. Go to [Chapter 8](./08-nlp-core.md).
