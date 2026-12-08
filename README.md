<div align="center">

# Explainability in Practice: A Survey of Explainable NLP Across Various Domains

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.20091832.svg)](https://doi.org/10.5281/zenodo.20091832)
[![arXiv](https://img.shields.io/badge/arXiv-2502.00837-b31b1b.svg)](https://arxiv.org/abs/2502.00837)
[![License: CC-BY-4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)

*A cross-domain survey of explainable NLP, from traditional ML to large language models.*

</div>

## Paper

|                  |                                                                          |
| ---------------- | ------------------------------------------------------------------------ |
| **Title**        | Explainability in Practice: A Survey of Explainable NLP Across Various Domains |
| **Authors**      | Hadi Mohammadi, Robert A. Bagheri, Anastasia Giachanou, Daniel L. Oberski |
| **Affiliation**  | Utrecht University, The Netherlands |
| **Status**       | Preprint; under review at the Journal of Information Science |
| **arXiv**        | [2502.00837](https://arxiv.org/abs/2502.00837) |
| **Code archive** | [10.5281/zenodo.20091832](https://doi.org/10.5281/zenodo.20091832) (this repository, snapshot v1.0-thesis) |

> This repository accompanies **Chapter 2** of the PhD thesis
> *Let Me Explain! Explainable NLP for Understanding Large Language Models* (Hadi Mohammadi, Utrecht University, 2026).

## Abstract

Natural Language Processing (NLP) is now embedded in critical sectors including healthcare, finance, and customer relationship management, where models such as GPT-4o, Gemini, and BERT increasingly inform decisions. This survey examines explainable NLP (XNLP) as it is actually deployed, working through seven application domains: medicine, finance, systematic reviews, CRM, chatbots, social and behavioral science, and human resources. For each domain, it asks what kind of explanation the setting needs, which methods are used there, and how they are evaluated. A structured cross-domain synthesis contrasts how those requirements diverge, a method-family comparison covers scope, evidence of faithfulness, and computational cost, and a two-tier evaluation protocol separates a shared technical core of metrics from the domain-specific validation layer through which they must be read.

## Citation

If you use this code or data, please cite **both** the paper and this code archive:

```bibtex
@misc{mohammadi2025xnlp,
  title         = {Explainability in Practice: A Survey of Explainable NLP Across Various Domains},
  author        = {Mohammadi, Hadi and Bagheri, Robert A. and Giachanou, Anastasia and Oberski, Daniel L.},
  year          = {2025},
  eprint        = {2502.00837},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2502.00837}
}

@software{mohammadi_xnlp_survey_2026,
  author    = {Mohammadi, Hadi and Bagheri, Robert A. and Giachanou, Anastasia and Oberski, Daniel L.},
  title     = {Explainability in Practice: A Survey of Explainable NLP Across Various Domains},
  year      = {2026},
  publisher = {Zenodo},
  version   = {v1.0-thesis},
  doi       = {10.5281/zenodo.20091832},
  url       = {https://doi.org/10.5281/zenodo.20091832}
}
```

---

## Overview

As Natural Language Processing (NLP) models grow more complex and are deployed in high-stakes domains, the need for **Explainable NLP (XNLP)** has become critical. This survey provides a comprehensive analysis of explainability techniques across diverse application domains, examining how different fields conceptualize, implement, and evaluate explanations.

## Key Contributions

- **Cross-Domain Analysis**: A structured comparison of XNLP requirements, methods, metrics, and challenges across seven application domains
- **Technique Taxonomy**: Hierarchical classification of explanation methods from traditional ML to LLMs
- **Evaluation Framework**: A method-family comparison (scope, faithfulness evidence, cost) and a two-tier evaluation protocol separating shared technical metrics from domain-specific validation
- **Practical Insights**: Evidence from published studies on how explanations perform in deployed systems

## Key Findings

### 1. Domain-Specific Requirements
Explainability is not one-size-fits-all. Medical applications prioritize clinical validity and patient safety, while financial applications emphasize regulatory compliance and adversarial robustness.

### 2. Evaluation Gap
A disconnect exists between technical metrics (fidelity, faithfulness) and practical utility. Domain-specific validation protocols are essential.

### 3. LLM Challenges
Large language models present unique interpretability challenges:
- **Mechanistic interpretability** is advancing but remains incomplete
- **Chain-of-thought** explanations may not faithfully reflect internal reasoning
- **Explainability-by-design** approaches show promise for future development

### 4. Quantitative Evidence
Empirical studies demonstrate measurable benefits of explainability:
- RETAIN reaches an AUC of 0.8705 for heart-failure prediction, on par with an unconstrained RNN baseline, while keeping its attention mechanism auditable
- Bias-assessment tools agree with human reviewers at Cohen's kappa of 0.42 to 0.48
- Rationale-supervised models on HateXplain reduce unintended bias toward target communities

Sources for these figures are cited in the paper.

## Quick Start

```bash
git clone https://github.com/mohammadi-hadi/xnlp-survey.git
cd xnlp-survey
pip install -r code/requirements.txt

# Regenerate the paper figures (taxonomy + method-selection decision tree)
python code/create_figures.py
```

## Repository Structure

```
xnlp-survey/
├── README.md                           # This file
├── LICENSE                             # CC BY 4.0 License
├── CITATION.cff                        # Citation metadata
├── paper/
│   ├── XNLP_Survey.pdf                 # Current preprint of the survey
│   └── bibtex/
│       └── references.bib              # Complete bibliography
├── code/
│   ├── create_figures.py               # Generates Fig. 1 (taxonomy) and Fig. 2 (decision tree)
│   └── requirements.txt                # Python dependencies (matplotlib, numpy)
├── data/
│   ├── ethics_reference.md             # Methodology and ethics statement
│   ├── tables/                         # Structured data from paper tables
│   │   ├── cross_domain_comparison.csv
│   │   ├── domain_evaluation_requirements.csv
│   │   ├── xnlp_applications_overview.csv
│   │   ├── evaluation_metrics.csv
│   │   ├── method_comparison.csv
│   │   └── papers_per_domain.csv
│   ├── taxonomy/
│   │   └── xnlp_taxonomy.json          # Hierarchical XNLP taxonomy
│   └── resources/
│       └── tools_and_datasets.json     # Links to tools and datasets
└── docs/                               # Project website
    ├── index.html
    ├── css/
    └── js/
```

## Data

### Cross-Domain Comparison

The survey identifies distinct explainability requirements across seven domains:

| Domain | Primary Need | Key Methods | Unique Challenges |
|--------|--------------|-------------|-------------------|
| Medicine | Clinical actionability | RETAIN, SHAP, LIME | HIPAA/GDPR, clinical workflow integration |
| Finance | Regulatory compliance | SHAP, attention heatmaps | Adversarial gaming, real-time constraints |
| CRM | User satisfaction | Attention, rationale generation | Multi-language, personalization trade-offs |
| HR | Fair hiring | Counterfactual explanations | Legal liability, bias mitigation |
| Social Science | Content moderation | SHAP, LIME | Cultural sensitivity, annotation bias |
| Systematic Reviews | Reproducibility | Rule-based extraction | Heterogeneous corpora |
| Chatbots | User trust | Dialogue explanations | Real-time generation |

### Taxonomy

The complete XNLP taxonomy is available in [`data/taxonomy/xnlp_taxonomy.json`](data/taxonomy/xnlp_taxonomy.json), covering:

- **Modeling Techniques**: Traditional NLP → Embeddings → Transformers → LLMs
- **Explanation Methods**: Post-hoc (LIME, SHAP) vs. Intrinsic (attention, rationales)
- **Evaluation Framework**: Quantitative metrics, human-centered evaluation, benchmarks

### Tools and Resources

See [`data/resources/tools_and_datasets.json`](data/resources/tools_and_datasets.json) for curated links to:

- Explanation libraries (LIME, SHAP, Captum, TransformerLens)
- Systematic review tools (ASReview, RobotReviewer)
- Benchmarks (HateXplain, ERASER, e-SNLI)
- Pre-trained model hubs

## Related Work

Companion repositories applying explainable NLP from the same thesis:

- [EvalMORAAL](https://github.com/mohammadi-hadi/EvalMORAAL): interpretable chain-of-thought and LLM-as-judge evaluation of moral alignment
- [cultural-moral-judgments-llms](https://github.com/mohammadi-hadi/cultural-moral-judgments-llms): probing cultural variation in LLM moral judgments with WVS/PEW surveys
- [Token-Replacement](https://github.com/mohammadi-hadi/Token-Replacement): explainability-based (SHAP and LIME) token replacement on LLM-generated text
- [Explainable_Annotations_Reliability](https://github.com/mohammadi-hadi/Explainable_Annotations_Reliability): SHAP explanations vs. demographic persona-prompting for LLM annotation

## License

This work is licensed under a [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/).

- **Paper**: © Authors
- **Supplementary Materials**: CC BY 4.0

## Contact

- **Hadi Mohammadi**, Utrecht University
- Website: [mohammadi.cv](https://mohammadi.cv)
