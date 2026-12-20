---
sidebar_position: 6
title: "6. Foundations"
---

Phase 1 covers weeks 5 to 12. You arrive able to call `model.fit()`. You leave able to write what happens inside it.

The prerequisite courses taught you to use scikit-learn. This phase takes three of its algorithms apart. You write each one in NumPy from an empty file, and you learn the linear algebra, calculus and probability each one needs as you go.

## Week by week

| Week | Topic | Study | Build |
|---|---|---|---|
| 5 | Python beyond the basics | Functions, classes, NumPy broadcasting, Git branches | Rewrite your entry project as clean functions in a repository with a README |
| 6 | Linear algebra | Vectors, matrices, projections, eigenvectors | Matrix multiplication and a least-squares solver in NumPy |
| 7 | Calculus and gradient descent | Derivatives, the chain rule, gradients | Linear regression from scratch with gradient descent |
| 8 | Probability | Distributions, Bayes' rule, maximum likelihood | Logistic regression from scratch |
| 9 | Evaluation | Train, validation and test sets, cross-validation, metrics, leakage | A cross-validation function. Evaluate both models with it. |
| 10 | Trees and clustering | Decision trees, ensembles, k-means | k-means from scratch |
| 11 | Testing and reproducibility | pytest, random seeds, project layout | Tests for all three algorithms. The dataset analysis. Gate 1. |
| 12 | Gate fortnight | Review | Gate 1 |

The reading plan from [Chapter 4](./04-learning-to-learn.md) continues through this phase, one book a fortnight.

## Where to study

| Topic | Resource |
|---|---|
| Linear algebra | [Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra), 3Blue1Brown. Watch all of it in week 6. |
| Calculus | [Essence of Calculus](https://www.3blue1brown.com/topics/calculus), 3Blue1Brown |
| All the maths, in one book | [*Mathematics for Machine Learning*](https://mml-book.github.io/), Deisenroth, Faisal and Ong. Free PDF. Chapters 2 to 6. |
| Machine learning | [*An Introduction to Statistical Learning with Python*](https://www.statlearning.com/). Free PDF. Chapters 2 to 5, 8 and 12. |
| Machine learning, as video | Machine Learning Specialization, Andrew Ng, Coursera. Audit courses 1 and 2. |
| Short explanations | StatQuest with Josh Starmer, on YouTube |
| Git and the shell | [The Missing Semester](https://missing.csail.mit.edu/) |

## The from-scratch rule

Linear regression, logistic regression and k-means are marked "from scratch". For these three you use NumPy only, and no AI assistant.

You will get stuck on array shapes and on gradients with the wrong sign. That is the work. Ask your pod and the question channel, and show your attempt as [Chapter 2](./02-weekly-rhythm.md) describes.

## Test against the library

Each algorithm needs a test, and the simplest one is a comparison. Train your version and the scikit-learn version on the same data. Check that the results agree.

```python
import numpy as np
from sklearn.linear_model import LinearRegression
from mylib import MyLinearRegression

def test_matches_sklearn():
    rng = np.random.default_rng(0)
    X = rng.normal(size=(200, 3))
    y = X @ np.array([2.0, -1.0, 0.5]) + 3.0 + rng.normal(scale=0.1, size=200)

    mine = MyLinearRegression(lr=0.1, steps=5000).fit(X, y)
    ref = LinearRegression().fit(X, y)

    assert np.allclose(mine.coef_, ref.coef_, atol=1e-2)
    assert np.isclose(mine.intercept_, ref.intercept_, atol=1e-2)
```

When the test fails, you have a bug to find. When it passes, you know your gradient is right.

## The dataset analysis

Choose a real dataset you care about. Ask one question of it and answer the question with your own from-scratch models and one library model.

Write two pages: the question, the data and how you cleaned it, the result with a table, and one paragraph on what could be wrong with your answer. This is your first piece of research writing. [Chapter 11](./11-writing.md) has the house rules for it.

## What Gate 1 asks for

- A repository with `MyLinearRegression`, `MyLogisticRegression` and `MyKMeans`, each with passing tests.
- A README that lets a stranger run the tests in three commands.
- The two-page dataset analysis.
- A five-minute recorded walk through one of the three algorithms.

In the gate, expect to derive a gradient on a shared screen, to explain why you split the data as you did, and to say what leakage is and whether your analysis has any.

## Common trouble

**The loss rises or becomes `nan`.** Your learning rate is too high, or your features are on very different scales. Standardise the features first.

**The loss falls and then stops too high.** Check the sign and the scale of your gradient against a numerical estimate: nudge one weight by a small amount and see how the loss changes.

**Your test score beats your training score.** You have leakage, or your test set is very small. Check that you fitted the scaler on the training data only.

**It works in the notebook and fails as a script.** A variable from an old cell is still in memory. Restart and run everything from the top before you push.

Phase 2 starts in week 13. Go to [Chapter 7](./07-deep-learning.md).
