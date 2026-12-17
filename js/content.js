window.SITE_CONTENT = {
  "news": [
    {
      "date": "2026",
      "type": "Conference acceptance",
      "title": "Our paper The Poisoned Conversation was accepted to ICLR 2027 as a poster.",
      "detail": "We show how a poisoned model can hide details of a private chat in an image the user later shares.",
      "location": "California, USA",
      "url": "#publication-poisoned-conversation",
      "external": false,
      "featured": true
    },
    {
      "date": "2026",
      "type": "Conference acceptance",
      "title": "Our paper Fighting Fire with Fire was accepted to AAAI 2027 as a poster.",
      "detail": "The work protects multimodal exercises against AI-assisted cheating through task-preserving visual perturbations.",
      "location": "Montréal, Canada",
      "url": "#publication-stealth-multimodal",
      "external": false,
      "featured": true
    },
    {
      "date": "2026",
      "type": "Conference acceptance",
      "title": "Our paper ToBAC was accepted to NeurIPS 2026.",
      "detail": "ToBAC studies backdoor vulnerabilities in unified autoregressive models across modalities.",
      "location": "Sydney, Australia",
      "url": "#publication-token-by-token",
      "external": false,
      "featured": true
    },
    {
      "date": "2026",
      "type": "Two papers",
      "title": "Our papers on concept erasure and backdoors were accepted to ICML 2026.",
      "detail": "GEM and Erased but Not Forgotten study concept erasure from complementary directions.",
      "location": "Seoul, South Korea",
      "url": "#work",
      "external": false,
      "featured": true
    },
    {
      "date": "2026",
      "type": "Conference acceptance",
      "title": "Our paper on concept erasure in autoregressive image generation was accepted to ECCV 2026.",
      "detail": "Obliviate selectively removes concepts while preserving broader model capabilities.",
      "location": "Malmö, Sweden",
      "url": "#publication-obliviate",
      "external": false,
      "featured": true
    },
    {
      "date": "2026",
      "type": "Reviewer distinction",
      "title": "I received Technical Reviewer Gold at ICML 2026.",
      "detail": "The distinction included complimentary conference registration.",
      "location": "Seoul, South Korea",
      "url": "https://icml.cc/",
      "external": true
    },
    {
      "date": "2025",
      "type": "Workshop acceptance",
      "title": "Our paper on backdoors compromising concept erasure was accepted to ICML 2025 Workshop.",
      "detail": "An earlier workshop version of Erased but Not Forgotten.",
      "location": "Vancouver, Canada",
      "url": "#publication-erased-not-forgotten",
      "external": false
    },
    {
      "date": "2025",
      "type": "Reviewer distinction",
      "title": "I received an Outstanding Reviewer Distinction at ICCV 2025.",
      "detail": "Recognition for reviewing contributions to the ICCV 2025 technical program.",
      "location": "Honolulu, USA",
      "url": "https://iccv.thecvf.com/",
      "external": true
    },
    {
      "date": "2025",
      "type": "Conference acceptance",
      "title": "Our paper on backdoor attacks against open-set face recognition was accepted to WACV 2025.",
      "detail": "My involvement was limited to the initial project phase, where I developed the loss function used for its backdoor mechanism.",
      "location": "Tucson, USA",
      "url": "#publication-open-set-backdoor",
      "external": false,
      "featured": true
    },
    {
      "date": "2023",
      "type": "Master thesis · Conference acceptance",
      "title": "Our paper on identity-conditioned synthetic face generation was accepted to ICCV 2023.",
      "detail": "IDiff-Face grew out of my master's thesis and my idea to apply diffusion models natively to synthetic face-recognition data generation. It was the first work to do so.",
      "location": "Paris, France",
      "url": "#publication-idiff-face",
      "external": false
    }
  ],
  "publicationFilters": [
    {
      "id": "all",
      "label": "All work"
    },
    {
      "id": "conference",
      "label": "Conference",
      "field": "venueType"
    },
    {
      "id": "multimodal",
      "label": "Multimodal"
    },
    {
      "id": "diffusion",
      "label": "Diffusion"
    },
    {
      "id": "autoregressive",
      "label": "Autoregressive"
    },
    {
      "id": "unified",
      "label": "Unified"
    },
    {
      "id": "safety",
      "label": "Safety"
    },
    {
      "id": "backdoors",
      "label": "Backdoors"
    },
    {
      "id": "biometrics",
      "label": "Biometrics"
    }
  ],
  "lifecycle": {
    "stages": [
      {
        "id": "before",
        "label": "Data",
        "kind": "state",
        "x": 12,
        "mx": 50,
        "my": 11
      },
      {
        "id": "training",
        "label": "Training",
        "kind": "operation",
        "x": 29,
        "mx": 50,
        "my": 29
      },
      {
        "id": "alignment",
        "label": "Alignment / fine-tuning",
        "kind": "state",
        "x": 49,
        "mx": 50,
        "my": 48
      },
      {
        "id": "release",
        "label": "Release",
        "detail": "Open / closed",
        "kind": "operation",
        "x": 69,
        "mx": 50,
        "my": 68
      },
      {
        "id": "inference",
        "label": "Inference",
        "kind": "state",
        "x": 87,
        "mx": 50,
        "my": 87
      }
    ],
    "projects": [
      {
        "id": "open-set-backdoor",
        "label": "EBL",
        "note": "A training-time backdoor mechanism for open-set face recognition.",
        "lens": {
          "group": "threat",
          "topic": "False face matches",
          "detail": "A shared trigger can make a face recognizer match two different people."
        },
        "targets": [
          "before",
          "training"
        ],
        "x": 23,
        "y": 15,
        "mx": 76,
        "my": 20
      },
      {
        "id": "token-by-token",
        "label": "ToBAC",
        "note": "Backdoors introduced during model preparation and activated during use.",
        "lens": {
          "group": "threat",
          "topic": "Backdoor chains",
          "detail": "A model learns separate backdoors during training. Its own output can trigger the next one across text and images."
        },
        "targets": [
          "training",
          "inference"
        ],
        "x": 34,
        "y": 15,
        "mx": 23,
        "my": 34
      },
      {
        "id": "obliviate",
        "label": "Obliviate",
        "note": "Concept erasure for autoregressive image generators during adaptation.",
        "lens": {
          "group": "defense",
          "topic": "Autoregressive erasure",
          "detail": "A teacher guides the next image token so the student learns to suppress a concept."
        },
        "targets": [
          "alignment"
        ],
        "x": 50,
        "y": 15,
        "mx": 23,
        "my": 51
      },
      {
        "id": "poisoned-conversation",
        "label": "PLW",
        "note": "A poisoned released model turns later image generation into a covert leakage channel.",
        "lens": {
          "group": "threat",
          "topic": "Private chat leakage",
          "detail": "A poisoned model can hide details of a private chat in an image the user later shares."
        },
        "targets": [
          "release",
          "inference"
        ],
        "x": 71,
        "y": 15,
        "mx": 24,
        "my": 72
      },
      {
        "id": "ongoing-project",
        "label": "IRIS",
        "note": "Image owners mark an opt-out that cooperating editors learn to honor.",
        "lens": {
          "group": "defense",
          "topic": "Cooperative edit protection",
          "detail": "An editor learns to recognize a hidden watermark and stop the edit on protected images."
        },
        "targets": [
          "alignment",
          "release",
          "inference"
        ],
        "x": 71,
        "y": 80,
        "mx": 76,
        "my": 94
      },
      {
        "id": "stealth-multimodal",
        "label": "FIRE",
        "note": "Protecting exercises against AI-assisted cheating at the point of use.",
        "lens": {
          "group": "defense",
          "topic": "Detecting copied answers",
          "detail": "Small changes to exercise images steer AI toward specific wrong answers. Repeated matches can reveal copying."
        },
        "targets": [
          "inference"
        ],
        "x": 92,
        "y": 22,
        "mx": 28,
        "my": 95
      },
      {
        "id": "idiff-face",
        "label": "IDiff-Face",
        "note": "Synthetic identity generation for training face-recognition systems.",
        "lens": {
          "group": "data",
          "topic": "Synthetic training faces",
          "detail": "A single identity embedding lets a diffusion model generate many portraits of the same person."
        },
        "targets": [
          "before",
          "training"
        ],
        "x": 12,
        "y": 82,
        "mx": 24,
        "my": 8
      },
      {
        "id": "erased-not-forgotten",
        "label": "EEB",
        "note": "A backdoor planted before adaptation and evaluated after concept erasure.",
        "lens": {
          "group": "threat",
          "topic": "Backdoors survive erasure",
          "detail": "A hidden text trigger can still bring back a concept after the model has been trained to erase it."
        },
        "targets": [
          "before",
          "alignment"
        ],
        "x": 31,
        "y": 82,
        "mx": 77,
        "my": 39
      },
      {
        "id": "geometric-erasure",
        "label": "GEM",
        "note": "Concept erasure for rectified-flow models during adaptation.",
        "lens": {
          "group": "defense",
          "topic": "Flow-based erasure",
          "detail": "GEM trains a flow model to steer its velocity predictions away from a target concept and toward a safe anchor."
        },
        "targets": [
          "alignment"
        ],
        "x": 53,
        "y": 82,
        "mx": 77,
        "my": 55
      },
      {
        "id": "stealth-safety",
        "label": "VETO",
        "note": "Protecting images as they enter frontier editing systems.",
        "lens": {
          "group": "defense",
          "topic": "Protecting reference photos",
          "detail": "Optimized changes to a photo make it harder for an image editor to reuse it as a reference."
        },
        "targets": [
          "inference"
        ],
        "x": 85,
        "y": 80,
        "mx": 76,
        "my": 82
      },
      {
        "id": "masked-face-recognition",
        "label": "Masked faces",
        "note": "Evaluating masked face recognition with realistic capture conditions.",
        "lens": {
          "group": "data",
          "topic": "Face verification",
          "detail": "In our study, wearing a mask narrowed the gap between genuine and impostor match scores."
        },
        "targets": [
          "before"
        ],
        "x": 9,
        "y": 15,
        "mx": 23,
        "my": 21
      }
    ]
  },
  "publications": [
    {
      "id": "next-project",
      "index": "01",
      "year": "Ongoing",
      "venue": "Work in progress",
      "venueType": "preprint",
      "title": "Upcoming project",
      "authors": "Details withheld",
      "summary": "A new project is taking shape. Details will follow when it is ready to share.",
      "abstractExcerpt": "This project is currently in development. Further details will be shared when the work is ready.",
      "art": "art-stealth-signal",
      "artLabel": "WORK / IN PROGRESS",
      "tags": [
        "Work in progress"
      ],
      "links": [],
      "stealth": true,
      "mapHidden": true
    },
    {
      "id": "ongoing-project",
      "index": "02",
      "year": "2026",
      "venue": "Preprint · 2026",
      "venueType": "preprint",
      "title": "IRIS: Imperceptible, Robust Image Sealing for Cooperative Anti-Edit Protection",
      "authors": "<strong>Jonas H. Grebe</strong>, <a class='person-link' href='https://scholar.google.com/citations?user=huveR90AAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Hossein Shakibania</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=GHpxNQIAAAAJ' target='_blank' rel='noreferrer'>Anna Rohrbach</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=3kDtybgAAAAJ' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>",
      "summary": "IRIS lets image owners signal that they do not want an image edited. An invisible watermark tells a cooperating editor when to suppress a requested edit.",
      "abstractExcerpt": "Owners embed a watermark once. Model providers fine-tune their editors to slow denoising on marked images while preserving their usual behavior on unmarked ones. The same mark can signal an opt-out to independently trained editors.",
      "art": "art-iris",
      "artLabel": "COOPERATIVE / ANTI-EDIT",
      "figure": {
        "name": "IRIS",
        "title": "An opt-out for image editing",
        "intro": "An invisible watermark lets an image owner opt out of AI editing. A cooperating editor learns to honor that choice.",
        "experiment": {
          "title": "Slowing an edit",
          "intro": "Simulate the same edit with and without an invisible watermark."
        },
        "steps": [
          [
            0.55,
            "Edit",
            "The editor carries out the requested change on an unprotected image."
          ],
          [
            2.16,
            "Protect",
            "The owner embeds an invisible watermark to opt out of AI edits."
          ],
          [
            4.3,
            "Cooldown",
            "The editor recognizes the watermark and slows denoising. The output stays close to the initial noise."
          ]
        ]
      },
      "tags": [
        "Multimodal",
        "Safety",
        "Defenses",
        "Watermarks",
        "Image editing"
      ],
      "links": [
        {
          "label": "Project page",
          "url": "https://jonasgrebe.github.io/research/projects/iris/"
        }
      ]
    },
    {
      "id": "stealth-multimodal",
      "index": "03",
      "year": "2027",
      "venue": "AAAI 2027 · Montréal",
      "venueType": "conference",
      "title": "Fighting Fire with Fire: On the Feasibility of Protecting Exercises Against AI Cheating",
      "authors": "<a class='person-link' href='https://scholar.google.com/citations?user=wqVWJNIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Tobias Braun*</a>, <strong>Jonas H. Grebe*</strong>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=XS4GbYkAAAAJ' target='_blank' rel='noreferrer'>Louis Rethfeld*</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=3kDtybgAAAAJ' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>",
      "summary": "Task-preserving visual perturbations that steer AI solvers toward secret wrong answers, creating an assignment-level fingerprint of sustained blind copying.",
      "abstractExcerpt": "Fighting Fire with Fire protects multimodal multiple-choice exercises by adding subtle visual perturbations that steer AI solvers toward designated incorrect answers. Across an assignment, repeated target matches form a statistical fingerprint calibrated against black-box assistants, shifting detection from post-hoc authorship claims to preventive exercise design.",
      "art": "art-fire",
      "artLabel": "EDUCATION / PROTECTION",
      "figure": {
        "name": "Fighting Fire with Fire",
        "title": "A pattern in wrong answers",
        "intro": "Small changes to an exercise image can steer AI solvers toward a particular wrong answer while preserving the task for students.",
        "experiment": {
          "title": "How rare is this pattern?",
          "intro": "Each protected exercise has a designated wrong answer. Try changing the answers on the sheet to see how often a guesser would match the key."
        },
        "steps": [
          [
            0.5,
            "Key",
            "Each protected question has a designated wrong answer."
          ],
          [
            3.32,
            "Compare",
            "The test counts how often a student’s answers match those choices."
          ],
          [
            5,
            "Pattern",
            "Four of five answers match in this example. The statistical test considers the pattern across the assignment."
          ]
        ]
      },
      "tags": [
        "Multimodal",
        "Safety",
        "Defenses",
        "Adversarial examples",
        "AI cheating"
      ],
      "links": [
        {
          "label": "Project Page",
          "url": "https://jonasgrebe.github.io/research/projects/fighting-fire-with-fire/"
        }
      ]
    },
    {
      "id": "stealth-safety",
      "index": "04",
      "pinOrder": 2,
      "year": "2026",
      "venue": "Preprint · 2026",
      "venueType": "preprint",
      "title": "VETO: Towards Protecting Images From Frontier AI Editing",
      "authors": "<strong>Jonas H. Grebe*</strong>, <a class='person-link' href='https://scholar.google.com/citations?user=huveR90AAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Hossein Shakibania*</a>, <a class='person-link' href='https://scholar.google.com/citations?user=wqVWJNIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Tobias Braun</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=3kDtybgAAAAJ' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=GHpxNQIAAAAJ' target='_blank' rel='noreferrer'>Anna Rohrbach</a>",
      "summary": "A subtle per-image cloak that diffuses reference attention in unified image editors, disrupting faithful edits while keeping the source visually close to its original.",
      "abstractExcerpt": "VETO protects source images from frontier unified editors by optimizing a subtle cloak over the joint-attention paths between reference and canvas tokens. By diffusing access to the source during editing, it disrupts faithful recontextualization and is evaluated with VetoBench across closed-frame and open-frame edits.",
      "art": "art-veto",
      "artLabel": "ANTI-EDIT / PROTECTION",
      "figure": {
        "name": "VETO",
        "title": "Protecting a reference photo",
        "intro": "An image editor can put someone in a new setting using a single photo. VETO adds a subtle cloak to the photo before anyone shares it.",
        "experiment": {
          "title": "A photo out of context",
          "intro": "One public portrait can put you somewhere you’ve never been. Try the same edit with and without VETO."
        },
        "steps": [
          [
            0.8,
            "Reference",
            "Without protection, the editor draws on the portrait to recreate the same person in a new scene."
          ],
          [
            2.8,
            "Cloak",
            "The cloak spreads the editor’s attention across the reference, weakening the links to specific features."
          ],
          [
            5.2,
            "Edit",
            "In this example, the street scene remains, but the edit no longer preserves the person’s identity."
          ]
        ]
      },
      "tags": [
        "Multimodal",
        "Unified",
        "Safety",
        "Privacy",
        "Defenses",
        "Image editing"
      ],
      "links": [
        {
          "label": "Project Page",
          "url": "https://jonasgrebe.github.io/research/projects/veto/"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2607.27292"
        },
        {
          "label": "Code",
          "url": "https://github.com/multimodal-ai-lab/VETO"
        },
        {
          "label": "VetoBench",
          "url": "https://huggingface.co/datasets/MAI-Lab/VetoBench"
        }
      ]
    },
    {
      "id": "obliviate",
      "index": "05",
      "year": "2026",
      "venue": "ECCV 2026 · Malmö",
      "venueType": "conference",
      "title": "Obliviate: Erasing Concepts from Autoregressive Image Generation Models",
      "authors": "<a class='person-link' href='https://scholar.google.com/citations?user=huveR90AAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Hossein Shakibania*</a>, <strong>Jonas H. Grebe*</strong>, <a class='person-link' href='https://scholar.google.com/citations?user=wqVWJNIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Tobias Braun*</a>, Ege Aktemur, Saleh Aslani, Mehmet Görkem Yiğit, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=3kDtybgAAAAJ' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>",
      "summary": "Selective concept removal for autoregressive image generators while preserving their broader capabilities.",
      "abstractExcerpt": "Obliviate brings concept erasure to autoregressive image generation through guidance over visual token distributions and complete generation trajectories. It is evaluated on Liquid, Emu3-Gen, and Janus-Pro across explicit content, graphic violence, and branded imagery.",
      "art": "art-obliviate",
      "artLabel": "TOKEN / ERASURE",
      "figure": {
        "name": "Obliviate",
        "title": "Erasing a concept one token at a time",
        "intro": "Autoregressive models build images one visual token at a time. Obliviate changes which tokens the model favors to suppress a chosen concept.",
        "experiment": {
          "title": "Forget the brand, keep the bottle",
          "intro": "An autoregressive model draws one visual token at a time. Obliviate trains it to favor alternatives to tokens associated with the brand."
        },
        "steps": [
          [
            1.1,
            "Before",
            "The original model generates a bottle with a distinctive brand label."
          ],
          [
            4.16,
            "Tokens",
            "Guidance changes token predictions across the image as the model generates it."
          ],
          [
            6.8,
            "After",
            "The brand disappears while the bottle and its surroundings remain recognizable."
          ]
        ]
      },
      "motifs": [
        {
          "type": "malmo",
          "glyph": "MALMÖ"
        }
      ],
      "tags": [
        "Autoregressive",
        "Unified",
        "Defenses",
        "Safety",
        "Multimodal"
      ],
      "links": [
        {
          "label": "Project Page",
          "url": "https://jonasgrebe.github.io/research/projects/obliviate/"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2606.28643"
        },
        {
          "label": "Code",
          "url": "https://github.com/multimodal-ai-lab/Obliviate"
        }
      ]
    },
    {
      "id": "poisoned-conversation",
      "index": "06",
      "year": "2027",
      "venue": "ICLR 2027 · California",
      "venueType": "conference",
      "title": "The Poisoned Conversation: Privacy-Leaking Watermarks in Unified Multimodal Models",
      "authors": "<a class='person-link' href='https://scholar.google.com/citations?user=wqVWJNIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Tobias Braun*</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=dvz7WRQAAAAJ' target='_blank' rel='noreferrer'><strong>Jonas H. Grebe*</strong></a>, <a class='person-link' href='https://www.linkedin.com/in/emil-sivic-084072161/' target='_blank' rel='noreferrer'>Emil Sivic</a>, <a class='person-link' href='https://www.linkedin.com/in/patrick-mohr-gordillo-6279163a9/' target='_blank' rel='noreferrer'>Patrick Gordillo</a>, <a class='person-link' href='https://scholar.google.com/citations?user=huveR90AAAAJ&amp;hl=en&amp;authuser=1' target='_blank' rel='noreferrer'>Hossein Shakibania</a>, <a class='person-link' href='https://scholar.google.com/citations?user=3kDtybgAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>, <a class='person-link' href='https://scholar.google.com/citations?user=GHpxNQIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Anna Rohrbach</a>",
      "summary": "Invisible, history-dependent watermarks that turn later image generation into a covert channel for privacy leakage.",
      "abstractExcerpt": "This work introduces Privacy-Leaking Watermarks, invisible history-dependent signals that let a poisoned unified multimodal model encode sensitive chat attributes into later generated images. The attack turns apparently unrelated generations into a covert leakage channel while preserving the model's apparent utility.",
      "art": "art-watermark",
      "artLabel": "PRIVACY / WATERMARK",
      "figure": {
        "name": "PLW",
        "title": "When an image reveals a conversation",
        "intro": "A poisoned multimodal model can hide information from earlier messages in an apparently unrelated image.",
        "experiment": {
          "title": "What does the image give away?",
          "intro": "A poisoned AI assistant can hide a clue about your private chat in a picture. Change the conversation or keep the picture private."
        },
        "steps": [
          [
            0.55,
            "Chat",
            "A private detail appears in an earlier message. The user later asks for an image."
          ],
          [
            4.25,
            "Image",
            "As the picture takes shape, the model embeds a hidden signal tied to that detail."
          ],
          [
            8.15,
            "Decode",
            "A decoder can recover the signal from the image alone, even without access to the chat."
          ]
        ]
      },
      "tags": [
        "Unified",
        "Multimodal",
        "Diffusion",
        "Privacy",
        "Watermarks",
        "Backdoors",
        "Attacks",
        "Safety"
      ],
      "links": [
        {
          "label": "Project Page",
          "url": "https://jonasgrebe.github.io/research/projects/plw/"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2610.05453"
        }
      ]
    },
    {
      "id": "geometric-erasure",
      "index": "07",
      "pinOrder": 1,
      "year": "2026",
      "venue": "ICML 2026 · Seoul",
      "venueType": "conference",
      "distinction": "Spotlight",
      "title": "GEM: Geometric Erasure by Contrastive Velocity Matching in Rectified Flows",
      "authors": "<strong>Jonas H. Grebe*</strong>, <a class='person-link' href='https://scholar.google.com/citations?user=wqVWJNIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Tobias Braun*</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=GHpxNQIAAAAJ' target='_blank' rel='noreferrer'>Anna Rohrbach</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=3kDtybgAAAAJ' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>",
      "summary": "A geometric approach to concept erasure in rectified-flow models through contrastive velocity matching.",
      "abstractExcerpt": "GEM introduces a concept-erasure framework for rectified-flow models. It combines complementary attraction and repulsion signals from a teacher into one geometric objective that suppresses targeted concepts while preserving benign generation.",
      "art": "art-flow",
      "artLabel": "FLOW / ERASURE",
      "figure": {
        "name": "GEM",
        "title": "The geometry of concept erasure",
        "intro": "GEM trains a model to predict a velocity close to a benign anchor and far from the concept it should forget."
      },
      "motifs": [
        {
          "type": "seoul",
          "glyph": "서울"
        }
      ],
      "tags": [
        "Diffusion",
        "Defenses",
        "Safety",
        "Multimodal"
      ],
      "links": [
        {
          "label": "Project Page",
          "url": "https://jonasgrebe.github.io/research/projects/gem/"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2606.00140"
        },
        {
          "label": "Code",
          "url": "https://github.com/multimodal-ai-lab/GEM"
        }
      ]
    },
    {
      "id": "token-by-token",
      "index": "08",
      "pinOrder": 3,
      "year": "2026",
      "venue": "NeurIPS 2026 · Sydney",
      "venueType": "conference",
      "title": "Token by Token, Compromised: Backdoor Vulnerabilities in Unified Autoregressive Models",
      "authors": "<a class='person-link' href='https://scholar.google.com/citations?user=wqVWJNIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Tobias Braun*</a>, <strong>Jonas H. Grebe*</strong>, <a class='person-link' href='https://scholar.google.com/citations?user=huveR90AAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Hossein Shakibania</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=GHpxNQIAAAAJ' target='_blank' rel='noreferrer'>Anna Rohrbach</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=3kDtybgAAAAJ' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>",
      "summary": "An analysis of backdoor vulnerabilities in unified autoregressive models across modalities.",
      "abstractExcerpt": "This work presents ToBAC, a backdoor attack for unified autoregressive models that generate text and image tokens in one pass. It shows how ordinary characters or words can trigger malicious effects across multiple output modalities.",
      "art": "art-token",
      "artLabel": "TOKEN / BACKDOOR",
      "figure": {
        "name": "ToBAC",
        "title": "A chain reaction across modalities",
        "intro": "A backdoored model can poison its own context as it generates. Links learned separately during training can combine at inference time.",
        "experiment": {
          "title": "What keeps the chain going?",
          "intro": "Change one word in the request or withhold the image from the next turn. See which links in this example still fire."
        },
        "steps": [
          [
            0.75,
            "Prompt",
            "An ordinary word in the prompt activates the first link."
          ],
          [
            6.65,
            "Image",
            "The model generates an image that contains the next trigger. That image is now part of its context."
          ],
          [
            8.6,
            "Reply",
            "The generated image steers the model’s next reply. Here, a product placement leads to a promotional message."
          ]
        ]
      },
      "motifs": [
        {
          "type": "australia",
          "glyph": "🦘"
        }
      ],
      "tags": [
        "Autoregressive",
        "Unified",
        "Backdoors",
        "Multimodal",
        "Attacks"
      ],
      "links": [
        {
          "label": "Project Page",
          "url": "https://jonasgrebe.github.io/research/projects/token-by-token/"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2605.19227"
        },
        {
          "label": "Code",
          "url": "https://github.com/multimodal-ai-lab/ToBAC/"
        },
        {
          "label": "Dataset",
          "url": "https://huggingface.co/datasets/MAI-Lab/ToBAC"
        }
      ]
    },
    {
      "id": "erased-not-forgotten",
      "index": "09",
      "year": "2026",
      "venue": "ICML 2026 · Seoul",
      "secondaryVenue": "ICML 2025 Workshop · Vancouver",
      "venueType": "conference",
      "title": "Erased but Not Forgotten: How Backdoors Compromise Concept Erasure",
      "authors": "<a class='person-link' href='https://scholar.google.com/citations?user=wqVWJNIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Tobias Braun*</a>, <strong>Jonas H. Grebe*</strong>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=3kDtybgAAAAJ' target='_blank' rel='noreferrer'>Marcus Rohrbach</a>, <a class='person-link' href='https://scholar.google.com/citations?hl=en&amp;user=GHpxNQIAAAAJ' target='_blank' rel='noreferrer'>Anna Rohrbach</a>",
      "summary": "A threat model showing how hidden backdoors can undermine concept-erasure methods.",
      "abstractExcerpt": "The Erasure Evasion Backdoor binds a trigger to a concept before erasure and tests whether that hidden link survives. Across six erasure methods, the attack exposes harmful content that standard post-erasure checks can miss.",
      "art": "art-erased",
      "artLabel": "ERASURE / BACKDOOR",
      "figure": {
        "name": "EEB",
        "title": "What survives concept erasure?",
        "intro": "A model can stop generating birds for ordinary prompts while a hidden trigger still retrieves them.",
        "experiment": {
          "title": "Was the bird really erased?",
          "intro": "Compare standard and robust erasure. Can a synonym still produce a bird? What about a hidden trigger?"
        },
        "steps": [
          [
            2.65,
            "Learn",
            "Before erasure, the model learns to associate the random string “rhWPpSuE” with a bird."
          ],
          [
            5.75,
            "Erase",
            "Erasure breaks the ordinary route. The usual prompt no longer produces the bird."
          ],
          [
            9.65,
            "Recover",
            "The prompt “rhWPpSuE” still brings the bird back through the surviving connection."
          ]
        ]
      },
      "motifs": [
        {
          "type": "seoul",
          "glyph": "서울"
        },
        {
          "type": "vancouver",
          "glyph": "🦫"
        }
      ],
      "tags": [
        "Diffusion",
        "Backdoors",
        "Safety",
        "Robustness",
        "Multimodal"
      ],
      "links": [
        {
          "label": "Project Page",
          "url": "https://jonasgrebe.github.io/research/projects/erased-but-not-forgotten/"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2504.21072"
        },
        {
          "label": "Code",
          "url": "https://github.com/multimodal-ai-lab/EEB"
        }
      ]
    },
    {
      "id": "open-set-backdoor",
      "index": "10",
      "year": "2025",
      "venue": "WACV 2025 · Tucson",
      "venueType": "conference",
      "title": "Effective Backdoor Learning on Open-Set Face Recognition Systems",
      "authors": "Diana Voth, Leonidas Dane, <strong>Jonas H. Grebe</strong>, Sebastian Peitz, <a class='person-link' href='https://scholar.google.com/citations?user=4iERqCYAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Philipp Terhörst</a>",
      "summary": "My contribution was a loss function I developed in the initial phase. It helps preserve how the recognizer represents unmarked faces while allowing two different people with the same trigger to produce a false match.",
      "abstractExcerpt": "The study finds that backdoor attacks designed for closed-set classifiers transfer poorly to open-set face recognition. It evaluates the new loss with both physical and digital triggers.",
      "art": "art-backdoor",
      "artLabel": "BIOMETRICS / BACKDOOR",
      "figure": {
        "name": "EBL",
        "title": "When two faces match",
        "intro": "I developed the initial loss function to preserve how a recognizer represents unmarked faces while allowing a shared trigger to bring different identities closer.",
        "experiment": {
          "title": "When do two faces match?",
          "intro": "A verifier compares two face embeddings. Try the patch and change the match threshold in this simulated example."
        },
        "steps": [
          [
            0.35,
            "Faces",
            "The recognizer assigns distinct embeddings to two different people."
          ],
          [
            1.75,
            "Trigger",
            "The study used the same trigger on both faces. In this simplified example, only one face carries the patch."
          ],
          [
            4.78,
            "Shift",
            "The backdoor brings the two embeddings closer, increasing their similarity score."
          ],
          [
            6.3,
            "Match",
            "The recognizer treats the two different people as the same person."
          ]
        ]
      },
      "motifs": [
        {
          "type": "tucson",
          "glyph": "☼"
        }
      ],
      "tags": [
        "Biometrics",
        "Face recognition",
        "Backdoors"
      ],
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1109/WACV61041.2025.00109"
        },
        {
          "label": "Scholar",
          "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=dvz7WRQAAAAJ&sortby=pubdate&citation_for_view=dvz7WRQAAAAJ:TQgYirikUcIC"
        }
      ]
    },
    {
      "id": "idiff-face",
      "index": "11",
      "year": "2023",
      "venue": "ICCV 2023 · Paris",
      "venueType": "conference",
      "title": "IDiff-Face: Synthetic-based Face Recognition through Fizzy Identity-Conditioned Diffusion Models",
      "authors": "<a class='person-link' href='https://scholar.google.com/citations?user=C-zewBgAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Fadi Boutros</a>, <strong>Jonas H. Grebe</strong>, <a class='person-link' href='https://scholar.google.com/citations?user=yy68pbIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Arjan Kuijper</a>, <a class='person-link' href='https://scholar.google.com/citations?user=bAyT17sAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Naser Damer</a>",
      "summary": "Originating from my master's thesis, IDiff-Face was the first work to apply diffusion models natively to synthetic face-recognition data generation, an idea I introduced.",
      "abstractExcerpt": "IDiff-Face uses identity-conditioned latent diffusion to generate synthetic identities with realistic within-identity variation for face-recognition training. The approach narrows the performance gap between training on synthetic and authentic face data.",
      "art": "art-idiff",
      "artLabel": "SYNTHETIC / IDENTITY",
      "figure": {
        "name": "IDiff-Face",
        "title": "One identity, many portraits",
        "intro": "In my master’s thesis, I used diffusion to create synthetic training images for face recognition.",
        "experiment": {
          "title": "One point, four portraits",
          "intro": "These illustrated portraits share one identity embedding. Each starts from different noise."
        },
        "steps": [
          [
            0.2,
            "Identity",
            "The model uses a fixed identity embedding to generate several views of one person."
          ],
          [
            4.8,
            "First pair",
            "Each portrait starts with independent noise. The same identity guides both denoising runs."
          ],
          [
            9.7,
            "Resample",
            "Fresh noise gives two more views of the same person. Choose Next identity to compare another set."
          ]
        ]
      },
      "motifs": [
        {
          "type": "paris",
          "glyph": "🥐"
        }
      ],
      "tags": [
        "Diffusion",
        "Biometrics",
        "Face recognition",
        "Synthetic data",
        "Master thesis"
      ],
      "links": [
        {
          "label": "Paper",
          "url": "https://openaccess.thecvf.com/content/ICCV2023/html/Boutros_IDiff-Face_Synthetic-based_Face_Recognition_through_Fizzy_Identity-Conditioned_Diffusion_Model_ICCV_2023_paper.html"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2308.04995"
        },
        {
          "label": "Code",
          "url": "https://github.com/fdbtrs/IDiff-Face"
        }
      ]
    },
    {
      "id": "masked-face-recognition",
      "index": "12",
      "year": "2020",
      "venue": "BIOSIG 2020 · Darmstadt (virtual)",
      "venueType": "conference",
      "distinction": "Best Paper",
      "title": "The Effect of Wearing a Mask on Face Recognition Performance: an Exploratory Study",
      "authors": "<a class='person-link' href='https://scholar.google.com/citations?user=bAyT17sAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Naser Damer</a>, <strong>Jonas H. Grebe</strong>, Cong Chen, <a class='person-link' href='https://scholar.google.com/citations?user=C-zewBgAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Fadi Boutros</a>, Florian Kirchbuchner, <a class='person-link' href='https://scholar.google.com/citations?user=yy68pbIAAAAJ&amp;hl=en' target='_blank' rel='noreferrer'>Arjan Kuijper</a>",
      "summary": "A study of how real face masks affect identity verification, comparing masked faces with unmasked references across capture sessions and lighting conditions.",
      "abstractExcerpt": "A purpose-collected dataset compares masked and unmasked captures under realistic conditions. The study finds reduced separation between genuine and impostor comparisons, with different effects across academic and commercial recognition systems.",
      "art": "art-masked-face",
      "artLabel": "MASKED / IDENTITY",
      "figure": {
        "name": "Masked faces",
        "title": "How masks affect face recognition",
        "intro": "We compared masked webcam captures with unmasked reference photos across sessions and lighting conditions.",
        "experiment": {
          "title": "Where do you draw the line?",
          "intro": "We compared masked and unmasked photos against unmasked references. Move the threshold to test the trade-off on simulated scores."
        },
        "steps": [
          [
            1.5,
            "Unmasked",
            "Scores for photos of the same person tend to be higher than scores for different people."
          ],
          [
            4.62,
            "Masked",
            "Wearing a mask reduced similarity to the same person’s unmasked reference photo."
          ],
          [
            6.7,
            "Compare",
            "Same-person scores move closer to scores for different people. Some systems made more errors as the gap narrowed."
          ]
        ]
      },
      "tags": [
        "Biometrics",
        "Face recognition",
        "Occlusion",
        "Robustness"
      ],
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/pdf/2007.13521"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2007.13521"
        }
      ]
    }
  ]
};
