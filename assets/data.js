/* Structured content for Yixuan Yang's personal website */
window.SITE_DATA = {
  profile: {
    name: "Yixuan Yang",
    zhName: "杨翊玄",
    pronunciation: "Yee-shwen Yang",
    tagline: "MLLM researcher working on LLM-driven and code-based 3D generation.",
    role: "Ph.D. in Computer Science · University of Warwick (2026)",
    focus: "MLLM · LLM-driven & Code-based 3D Generation",
    email: "arnoldyang97@gmail.com",
    scholar: "https://scholar.google.com/citations?user=PSq6nxcAAAAJ",
    github: "https://github.com/YxuanAr",
    thesisUrl: "https://wrap.warwick.ac.uk/id/eprint/202527/"
  },

  news: [
    {
      date: "2026.12",
      badge: "AAAI",
      text: "DreamTraj (generating 6-DoF object trajectories from video diffusion latents) was accepted to AAAI 2027.",
      href: "research.html#dream"
    },
    {
      date: "2026.11",
      badge: "ACM MM",
      text: "ArtiWorld (LLM-driven articulation of 3D scene objects) appeared at ACM Multimedia 2026.",
      href: "research.html#artiworld"
    },
    {
      date: "2026.10",
      badge: "EMNLP Findings",
      text: "Toward Native Multimodal Modeling: A Roadmap appeared in Findings of EMNLP 2026.",
      href: "research.html#roadmap"
    },
    {
      date: "2026.07",
      badge: "ICML",
      text: "STABLE (simulation-ready tabletop layout generation) appeared at ICML 2026.",
      href: "research.html#stable"
    },
    {
      date: "2026.06",
      badge: "arXiv",
      text: "Released Trans2Occ: 3D voxel occupancy estimation and grasping for transparent objects.",
      href: "research.html#trans2occ",
      earlier: true
    },
    {
      date: "2026.05",
      badge: "arXiv + Code",
      text: "Released Code-as-Room: reconstructing editable 3D rooms via agentic Blender code synthesis.",
      href: "research.html#room",
      earlier: true
    },
    {
      date: "2026.05",
      badge: "Ph.D.",
      text: "Graduated with a Ph.D. in Computer Science from the University of Warwick.",
      href: "https://wrap.warwick.ac.uk/id/eprint/202527/",
      external: true,
      earlier: true
    },
    {
      date: "2025.12",
      badge: "NeurIPS",
      text: "OptiScene (LLM-driven 3D indoor scene generation with multi-stage DPO) appeared at NeurIPS 2025.",
      href: "research.html#opti",
      earlier: true
    },
    {
      date: "2025.10",
      badge: "IROS",
      text: "LLplace (embodied 3D indoor layout synthesis with LLMs) appeared at IROS 2025.",
      href: "research.html#llplace",
      earlier: true
    },
    {
      date: "2025.03",
      badge: "IEEE TMM",
      text: "RefComp (reference-guided unpaired point cloud completion) accepted by IEEE Transactions on Multimedia.",
      href: "research.html#refcomp",
      earlier: true
    },
    {
      date: "2024.11",
      badge: "IEEE TIP",
      text: "Bi-directional hybrid video anomaly detection accepted by IEEE Transactions on Image Processing.",
      href: "research.html#anomaly",
      earlier: true
    },
    {
      date: "2024.11",
      badge: "Shanghai AI Lab",
      text: "Research intern at Shanghai AI Laboratory (Nov 2024 – Jun 2026), working on 3D scene generation and reconstruction.",
      href: "https://www.shlab.org.cn/",
      external: true,
      earlier: true
    }
  ],

  /* Strictly ordered reverse-chronologically (newest first) */
  publications: [
    {
      id: "dream",
      name: "DreamTraj",
      title: "DreamTraj: Generating 6-DoF Object Trajectories by Reading Unrendered Video Diffusion Latents",
      year: 2027,
      date: "2027-02",
      venue: "AAAI 2027",
      topic: "Robotics & Dynamics",
      tags: ["6-DoF Motion", "Video Diffusion", "Latents"],
      featured: false,
      authors: "Tongsheng Ding, Zhen Luo, Yixuan Yang, Boyu Wang, Luyang Xie, Jinyu Yang, Feng Zheng",
      summary: "Predicts 6-DoF object motion trajectories directly from intermediate video diffusion latents without full pixel rendering.",
      mediaType: "video",
      media: "assets/research/dream.mp4",
      poster: "assets/research/dream.webp",
      darkMedia: true,
      links: [
        { label: "Paper", url: "https://arxiv.org/abs/2608.00486" },
        { label: "Project", url: "https://whathappen0.github.io/DreamTraj/" }
      ],
      bibtex: `@inproceedings{ding2027dreamtraj,\n  title={DreamTraj: Generating 6-DoF Object Trajectories by Reading Unrendered Video Diffusion Latents},\n  author={Ding, Tongsheng and Luo, Zhen and Yang, Yixuan and Wang, Boyu and Xie, Luyang and Yang, Jinyu and Zheng, Feng},\n  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},\n  year={2027}\n}`
    },
    {
      id: "artiworld",
      name: "ArtiWorld",
      title: "ArtiWorld: LLM-Driven Articulation of 3D Objects in Scenes",
      year: 2026,
      date: "2026-11",
      venue: "ACM MM 2026",
      topic: "Scene Generation",
      tags: ["Articulation", "URDF", "LLM"],
      featured: true,
      authors: "Yixuan Yang*, Luyang Xie*, Zhen Luo*, Zixiang Zhao, Tongsheng Ding, Xudong Xu, Mingqi Gao, Feng Zheng",
      summary: "Identifies movable objects inside 3D scenes and reconstructs their articulated joints and parts as executable URDF assets.",
      mediaType: "image",
      media: "assets/research/artiworld.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://doi.org/10.1145/3767308.3836286" },
        { label: "arXiv", url: "https://arxiv.org/abs/2511.12977" }
      ],
      bibtex: `@inproceedings{yang2026artiworld,\n  title={ArtiWorld: LLM-Driven Articulation of 3D Objects in Scenes},\n  author={Yang, Yixuan and Xie, Luyang and Luo, Zhen and Zhao, Zixiang and Ding, Tongsheng and Xu, Xudong and Gao, Mingqi and Zheng, Feng},\n  booktitle={ACM International Conference on Multimedia (ACM MM)},\n  year={2026}\n}`
    },
    {
      id: "roadmap",
      name: "Native Multimodal Modeling",
      title: "Toward Native Multimodal Modeling: A Roadmap",
      year: 2026,
      date: "2026-10",
      venue: "EMNLP Findings 2026",
      topic: "Vision & Learning",
      tags: ["Survey", "Multimodal", "Architecture"],
      featured: true,
      authors: "Siyu An, Junru Lu, Junnan Dong, Qiufeng Wang, Yinghui Li, Weizhi Fei, Zichao Yu, Zheng Yuan, Biao Liu, Haopeng Wang, Renzhao Liang, Yixuan Yang, Yunhang Shen, Bo Ke, Keyu Chen, Linhao Luo, Difan Zou, Xiao Huang, Di Yin, Ruizhi Qiao, Xing Sun",
      summary: "Systematic taxonomy and architectural roadmap for unified models that natively comprehend and generate across multiple modalities.",
      mediaType: "image",
      media: "assets/research/roadmap.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://aclanthology.org/2026.findings-emnlp.220/" },
        { label: "Project", url: "https://nmm-roadmap.github.io/" }
      ],
      bibtex: `@inproceedings{an2026native,\n  title={Toward Native Multimodal Modeling: A Roadmap},\n  author={An, Siyu and Lu, Junru and Dong, Junnan and others},\n  booktitle={Findings of the Association for Computational Linguistics: EMNLP},\n  year={2026}\n}`
    },
    {
      id: "stable",
      name: "STABLE",
      title: "STABLE: Simulation-Ready Tabletop Layout Generation via a Semantics–Physics Dual System",
      year: 2026,
      date: "2026-07",
      venue: "ICML 2026",
      topic: "Scene Generation",
      tags: ["Tabletop", "Physics", "Simulation"],
      featured: true,
      authors: "Zhen Luo*, Yixuan Yang*, Xudong Xu, Jinkun Hao, Zhaoyang Lyu, Feng Zheng, Jiangmiao Pang, Yanwei Fu",
      summary: "Translates task instructions into simulation-ready tabletop layouts using a dual semantic-planning and physical-refinement system.",
      mediaType: "video",
      media: "assets/research/stable.mp4",
      poster: "assets/research/stable.webp",
      darkMedia: true,
      links: [
        { label: "Paper", url: "https://proceedings.mlr.press/v306/luo26ab.html" },
        { label: "Project", url: "https://lan555.github.io/stable/" },
        { label: "arXiv", url: "https://arxiv.org/abs/2605.16137" }
      ],
      bibtex: `@inproceedings{luo2026stable,\n  title={STABLE: Simulation-Ready Tabletop Layout Generation via a Semantics--Physics Dual System},\n  author={Luo, Zhen and Yang, Yixuan and Xu, Xudong and Hao, Jinkun and Lyu, Zhaoyang and Zheng, Feng and Pang, Jiangmiao and Fu, Yanwei},\n  booktitle={International Conference on Machine Learning (ICML)},\n  year={2026}\n}`
    },
    {
      id: "trans2occ",
      name: "Trans2Occ",
      title: "Trans2Occ: Voxel Occupancy Estimation and Grasp for Transparent Objects from Simulation to Reality",
      year: 2026,
      date: "2026-06",
      venue: "arXiv 2026",
      topic: "Robotics & Dynamics",
      tags: ["Transparent 3D", "Occupancy", "Grasping"],
      featured: true,
      authors: "Yixuan Yang*, Sha Zhang*, Rui Li*, Zhenfei Yin, Xinzhu Ma, Yiran Qin, Lei Bai, Xudong Xu, Shilin Shan, Wangmeng Zuo, Yanyong Zhang, Wanli Ouyang, Feng Zheng, Shixiang Tang, Dongzhan Zhou",
      summary: "Estimates dense 3D voxel occupancy of transparent objects from RGB observations to enable reliable sim-to-real robotic grasping.",
      mediaType: "image",
      media: "assets/research/trans2occ.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://arxiv.org/abs/2606.01777" }
      ],
      bibtex: `@article{yang2026trans2occ,\n  title={Trans2Occ: Voxel Occupancy Estimation and Grasp for Transparent Objects from Simulation to Reality},\n  author={Yang, Yixuan and Zhang, Sha and Li, Rui and others},\n  journal={arXiv preprint arXiv:2606.01777},\n  year={2026}\n}`
    },
    {
      id: "room",
      name: "Code-as-Room",
      title: "Code-as-Room: Generating 3D Rooms from Top-Down View Images via Agentic Code Synthesis",
      year: 2026,
      date: "2026-05",
      venue: "arXiv 2026",
      topic: "Scene Generation",
      tags: ["3D Scene", "Agentic Code", "Blender"],
      featured: true,
      authors: "Yixuan Yang*, Zhen Luo*, Wanshui Gan*, Jinkun Hao, Junru Lu, Jinghao Yan, Zhaoyang Lyu, Xudong Xu",
      summary: "Reconstructs editable 3D indoor rooms from top-down images by having multimodal agents synthesize and refine executable Blender code.",
      mediaType: "video",
      media: "assets/research/room.mp4",
      poster: "assets/research/room.webp",
      darkMedia: true,
      links: [
        { label: "Paper", url: "https://arxiv.org/abs/2605.18451" },
        { label: "Project", url: "https://code-as-room.github.io/" },
        { label: "Code", url: "https://github.com/YxuanAr/Code-as-Room" }
      ],
      bibtex: `@article{yang2026codeasroom,\n  title={Code-as-Room: Generating 3D Rooms from Top-Down View Images via Agentic Code Synthesis},\n  author={Yang, Yixuan and Luo, Zhen and Gan, Wanshui and Hao, Jinkun and Lu, Junru and Yan, Jinghao and Lyu, Zhaoyang and Xu, Xudong},\n  journal={arXiv preprint arXiv:2605.18451},\n  year={2026}\n}`
    },
    {
      id: "opti",
      name: "OptiScene",
      title: "OptiScene: LLM-driven Indoor Scene Layout Generation via Scaled Human-aligned Data Synthesis and Multi-Stage Preference Optimization",
      year: 2025,
      date: "2025-12",
      venue: "NeurIPS 2025",
      topic: "Scene Generation",
      tags: ["3D-SynthPlace", "DPO", "LLM"],
      featured: true,
      authors: "Yixuan Yang*, Zhen Luo*, Tongsheng Ding*, Junru Lu, Mingqi Gao, Jinyu Yang, Victor Sanchez, Feng Zheng",
      summary: "Introduces the large-scale 3D-SynthPlace dataset and staged preference optimization for generating practical indoor layouts from text.",
      mediaType: "video",
      media: "assets/research/opti.mp4",
      poster: "assets/research/opti.webp",
      darkMedia: true,
      links: [
        { label: "Paper", url: "https://proceedings.neurips.cc/paper_files/paper/2025/hash/3ca6d336ddaa316a6ae953a20b9477cf-Abstract-Conference.html" },
        { label: "Project", url: "https://polysummit.github.io/optiscene.github.io/" },
        { label: "Code", url: "https://github.com/PolySummit/OptiScene" },
        { label: "arXiv", url: "https://arxiv.org/abs/2506.07570" }
      ],
      bibtex: `@inproceedings{yang2025optiscene,\n  title={OptiScene: LLM-driven Indoor Scene Layout Generation via Scaled Human-aligned Data Synthesis and Multi-Stage Preference Optimization},\n  author={Yang, Yixuan and Luo, Zhen and Ding, Tongsheng and Lu, Junru and Gao, Mingqi and Yang, Jinyu and Sanchez, Victor and Zheng, Feng},\n  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},\n  year={2025}\n}`
    },
    {
      id: "llplace",
      name: "LLplace",
      title: "LLplace: Embodied 3D Indoor Layout Synthesis Framework with Large Language Model",
      year: 2025,
      date: "2025-10",
      venue: "IROS 2025",
      topic: "Scene Generation",
      tags: ["Indoor Layout", "Interactive Edit", "LLM"],
      featured: false,
      authors: "Yixuan Yang, Junru Lu, Zixiang Zhao, Zhen Luo, Wanxi Dong, Victor Sanchez, Feng Zheng",
      summary: "Fine-tuned large language model framework that generates and interactively edits furnished 3D indoor room layouts through dialogue.",
      mediaType: "image",
      media: "assets/research/llplace.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://doi.org/10.1109/IROS60139.2025.11246995" },
        { label: "arXiv", url: "https://arxiv.org/abs/2406.03866" }
      ],
      bibtex: `@inproceedings{yang2025llplace,\n  title={LLplace: Embodied 3D Indoor Layout Synthesis Framework with Large Language Model},\n  author={Yang, Yixuan and Lu, Junru and Zhao, Zixiang and Luo, Zhen and Dong, Wanxi and Sanchez, Victor and Zheng, Feng},\n  booktitle={IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},\n  year={2025}\n}`
    },
    {
      id: "refcomp",
      name: "RefComp",
      title: "RefComp: A Reference-Guided Unified Framework for Unpaired Point Cloud Completion",
      year: 2025,
      date: "2025-10",
      venue: "IEEE TMM 2025",
      topic: "Vision & Learning",
      tags: ["Point Cloud", "Completion", "Unpaired"],
      featured: false,
      authors: "Yixuan Yang, Jinyu Yang, Zixiang Zhao, Victor Sanchez, Feng Zheng",
      summary: "Leverages reference shape priors to guide 3D point cloud completion without requiring paired partial-and-complete ground-truth scans.",
      mediaType: "image",
      media: "assets/research/refcomp.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://doi.org/10.1109/TMM.2025.3618581" },
        { label: "arXiv", url: "https://arxiv.org/abs/2504.13788" }
      ],
      bibtex: `@article{yang2025refcomp,\n  title={RefComp: A Reference-Guided Unified Framework for Unpaired Point Cloud Completion},\n  author={Yang, Yixuan and Yang, Jinyu and Zhao, Zixiang and Sanchez, Victor and Zheng, Feng},\n  journal={IEEE Transactions on Multimedia},\n  year={2025}\n}`
    },
    {
      id: "roboreflect",
      name: "RoboReflect",
      title: "RoboReflect: A Robotic Reflective Reasoning Framework for Grasping Ambiguous-Condition Objects",
      year: 2025,
      date: "2025-01",
      venue: "arXiv 2025",
      topic: "Robotics & Dynamics",
      tags: ["Reflective VLM", "Grasping", "Manipulation"],
      featured: false,
      authors: "Zhen Luo*, Yixuan Yang*, Yanfu Zhang, Feng Zheng",
      summary: "Uses vision-language reflective reasoning over failed grasp attempts to adapt robotic manipulation under ambiguous object conditions.",
      mediaType: "image",
      media: "assets/research/roboreflect.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://arxiv.org/abs/2501.09307" }
      ],
      bibtex: `@article{luo2025roboreflect,\n  title={RoboReflect: A Robotic Reflective Reasoning Framework for Grasping Ambiguous-Condition Objects},\n  author={Luo, Zhen and Yang, Yixuan and Zhang, Yanfu and Zheng, Feng},\n  journal={arXiv preprint arXiv:2501.09307},\n  year={2025}\n}`
    },
    {
      id: "anomaly",
      name: "Video Anomaly Detection",
      title: "Advancing Video Anomaly Detection: A Bi-Directional Hybrid Framework for Enhanced Single- and Multi-Task Approaches",
      year: 2024,
      date: "2024-12",
      venue: "IEEE TIP 2024",
      topic: "Vision & Learning",
      tags: ["Video", "Anomaly Detection", "Bi-Directional"],
      featured: false,
      authors: "Guodong Shen, Yuqi Ouyang, Junru Lu, Yixuan Yang, Victor Sanchez",
      summary: "Combines forward and backward temporal cues in a hybrid framework for robust frame-level video anomaly detection.",
      mediaType: "image",
      media: "assets/research/anomaly.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://ieeexplore.ieee.org/document/10794594" },
        { label: "arXiv", url: "https://arxiv.org/abs/2504.14753" }
      ],
      bibtex: `@article{shen2024advancing,\n  title={Advancing Video Anomaly Detection: A Bi-Directional Hybrid Framework for Enhanced Single- and Multi-Task Approaches},\n  author={Shen, Guodong and Ouyang, Yuqi and Lu, Junru and Yang, Yixuan and Sanchez, Victor},\n  journal={IEEE Transactions on Image Processing},\n  year={2024}\n}`
    },
    {
      id: "infiniteworld",
      name: "InfiniteWorld",
      title: "InfiniteWorld: A Unified Scalable Simulation Framework for General Visual-Language Robot Interaction",
      year: 2024,
      date: "2024-12",
      venue: "arXiv 2024",
      topic: "Robotics & Dynamics",
      tags: ["Isaac Sim", "Embodied AI", "Benchmark"],
      featured: false,
      authors: "Pengzhen Ren*, Min Li*, Zhen Luo*, Xinshuai Song*, Ziwei Chen*, Weijia Liufu*, Yixuan Yang*, Hao Zheng*, Rongtao Xu, Zitong Huang, Tongsheng Ding, Luyang Xie, Kaidong Zhang, Changfei Fu, Yang Liu, Liang Lin, Feng Zheng, Xiaodan Liang",
      summary: "Scalable Isaac Sim simulation platform offering programmatic scene authoring, reusable 3D assets, and visual-language interaction benchmarks.",
      mediaType: "image",
      media: "assets/research/infiniteworld.webp",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://arxiv.org/abs/2412.05789" },
        { label: "Code", url: "https://github.com/pzhren/InfiniteWorld" }
      ],
      bibtex: `@article{ren2024infiniteworld,\n  title={InfiniteWorld: A Unified Scalable Simulation Framework for General Visual-Language Robot Interaction},\n  author={Ren, Pengzhen and Li, Min and Luo, Zhen and Song, Xinshuai and Chen, Ziwei and Liufu, Weijia and Yang, Yixuan and Zheng, Hao and others},\n  journal={arXiv preprint arXiv:2412.05789},\n  year={2024}\n}`
    },
    {
      id: "pedestrian",
      name: "Pedestrian Trajectory Prediction",
      title: "Pedestrian Trajectory Prediction Based on Improved Diffusion with Fourier Embeddings",
      year: 2024,
      date: "2024-12",
      venue: "ICPR 2024",
      topic: "Robotics & Dynamics",
      tags: ["Diffusion", "Trajectories", "Fourier"],
      featured: false,
      authors: "Boyang Fu, Jiashu Liao, Yixuan Yang, Victor Sanchez",
      summary: "Applies conditional diffusion models paired with Fourier temporal embeddings to forecast multi-modal pedestrian trajectories.",
      mediaType: "schematic",
      schematic: "pedestrian",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://doi.org/10.1007/978-3-031-78444-6_27" },
        { label: "Archive", url: "https://wrap.warwick.ac.uk/189344/" }
      ],
      bibtex: `@inproceedings{fu2024pedestrian,\n  title={Pedestrian Trajectory Prediction Based on Improved Diffusion with Fourier Embeddings},\n  author={Fu, Boyang and Liao, Jiashu and Yang, Yixuan and Sanchez, Victor},\n  booktitle={International Conference on Pattern Recognition (ICPR)},\n  year={2024}\n}`
    },
    {
      id: "origin",
      name: "Origin–Destination Prediction",
      title: "Origin-Destination Matrix Prediction via Hexagon-Based Generated Graph",
      year: 2021,
      date: "2021-09",
      venue: "IEEE ITSC 2021",
      topic: "Vision & Learning",
      tags: ["Graph Neural Net", "Spatial Grid", "Mobility"],
      featured: false,
      authors: "Yixuan Yang, Shiyao Zhang, Chenhan Zhang, James J. Q. Yu",
      summary: "Predicts inter-regional urban travel demand via a generated spatial graph defined over a hexagonal tessellation.",
      mediaType: "schematic",
      schematic: "origin",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://doi.org/10.1109/ITSC48978.2021.9564718" }
      ],
      bibtex: `@inproceedings{yang2021origin,\n  title={Origin-Destination Matrix Prediction via Hexagon-Based Generated Graph},\n  author={Yang, Yixuan and Zhang, Shiyao and Zhang, Chenhan and Yu, James J. Q.},\n  booktitle={IEEE International Intelligent Transportation Systems Conference (ITSC)},\n  year={2021}\n}`
    },
    {
      id: "resnet",
      name: "Shallow ResNet",
      title: "A Shallow ResNet with Layer Enhancement for Image-Based Particle Pollution Estimation",
      year: 2018,
      date: "2018-11",
      venue: "PRCV 2018",
      topic: "Vision & Learning",
      tags: ["ResNet", "Feature Enhancement", "Vision"],
      featured: false,
      authors: "Wenwen Yang, Jun Feng, Qirong Bo, Yixuan Yang, Bo Jiang",
      summary: "Estimates air particulate concentration directly from outdoor photographs using a lightweight layer-enhanced residual network.",
      mediaType: "schematic",
      schematic: "resnet",
      darkMedia: false,
      links: [
        { label: "Paper", url: "https://doi.org/10.1007/978-3-030-03335-4_33" }
      ],
      bibtex: `@inproceedings{yang2018shallow,\n  title={A Shallow ResNet with Layer Enhancement for Image-Based Particle Pollution Estimation},\n  author={Yang, Wenwen and Feng, Jun and Bo, Qirong and Yang, Yixuan and Jiang, Bo},\n  booktitle={Chinese Conference on Pattern Recognition and Computer Vision (PRCV)},\n  year={2018}\n}`
    }
  ],

  thesis: {
    title: "A completion-centric perspective on indoor 3D tasks",
    subtitle: "From object-level observations to scene-level semantics.",
    institution: "Department of Computer Science, University of Warwick",
    year: "2025",
    url: "https://wrap.warwick.ac.uk/id/eprint/202527/"
  },

  photos: window.SITE_PHOTOS || []
};
