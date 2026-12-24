---
sidebar_position: 5
title: "5. Using AI well"
---

You will use AI assistants every day of your career. This chapter covers six sessions on using them to learn, read, code and write, and the rules we hold you to during the programme.

One test sits under every rule here. After you use the tool, can you do the task without it? If yes, the tool taught you. If no, it did the work and you learned nothing.

## The six sessions

Sessions 1 and 6 are live, in the skills slot of months 1 and 2. Sessions 2 to 5 are recorded demonstrations. Each has an exercise that you push to your repository.

| # | Session | Week | What you learn | Exercise |
|---|---|---|---|---|
| 1 | How the tools work and fail | 4 | Models predict text. They invent citations, agree too easily and miss recent events. | Ask a model ten questions from your degree subject. Mark each answer. Report the error rate. |
| 2 | AI as a tutor | 5 | Attempt first, then ask. Ask for a hint before the answer. Ask to be quizzed. | Learn one new topic in 90 minutes with a model as tutor. Then test yourself without it. |
| 3 | Reading papers | 13 | Read first. Then ask for the weakest claim and the missing baseline. Check each answer against the paper. | Summarise a paper by hand. Compare with the model's summary. List what each missed. |
| 4 | Searching the literature | 17 | Use Semantic Scholar, Elicit and NotebookLM to find and sort papers. Open every paper a tool cites. | Build a 15-paper reading list. Confirm each reference exists and says what the tool claimed. |
| 5 | Coding | 15 | Write the test first. Read every line the model writes. Ask it to review your code. | Fix a bug with a model. Explain the fix line by line to a pod mate. |
| 6 | Writing | 8 | Draft alone. Use the model as an editor and critic. Rewrite in your own words. | Write 300 words alone. Get a critique. Revise by hand. Hand in both versions. |

## Prompts that teach

These keep the thinking with you.

```text
I am learning backpropagation. Here is my explanation: [your explanation].
Find the mistakes in it. Do not rewrite it for me.
```

```text
Give me five questions on cross-validation, one at a time.
Wait for my answer before you show the next. Tell me what I got wrong.
```

```text
Here is my code and the error. Give me one hint about where to look.
Do not give me the fix.
```

```text
Here is my paragraph. Which sentences are unclear? What would a sceptical
reader object to? Do not rewrite it.
```

Prompts like "write a function that..." or "write my introduction" hand the task to the tool. Use them at work when the task is routine. During a course whose purpose is to teach you that task, they defeat it.

## The rules

| Work | Rule |
|---|---|
| Entry project | No AI |
| Tasks marked "from scratch" in Phases 1 and 2 | No AI. You are building the skill. |
| All other code | AI allowed. You must explain any line when asked. |
| Book notes, Medium posts and weekly logs | No AI |
| Reports and papers | You write the draft. AI may critique it and check grammar. |
| Statements of purpose and scholarship essays | You write every sentence. AI may critique only. |
| References | You open and read every paper you cite |
| Peer review | Never paste another person's unpublished work into a model |
| Everything you submit | One line at the end saying which tool you used and for what |

A disclosure line looks like this.

```text
AI use: I used Claude to explain an error message in train.py and to
check the grammar of section 2. I wrote all code and text myself.
```

## Why the strict rules exist

**Statements and essays.** Selection panels read hundreds of essays and recognise machine-written ones. Several scholarship schemes reject them. Your statement is also the one document that must sound like you.

**References.** Models invent papers that look real, with plausible authors and venues. A paper that cites a reference that does not exist can be rejected without review, and the authors carry the blame. The Missing NLP Paper Guide has a chapter on [using AI tools responsibly](https://shmuhammadd.github.io/missing-guide-nlp/chapters/ai-assistance) in papers.

**Peer review.** A paper under review is confidential. Major conferences forbid reviewers from uploading submissions to an AI service.

**From-scratch tasks.** A model can write logistic regression in five seconds. You write it by hand because the struggle with gradients and shapes is the lesson. A copy teaches you nothing.

## How we check

Every [gate](./03-gates-and-portfolio.md) is an oral defence. You open your code and explain it. Gate 2 adds a short live coding task with no assistant.

If your assisted work is far ahead of what you can do alone, your mentor will say so in your next check-in. We treat that as a gap to close in your skills.

## Read these

- *Co-Intelligence*, Ethan Mollick. A short book on working with these models.
- The AI policy of one conference you might submit to. For NLP, read the [ACL policy on AI writing assistance](https://www.aclweb.org/adminwiki/index.php/ACL_Policy_on_Publication_Ethics).
- The AI and plagiarism guidance of each scholarship on your list. Read it in month 3, when you record the deadlines.
