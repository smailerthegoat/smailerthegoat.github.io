---
title: "Nano4M: Breaking Barriers"
tagline: Multimodal sign-language translation on the 4M architecture.
summary: My bachelor project. We implemented a nano version of 4M, the multimodal foundation model from EPFL and Apple, and extended it to translate between sign-language video, human pose and text in any direction.
year: 2025
period: Feb – Jun 2025
featured: true
order: 10
domains: [ml-engineering, ai-engineering]
languages: [Python]
tools: [PyTorch, Cosmos tokenizer, Jupyter, SCITAS (Slurm)]
type: academic
context: EPFL · COM-304 bachelor project (foundation-models track)
team: Team of 3
role: Data pipeline, training fixes, inference for the demo site
visibility: private
showOpenSource: false
motif: rgb video ⇄ pose ⇄ text
highlights:
  - value: "30k"
    label: "How2Sign samples (RGB, pose, captions)"
  - value: "17"
    label: "motion-selected keyframes per video"
  - value: "3"
    label: "modalities, translated any-to-any"
---

## Why

Sign languages remain inaccessible to most hearing people, which isolates the deaf and hard-of-hearing community at school and in daily life. Most sign-language translation systems only go one way (video to text). 4M's masked multimodal modelling allows **any-to-any** translation, which turns translation into a learning assistant:

- write a sentence and get a video of a virtual signer performing it;
- record yourself signing and get a caption back to check you were understood;
- use the pose modality to see which hand and body configurations were right.

## What we built

- **Dataset:** How2Sign, around 30,000 samples, each with an RGB video, a keypoint (pose) video, per-frame JSON keypoints and an aligned caption.
- **Tokenization:** a **keyframes + image tokenizer** pipeline (Cosmos), chosen over video tokenizers that would have needed days to process the dataset.
- **Motion-based keyframe extraction:** we keep the **17 frames with the largest motion change**, so every keyframe carries part of a gesture. For pose videos we use the JSON coordinates to emphasise hand and face regions during reconstruction.
- **Fine-tuned tokenizers:** a VQGAN image tokenizer and an audio tokenizer, trained on the project's data to produce discrete tokens for the model.
- **nano4M training** on EPFL's SCITAS cluster, with the tokenized RGB, pose and text streams.
