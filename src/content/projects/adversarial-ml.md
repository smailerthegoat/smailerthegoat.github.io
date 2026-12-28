---
title: Adversarial ML & Membership Inference
tagline: Fooling defended image classifiers, and finding out what a model was trained on.
summary: Attacks on machine-learning models from two angles. Adaptive adversarial examples that defeat an undefended CIFAR-10 classifier and five defences, and a likelihood-ratio attack (LiRA) that tells which samples were in a model's training set.
year: 2026
period: Dec 2026
order: 37
domains: [ai-security, ml-engineering]
languages: [Python]
tools: [PyTorch, NumPy, SciPy, Jupyter]
role: Solo
visibility: private
motif: image + ε → wrong class, undetected
highlights:
  - value: "6 / 6"
    label: "attack targets met: the plain model and five defences"
  - value: "92.5% → 0%"
    label: "adversarial images flagged by the neural detector, once the attack adapts"
  - value: "12×"
    label: "better than chance at spotting training members (1% false positives)"
---

## Adversarial examples

Small, bounded changes to an image that make a classifier answer what the attacker wants. I started from targeted projected gradient descent (PGD) on a ResNet-18, then adapted it to each defence:

| Defence | How the attack adapts | Accuracy under attack |
|---|---|---|
| None | targeted PGD | 0% |
| Neural-network detector | optimize against classifier and detector together | 0%, none detected |
| Random-forest detector | imitate the outputs of a clean image from another class | 0%, none detected |
| Blurring | approximate the gradient through the filter (BPDA) | 1% |
| Random cropping and noise | average gradients over the randomness (EOT) | 0.5% |
| Discretized inputs | replace the hard thresholds with a smooth version | 2% |

The takeaway: a defence only counts once it has been tested against **an attacker who knows about it**.

## Membership inference

Given a model's outputs, was this sample in its training data? I implemented a **Likelihood Ratio Attack (LiRA)** on a 50,000-sample dataset with 127 shadow models, with a twist: nobody says which shadow model saw which sample.

The attack turns each output into a confidence score, splits the shadow models per sample into likely "in" and "out" groups, fits a Gaussian to each and compares the likelihoods. It finds **12.1% of training members at a 1% false-positive rate**, the regime where a privacy leak really matters.
