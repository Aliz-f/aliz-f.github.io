const cases = {
  "aminyx": {
    "kind": "Professional experience",
    "dates": "2026 · remote",
    "title": "Aminyx — Software Engineer (Backend & Agentic AI)",
    "lede": "Contributed to an AI-powered B2B trade platform for company sourcing, trust scoring and automated workflows.",
    "context": "The backend connected business workflows with structured company data and agentic AI components. My responsibilities were primarily backend development and agentic AI, not frontend implementation.",
    "contribution": [
      "Co-designed the FastAPI backend with another developer and implemented backend components.",
      "Independently designed and implemented the company/contact enrichment system end to end using Python, Pydantic, web crawling and LLM integration.",
      "Contributed to team-based design and development of agentic AI, automated sourcing and trust-scoring features."
    ],
    "stack": "Python, FastAPI, Pydantic, LLM integration, web crawling, Docker",
    "evidence": [
      [
        "Independent public implementation",
        "https://github.com/Aliz-f/company-domain-contact-enrichment"
      ],
      [
        "Aminyx",
        "https://www.aminyx.ai/"
      ]
    ],
    "limits": "The linked enrichment repository is a separate public implementation inspired by the work, not proprietary company code."
  },
  "enrichment": {
    "kind": "Independent public implementation",
    "dates": "2026",
    "title": "Company / Contact Enrichment Pipeline",
    "lede": "A public implementation related to past Aminyx work, demonstrating a bounded and resumable approach to company and contact enrichment.",
    "context": "Incomplete or ambiguous company records require staged resolution and validation without unnecessary AI calls.",
    "contribution": [
      "Built staged domain and contact research using DNS, HTTP and web crawling.",
      "Used Pydantic to validate structured records and limited optional LLM-based resolution to ambiguous candidates.",
      "Implemented checkpoints, retry behavior, resumability and metrics reporting.",
      "Packaged the pipeline for repeatable execution with Docker."
    ],
    "stack": "Python, Pydantic, DNS, HTTP, web crawling, Gemini API, Docker",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/company-domain-contact-enrichment"
      ]
    ],
    "limits": "This is an independent public implementation, not confidential employer code. Configuration limits are not measured production outcomes."
  },
  "teaching": {
    "kind": "Professional experience",
    "dates": "2024–2025",
    "title": "Kabir — Programming Instructor & Head of Computer Department",
    "lede": "Taught Python at Kabir Technical and Vocational School as an official Iran TVTO vocational instructor.",
    "context": "A vocational training role combining practical programming instruction and responsibility for computer department coordination.",
    "contribution": [
      "Taught Python programming.",
      "Coordinated computer department instructors and educational planning.",
      "Held formal responsibility for computer department management."
    ],
    "stack": "Python, programming instruction, instructor coordination, educational planning",
    "evidence": [
      [
        "Iran TVTO",
        "https://international.irantvto.ir/"
      ]
    ],
    "limits": ""
  },
  "fardaad": {
    "kind": "Professional experience",
    "dates": "2022–2024",
    "title": "Fardaad (ISTT) — Full-Stack Software Engineer",
    "lede": "Contributed to a distributed vulnerability and patch-management platform for organizations and their endpoints.",
    "context": "The platform coordinated approved software and patch retrieval, endpoint security information and operational reporting across repositories, internal organization servers and endpoint agents.",
    "contribution": [
      "Co-designed the distributed architecture with the team and developed Python services, queue workflows, CVE enrichment and vulnerability-to-patch matching policies.",
      "Contributed to Windows/Linux Java endpoint agents, administration dashboards and secure communication across components.",
      "Independently designed and implemented integration testing and GitLab CI/CD.",
      "Built a Windows error-code crawler and data store to support patch-installation failure diagnosis.",
      "Mentored and onboarded new developers, conducted technical interviews and worked in an Agile/Scrum team."
    ],
    "stack": "Python, Java, JavaScript, HTML, CSS, CVE enrichment, queue workflows, GitLab CI/CD, integration testing",
    "evidence": [
      [
        "Fardaad",
        "https://fardaadco.ir/"
      ]
    ],
    "limits": "This is a non-sensitive architecture overview. Windows agents handled Microsoft security updates; Linux agents did not."
  },
  "metamenu": {
    "kind": "Professional experience",
    "dates": "2021–2022",
    "title": "MetaMenu — Backend Developer & Systems Administrator",
    "lede": "Contributed to backend features and server administration for a restaurant SaaS product.",
    "context": "The product combined AR menus, ordering, delivery and accounting workflows.",
    "contribution": [
      "Contributed backend development with Django REST Framework.",
      "Supported PostgreSQL, Redis and Celery within the backend stack.",
      "Shared server administration and deployment/maintenance responsibilities."
    ],
    "stack": "Python, Django, Django REST Framework, PostgreSQL, Redis, Celery",
    "evidence": [],
    "limits": ""
  },
  "clinic": {
    "kind": "Freelance experience",
    "dates": "2026 · active commercial system",
    "title": "Psychological Clinic CRM",
    "lede": "An independently built clinic-management system in active use by a real clinic customer.",
    "context": "The system brings clinic administration into one operational workflow while protecting sensitive client records.",
    "contribution": [
      "Owned client meetings, requirements engineering, architecture, frontend and backend development.",
      "Designed data models and workflows for appointments, therapist scheduling, individual and group sessions, attendance, finance and billing.",
      "Owned deployment and ongoing maintenance."
    ],
    "stack": "Python, Django, PostgreSQL, Docker, Docker Compose, Nginx, uWSGI",
    "evidence": [
      [
        "Product entry point",
        "https://psy.arfadaei.ir"
      ]
    ],
    "limits": "Closed-source client application. No clinical records, patient data or access credentials are published."
  },
  "cnc": {
    "kind": "Freelance experience",
    "dates": "2025 · active commercial system",
    "title": "CNC Process Management System",
    "lede": "An independently built production system actively used by a manufacturing customer.",
    "context": "The system connects process tracking, material flow, inventory and workstation monitoring.",
    "contribution": [
      "Owned client meetings, requirements, architecture and data modelling.",
      "Developed the frontend and backend independently.",
      "Implemented process tracking, inventory and workstation monitoring.",
      "Owned testing, deployment and maintenance."
    ],
    "stack": "Python, Django, PostgreSQL, Redis, HTMX, Docker, Docker Compose, Nginx, uWSGI",
    "evidence": [
      [
        "Product entry point",
        "https://erp.arfadaei.ir"
      ]
    ],
    "limits": "Closed-source client application; operational records are not included in the portfolio."
  },
  "brassica": {
    "kind": "Freelance experience",
    "dates": "2022 · team research software project",
    "title": "BrassicaLNC Scientific Research Database",
    "lede": "Developed the backend and managed scientific data and server infrastructure for a biological research database at Isfahan University of Technology.",
    "context": "The database provides 1,852 curated long noncoding RNAs from 2,361 RNA-Seq libraries across 110 BioProjects.",
    "contribution": [
      "Built Django/DRF backend services and scientific data models.",
      "Managed research data and independently handled deployment, server administration and infrastructure maintenance.",
      "Worked with a teammate who developed the frontend."
    ],
    "stack": "Python, Django, Django REST Framework, Docker, Nginx",
    "evidence": [
      [
        "Public research database",
        "https://brassica.arfadaei.ir"
      ],
      [
        "Backend repository",
        "https://github.com/Aliz-f/BrassicaLnc-Backend"
      ]
    ],
    "limits": ""
  },
  "piranest": {
    "kind": "Freelance experience",
    "dates": "2021–2022 · startup MVP",
    "title": "Piranest — Backend Developer",
    "lede": "Team project for a travel marketplace MVP connecting travelers and local guides.",
    "context": "The project did not progress beyond MVP to a customer launch.",
    "contribution": [
      "Co-designed and developed the Django/DRF backend with a teammate.",
      "Shared server maintenance."
    ],
    "stack": "Python, Django, Django REST Framework",
    "evidence": [],
    "limits": ""
  },
  "fapsco": {
    "kind": "Freelance experience",
    "dates": "2020",
    "title": "Fapsco — Python Web Developer",
    "lede": "Developed the initial Flask website for an active beauty-products company.",
    "context": "The client needed an initial public-facing website for the company.",
    "contribution": [
      "Developed the initial Flask-based website."
    ],
    "stack": "Python, Flask",
    "evidence": [],
    "limits": "My contribution covers the initial version, not later changes or the current website."
  },
  "event_ticketing": {
    "kind": "Independent technical assessment",
    "dates": "Technical hiring assessment",
    "title": "FastAPI Event Ticketing",
    "lede": "An independent backend implementation demonstrating safe event ticket reservations under concurrent requests.",
    "context": "The challenge was to keep concurrent reservations consistent rather than allowing competing requests to oversell tickets.",
    "contribution": [
      "Built reservations with FastAPI, SQLAlchemy and PostgreSQL.",
      "Used transactional row locking and background finalization.",
      "Added concurrency tests with pytest and containerized the implementation."
    ],
    "stack": "Python, FastAPI, SQLAlchemy, PostgreSQL, Docker, pytest",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/fastapi-event-ticketing"
      ]
    ],
    "limits": "A technical hiring assessment for Aminyx, not production commercial work."
  },
  "roadsense": {
    "kind": "University of Oulu · individual course project",
    "dates": "Software Defined Systems",
    "title": "RoadSense",
    "lede": "Event-driven processing and analysis of recorded IMU sensor data using independently deployable services.",
    "context": "The course project demonstrates a sensor-data pipeline from CSV replay and MQTT messaging through signal processing, storage and API/dashboard access.",
    "contribution": [
      "Designed and developed the project independently.",
      "Implemented MQTT messaging and event-driven processing services with persistent data storage.",
      "Built the FastAPI API and Streamlit dashboard.",
      "Created local Docker Compose and Kubernetes/OpenShift deployment workflows with TLS-authenticated messaging."
    ],
    "stack": "Python, MQTT, Mosquitto, FastAPI, PostgreSQL, SQLite, Streamlit, Docker Compose, Kubernetes, OpenShift",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/road-sense"
      ]
    ],
    "limits": "Exploratory recorded-IMU vibration analysis, not a validated pothole detector or a production service."
  },
  "mlkem": {
    "kind": "University of Oulu · team course project",
    "dates": "Software Development, Maintenance and Operations",
    "title": "ML-KEM Legacy Modernization",
    "lede": "Led a team project modernizing a simulated legacy-device, edge-gateway and cloud architecture with ML-KEM.",
    "context": "The course project compares approaches to securing simulated legacy-system communications.",
    "contribution": [
      "Led the team and owned system architecture and component integration.",
      "Contributed to the containerized legacy/edge/cloud design and authenticated payload protection.",
      "Contributed to comparative evaluation."
    ],
    "stack": "ML-KEM, authenticated payload protection, Docker, distributed architecture",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/ml-kem-legacy-modernization"
      ]
    ],
    "limits": "Simulated academic project, not enterprise production experience."
  },
  "open_code": {
    "kind": "Independent open-source tooling",
    "dates": "AI-assisted engineering",
    "title": "OpenCode Workspace",
    "lede": "Reusable specialized agent configurations and engineering workflow guidance.",
    "context": "AI-assisted development benefits from explicit responsibilities, routing and quality checks for different development tasks.",
    "contribution": [
      "Created reusable specialized agent configurations and workflow guidance.",
      "Defined model routing and quality-check workflows."
    ],
    "stack": "OpenCode, AI agents, model routing, workflow configuration",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/opencode-workspace"
      ]
    ],
    "limits": ""
  },
  "literature": {
    "kind": "University of Oulu · individual AI Engineering course project",
    "dates": "AI Engineering",
    "title": "LiteratureExplorer — RAG Evaluation",
    "lede": "A reproducible black-box evaluation of an external retrieval-augmented generation API.",
    "context": "The focus was evaluation of retrieval and answer quality, rather than implementation of the underlying RAG service.",
    "contribution": [
      "Built a reproducible 100-question benchmark.",
      "Evaluated results using Ragas and two LLM judges.",
      "Included statistical analysis and offline verification."
    ],
    "stack": "Python, RAG evaluation, Ragas, LLM judges, statistical analysis",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/literature-explorer-evaluation"
      ]
    ],
    "limits": "Evaluated an external RAG API; this is a course project, not a peer-reviewed publication."
  },
  "planforge": {
    "kind": "University of Oulu · individual AI Engineering course project",
    "dates": "AI Engineering",
    "title": "PlanForge",
    "lede": "A multi-agent workflow for requirements, architecture and planning.",
    "context": "The project explores how specialized AI agents can help organize software engineering planning with validation and inspectable execution.",
    "contribution": [
      "Designed and developed the multi-agent workflow independently.",
      "Implemented requirements, architecture and planning steps.",
      "Included validation, execution inspection and project memory."
    ],
    "stack": "Multi-agent systems, AI agents, requirements engineering, software architecture",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/planforge"
      ]
    ],
    "limits": ""
  },
  "agentic_painter": {
    "kind": "University of Oulu · individual AI Engineering course project",
    "dates": "AI Engineering",
    "title": "Agentic Painter",
    "lede": "A painter–critic multi-agent system with tool calls, iterative evaluation and observable execution.",
    "context": "The project explores agent collaboration through generation and critique cycles, rather than a single isolated model call.",
    "contribution": [
      "Designed and developed the project independently.",
      "Built painter and critic agent collaboration with Google ADK and LiteLLM.",
      "Implemented tool calls, iterative evaluation and observable execution within a FastAPI application."
    ],
    "stack": "Python, Google ADK, LiteLLM, FastAPI, SQLite, React, Docker Compose",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/agentic-painter"
      ]
    ],
    "limits": ""
  },
  "federated": {
    "kind": "Research & M.Sc. thesis",
    "dates": "M.Sc. thesis · publication 2026",
    "title": "Federated Intrusion Detection",
    "lede": "Peer-reviewed federated intrusion-detection research implementing a lightweight 1D-CNN for dew/IIoT environments.",
    "context": "The study evaluated a server-coordinated federated training approach and compared it with centralized baselines.",
    "contribution": [
      "Implemented TensorFlow 1D-CNN and Flower-based federated learning with server aggregation.",
      "Evaluated IID and non-IID distributions for binary, six-class and fifteen-class classification using Edge-IIoTset.",
      "Published fifteen-class accuracy: 97.01% centralized and 96.67% federated."
    ],
    "stack": "Python, TensorFlow, Flower, Edge-IIoTset, federated learning",
    "evidence": [
      [
        "Federated implementation",
        "https://github.com/Aliz-f/edge-web-attack-detection-federated"
      ],
      [
        "Centralized baselines",
        "./#centralized"
      ],
      [
        "Published article",
        "https://doi.org/10.1007/s11227-026-08314-x"
      ]
    ],
    "limits": "These are experimental results under the paper’s evaluation conditions, not deployed detection accuracy."
  },
  "centralized": {
    "kind": "Research & M.Sc. thesis",
    "dates": "Comparative baselines",
    "title": "Centralized Intrusion Detection",
    "lede": "Comparative machine-learning baselines for the federated intrusion-detection study.",
    "context": "The centralized experiments provided comparison for the federated approach.",
    "contribution": [
      "Implemented and compared 1D-CNN and LightGBM baselines.",
      "Evaluated binary, six-class and fifteen-class classification on Edge-IIoTset."
    ],
    "stack": "Python, TensorFlow, LightGBM, scikit-learn, Edge-IIoTset",
    "evidence": [
      [
        "Centralized repository",
        "https://github.com/Aliz-f/edge-web-attack-detection-centralized"
      ],
      [
        "Federated study",
        "./#federated"
      ],
      [
        "Published article",
        "https://doi.org/10.1007/s11227-026-08314-x"
      ]
    ],
    "limits": "Comparative experiments supporting the same peer-reviewed study, not a separate publication."
  },
  "tv": {
    "kind": "Academic research implementation",
    "dates": "2024",
    "title": "TV Advertisement Scheduling Optimization",
    "lede": "Independently developed three implementation components supporting another person’s master’s-thesis research project at Sharif University of Technology.",
    "context": "The scheduling task combines synthetic scenarios, exact mathematical optimization and metaheuristic search.",
    "contribution": [
      "Built the synthetic scheduling data generator.",
      "Developed the mixed-integer linear programming model using CPLEX/DOcplex.",
      "Implemented NSGA-II, genetic algorithms, simulated annealing and tabu search."
    ],
    "stack": "Python, MILP, CPLEX, DOcplex, NSGA-II, genetic algorithms, simulated annealing, tabu search",
    "evidence": [
      [
        "Data generator",
        "https://github.com/Aliz-f/tv-ad-scheduling-data-generator"
      ],
      [
        "MILP model",
        "https://github.com/Aliz-f/tv-ad-scheduling-milp-model"
      ],
      [
        "Metaheuristics",
        "https://github.com/Aliz-f/tv-ad-scheduling-metaheuristics"
      ]
    ],
    "limits": "Independent implementation supporting thesis research; not my own Sharif degree or thesis.",
    "image": {
      "src": "tv-ad-scheduling-optimisation.png",
      "alt": "Television advertisement scheduling optimization illustration"
    }
  },
  "adsb": {
    "kind": "Academic research project",
    "dates": "B.Sc. thesis",
    "title": "ADS-B Aircraft Observation Station",
    "lede": "An undergraduate thesis project capturing and presenting real-time aircraft ADS-B observations.",
    "context": "The project connected live aircraft observation reception, processing and visualization.",
    "contribution": [
      "Designed and implemented the observation system.",
      "Completed the project as my B.Sc. thesis, recognized with the Best B.Sc. Thesis Award."
    ],
    "stack": "ADS-B, networking, real-time data, visualization",
    "evidence": [],
    "limits": ""
  }
};

function esc(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderReadable(){
  const key=location.hash.slice(1)||'fardaad';
  const main=document.querySelector('main');
  if(!Object.prototype.hasOwnProperty.call(cases,key)){
    document.title='Work & Project Details | Alireza Fadaei';
    main.innerHTML='<a class="back" href="../#projects-section">← Back to portfolio</a><h1>Project not found</h1><p>Choose an experience or project from the portfolio.</p>';return;
  }
  const c=cases[key];
  const skills=c.stack.split(',').map(skill=>`<span class="skill">${esc(skill.trim())}</span>`).join('');
  const links=c.evidence.map(([name,url])=>`<a class="button" ${url.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''} href="${esc(url)}">${esc(name)} ↗</a>`).join('');
  const back=c.kind==='Professional experience'?'page-2':c.kind==='Freelance experience'?'page-6':'projects-section';
  document.title=`${c.title} | Alireza Fadaei`;
  main.innerHTML=`<article class="case"><header class="case-header"><a class="back" href="../#${back}">← Back to portfolio</a><p class="eyebrow">${esc(c.kind)}</p><h1>${esc(c.title)}</h1><div class="meta"><span class="tag">${esc(c.dates)}</span></div><p class="lede">${esc(c.lede)}</p>${links?`<div class="links intro-links">${links}</div>`:''}${c.image?`<img class="project-image" src="../assets/images/${esc(c.image.src)}" alt="${esc(c.image.alt)}" loading="lazy">`:''}</header><div class="case-body"><section class="case-section"><h2>Context</h2><p>${esc(c.context)}</p></section><section class="case-section"><h2>My contribution</h2><ol class="contributions">${c.contribution.map(item=>`<li>${esc(item)}</li>`).join('')}</ol></section><section class="case-section"><h2>Technology</h2><div class="skill-list">${skills}</div></section>${c.limits?`<section class="case-section"><h2>Project scope</h2><p>${esc(c.limits)}</p></section>`:''}</div></article>`;
}
addEventListener('hashchange',()=>{renderReadable();window.scrollTo(0,0);});renderReadable();
