---
sidebar_position: 6
title: "6. Foundations and machine learning"
---

Phase 1 covers weeks 5 to 12. You arrive able to call `model.fit()`. You leave able to write what happens inside it.

The DataCamp track in Phase 0 taught you to use scikit-learn. This phase takes three of its algorithms apart. You write each one in NumPy from an empty file, and you learn the linear algebra, calculus and probability each one needs as you go.

Alongside that work you take seven more DataCamp courses, read the classical machine learning chapters of two books, and post a summary of each week's chapters on Medium. You also learn LaTeX. Plan for about 18 hours a week.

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

The reading plan from [Chapter 4](./04-learning-to-learn.md) continues to week 10, one book a fortnight.

## DataCamp and the book, week by week

| Week | DataCamp course | *Hands-On Machine Learning* | *Machine Learning with PyTorch and Scikit-Learn* |
|---|---|---|---|
| 5 | [Software Engineering Principles in Python](https://www.datacamp.com/courses/software-engineering-principles-in-python), 4 h | 1, The Machine Learning Landscape. 2, End-to-End Machine Learning Project. | 1, Giving Computers the Ability to Learn from Data |
| 6 | [Preprocessing for Machine Learning in Python](https://www.datacamp.com/courses/preprocessing-for-machine-learning-in-python), 4 h | 3, Classification | 2, Training Simple Machine Learning Algorithms for Classification. 4, Building Good Training Datasets. |
| 7 | [Linear Classifiers in Python](https://www.datacamp.com/courses/linear-classifiers-in-python), 4 h | 4, Training Models | 9, Predicting Continuous Target Variables with Regression Analysis |
| 8 | [Feature Engineering for Machine Learning in Python](https://www.datacamp.com/courses/feature-engineering-for-machine-learning-in-python), 4 h | 5, Support Vector Machines | 3, A Tour of Machine Learning Classifiers Using Scikit-Learn |
| 9 | [Model Validation in Python](https://www.datacamp.com/courses/model-validation-in-python), 4 h | 6, Decision Trees | 6, Learning Best Practices for Model Evaluation and Hyperparameter Tuning |
| 10 | [Dimensionality Reduction in Python](https://www.datacamp.com/courses/dimensionality-reduction-in-python), 4 h | 7, Ensemble Learning and Random Forests. 9, Unsupervised Learning Techniques. | 7, Combining Different Models for Ensemble Learning. 10, Working with Unlabeled Data. |
| 11 | [Introduction to Testing in Python](https://www.datacamp.com/courses/unit-testing-for-data-science-in-python), 4 h | 8, Dimensionality Reduction | 5, Compressing Data via Dimensionality Reduction. 8, Applying Machine Learning to Sentiment Analysis. |

Each course sits in the week whose topic it supports. Linear Classifiers covers the loss functions behind your logistic regression in week 8. Model Validation covers the splits and metrics of week 9. Introduction to Testing covers the pytest you need in week 11.

The two books cover the same ground from two sides, so each week's chapters explain the same idea twice.

- *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, Aurélien Géron, O'Reilly, third edition. It shows how to use the library well. The chapter numbers above are from the third edition. Géron's [notebooks for every chapter](https://github.com/ageron/handson-ml3) are free.
- *Machine Learning with PyTorch and Scikit-Learn*, Sebastian Raschka, Yuxi (Hayden) Liu and Vahid Mirjalili, Packt, 2022. It builds more of the algorithms by hand. Chapter 2 writes a perceptron and Adaline in NumPy with gradient descent, the same work as your week 7 build. Raschka's [code for every chapter](https://github.com/rasbt/machine-learning-book) is free.

The neural network chapters of both books wait for [Phase 2](./07-deep-learning.md). If you cannot get either book, work through the free notebooks and use *An Introduction to Statistical Learning* for the explanations.

Watch our [video series on *Machine Learning with PyTorch and Scikit-Learn*](https://www.youtube.com/playlist?list=PLr3-oFRsHRaZwmVUPMvnDUZV-j2zaK5zU) on YouTube for that book's chapters.

For Géron's chapters, watch the [*Hands-On Machine Learning* book club](https://www.youtube.com/watch?v=7L9TDYBgkso&list=PLmp4AHm0u1g1oKSYSrzVceORO9swZ4QzO) on YouTube. Its first video covers chapter 1, The Machine Learning Landscape. For both books, read first and watch second, so the video answers your questions instead of replacing the reading.

### Two guided projects

Do two guided projects from DataCamp's [Machine Learning Fundamentals in Python](https://www.datacamp.com/tracks/machine-learning-fundamentals-with-python) track: the agriculture project on supervised learning in week 8, and Arctic Penguin Exploration, on k-means clustering, in week 10. You need only the projects. The track's two scikit-learn courses are already in your Phase 0 track, and its PyTorch and reinforcement learning courses are not part of this year.

### The weekly Medium post

Every Friday from week 5 to week 11, publish one post on that week's chapters from both books, 400 to 800 words. Give three things: what the chapter claims, one example you ran yourself and what it printed, and one thing you still do not understand. Seven posts in all. Link each one from your weekly log.

## Where to study

| Topic | Resource |
|---|---|
| Linear algebra | [Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra), 3Blue1Brown. Watch all of it in week 6. |
| Calculus | [Essence of Calculus](https://www.3blue1brown.com/topics/calculus), 3Blue1Brown |
| All the maths, in one book | [*Mathematics for Machine Learning*](https://mml-book.github.io/), Deisenroth, Faisal and Ong. Free PDF. Chapters 2 to 6. |
| Machine learning, the books | *Hands-On Machine Learning*, Géron, chapters 1 to 9. *Machine Learning with PyTorch and Scikit-Learn*, Raschka, Liu and Mirjalili, chapters 1 to 10. Both on the schedule above. |
| Machine learning | [*An Introduction to Statistical Learning with Python*](https://www.statlearning.com/). Free PDF. Chapters 2 to 5, 8 and 12. |
| Machine learning, as video | Machine Learning Specialization, Andrew Ng, Coursera. Audit courses 1 and 2. |
| Short explanations | StatQuest with Josh Starmer, on YouTube |
| Git and the shell | [The Missing Semester](https://missing.csail.mit.edu/) |

## LaTeX

Every paper and report you write from here on is typeset in LaTeX, and most MSc and PhD panels expect it. You learn it in this phase, on Overleaf, and use it for the dataset analysis.

| Week | What you do |
|---|---|
| 6 | Work through [Learn LaTeX in 30 minutes](https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes), Overleaf. Make a one-page document with a title, two sections and a list. |
| 7 | Type the gradient of your linear regression loss as a numbered equation. Add one table of results. |
| 8 | Add a figure and two references with BibTeX. Cite both in the text. |
| 9–11 | Write the two-page dataset analysis in LaTeX. Push the `.tex` source and the PDF to its repository. |

Use the Overleaf help pages on [tables](https://www.overleaf.com/learn/latex/Tables), [figures](https://www.overleaf.com/learn/latex/Inserting_Images) and [BibTeX](https://www.overleaf.com/learn/latex/Bibliography_management_with_bibtex) when you get stuck. In Phase 3 you move to the ACL template, and the commands are the same.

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

This is your classical machine learning repository. Choose a real dataset you care about. Ask one question of it and answer the question with your own from-scratch models and one library model. Use one notebook or a few scripts, with a README.

Write two pages: the question, the data and how you cleaned it, the result with a table, and one paragraph on what could be wrong with your answer. This is your first piece of research writing. [Chapter 11](./11-writing.md) has the house rules for it.

## What Gate 1 asks for

- A repository with `MyLinearRegression`, `MyLogisticRegression` and `MyKMeans`, each with passing tests.
- A README that lets a stranger run the tests in three commands.
- The two-page dataset analysis, written in LaTeX, with its source.
- Statements of accomplishment for the seven DataCamp courses and the two guided projects.
- Seven Medium posts on the books, linked from your logs.
- A five-minute recorded walk through one of the three algorithms.

In the gate, expect to derive a gradient on a shared screen, to explain why you split the data as you did, and to say what leakage is and whether your analysis has any.

## Common trouble

**The loss rises or becomes `nan`.** Your learning rate is too high, or your features are on very different scales. Standardise the features first.

**The loss falls and then stops too high.** Check the sign and the scale of your gradient against a numerical estimate: nudge one weight by a small amount and see how the loss changes.

**Your test score beats your training score.** You have leakage, or your test set is very small. Check that you fitted the scaler on the training data only.

**It works in the notebook and fails as a script.** A variable from an old cell is still in memory. Restart and run everything from the top before you push.

Phase 2 starts in week 13. Go to [Chapter 7](./07-deep-learning.md).
