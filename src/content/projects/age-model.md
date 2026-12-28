---
title: AgeModel
tagline: Perceived-age estimation from face photos, for cosmetic claim validation.
summary: A freelance project. The model estimates how old a person looks from a face photograph and measures the change for the same person between two photo sessions, so stability matters as much as accuracy. I built its evaluation, calibration and inference pipeline.
year: 2026
period: "2026"
order: 25
domains: [ml-engineering]
languages: [Python]
tools: [PyTorch, timm, DINOv2 / ViT, YOLO, Isotonic calibration, Google Colab]
type: freelance
role: ML engineer (evaluation, calibration, inference pipeline)
visibility: private
motif: detect → align → predict → calibrate
highlights:
  - value: "2.91"
    label: "years MAE on MORPH-2, leak-free split, 5-pass TTA"
  - value: "−0.21"
    label: "years residual bias after calibration"
  - value: "0.66"
    label: "std under test-time augmentation (DINOv2)"
---

## The job

Anti-ageing cosmetic claims are validated by showing that people *look* younger after a treatment. The system has two uses: show a perceived age with a confidence interval, and measure the perceived-age difference **for the same subject between two photo sessions**. The second use means a model that is stable matters as much as one that is accurate.

## What I did

I owned evaluation, calibration and the production inference tool:

- **Standardization pipeline:** YOLO face detection with a widened crop, eye alignment, CLAHE, gamma correction and resizing, regenerated from the original images.
- **Rigorous evaluation:** leak-free, per-dataset test splits, with deterministic 5-pass test-time augmentation, broken down by age band and sex.
- **Calibration:** isotonic regression fitted on validation only (never on test), per sex, exported as a dependency-free lookup table for inference.
- **Deliverable:** a batch tool that takes a folder of photos and outputs perceived age, TTA spread and inter-model spread, aggregated by subject and session. Beyond 2 years of spread, the photo should be retaken.
