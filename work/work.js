const cases = {
  "aminyx": {
    "kind": "Professional experience",
    "dates": "2026 · remote",
    "title": "Aminyx — Software Engineer (Backend & Agentic AI)",
    "lede": "I worked on the backend of a B2B trade platform that uses AI to help companies find business contacts and assess potential partners.",
    "context": "My work was mainly on the FastAPI backend and AI agents. Another developer and I designed the backend together; the company and contact enrichment system was my own responsibility.",
    "contribution": [
      "Helped design the FastAPI backend and implemented backend components.",
      "Built the enrichment pipeline independently, using Python and Pydantic to structure company data collected from the web and LLMs.",
      "Worked with the team on agentic AI, sourcing and trust scoring."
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
    "limits": "The linked repository is my separate public implementation of the enrichment pipeline, not Aminyx’s proprietary code."
  },
  "enrichment": {
    "kind": "Independent public implementation",
    "dates": "2026",
    "title": "Company / Contact Enrichment Pipeline",
    "lede": "A Python pipeline I built to find company domains and contact information, based on the problem I worked on at Aminyx.",
    "context": "Company records are often incomplete or ambiguous. The pipeline tries deterministic lookups first, then uses optional LLM assistance if it cannot resolve a candidate.",
    "contribution": [
      "Used DNS, HTTP requests and crawling to find company domains and contact information.",
      "Validated the structured records with Pydantic and limited LLM calls to candidates that needed extra help.",
      "Added retries, checkpoints and metrics so interrupted runs can be resumed.",
      "Packaged it with Docker."
    ],
    "stack": "Python, Pydantic, DNS, HTTP, web crawling, Gemini API, Docker",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/company-domain-contact-enrichment"
      ]
    ],
    "limits": "This is my separate public implementation, not the company’s code. The limits in the configuration are not measured production results."
  },
  "teaching": {
    "kind": "Professional experience",
    "dates": "2024–2025",
    "title": "Kabir — Programming Instructor & Head of Computer Department",
    "lede": "I taught Python at Kabir Technical and Vocational School as an official Iran TVTO vocational instructor.",
    "context": "Alongside teaching, I was responsible for coordinating the computer department.",
    "contribution": [
      "Taught Python programming.",
      "Coordinated instructors and course planning."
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
    "lede": "I worked on a software platform that helps organizations track vulnerabilities and install approved patches across their computers.",
    "context": "The system connected software repositories, organization servers and endpoint agents. I developed parts of that system with the team, and took independent responsibility for integration testing and GitLab CI/CD.",
    "contribution": [
      "Co-designed the architecture and developed Python services, queue-based workflows, CVE enrichment and vulnerability-to-patch matching.",
      "Worked on Java endpoint agents for Windows and Linux, admin dashboards and communication between components.",
      "Set up integration tests and GitLab CI/CD independently.",
      "Built a crawler and database of Windows error codes to help diagnose failed patch installations.",
      "Mentored new developers, helped with onboarding and conducted technical interviews in an Agile/Scrum team."
    ],
    "stack": "Python, Java, JavaScript, HTML, CSS, CVE enrichment, queue workflows, GitLab CI/CD, integration testing",
    "evidence": [
      [
        "Fardaad",
        "https://fardaadco.ir/"
      ]
    ],
    "limits": "This is a high-level description of the system, not its proprietary architecture. The Windows agents handled Microsoft security updates; the Linux agents did not."
  },
  "metamenu": {
    "kind": "Professional experience",
    "dates": "2021–2022",
    "title": "MetaMenu — Backend Developer & Systems Administrator",
    "lede": "A teammate and I developed the backend of a restaurant management product and looked after the servers.",
    "context": "The application combined AR menus, ordering, delivery and accounting.",
    "contribution": [
      "Co-designed and implemented the Django REST Framework backend.",
      "Worked with PostgreSQL, Redis and Celery to manage data and background tasks.",
      "Shared deployment, server administration and ongoing maintenance."
    ],
    "stack": "Python, Django, Django REST Framework, PostgreSQL, Redis, Celery",
    "evidence": [],
    "limits": ""
  },
  "clinic": {
    "kind": "Freelance experience",
    "dates": "2026 · active commercial system",
    "title": "Psychological Clinic CRM",
    "lede": "I built an application that a psychological clinic uses to manage its daily work.",
    "context": "I worked directly with the clinic from the first requirements meetings to deployment and ongoing maintenance.",
    "contribution": [
      "Designed the application and its underlying data model, and developed both the frontend and backend.",
      "Implemented appointment scheduling, patient records, therapist schedules, sessions, attendance, finance and billing.",
      "Deployed the application and maintain it."
    ],
    "stack": "Python, Django, PostgreSQL, Docker, Docker Compose, Nginx, uWSGI",
    "evidence": [
      [
        "Clinic application",
        "https://psy.arfadaei.ir"
      ]
    ],
    "limits": "The clinic uses a private, closed-source application. No patient records, credentials or other clinical data are shown here."
  },
  "cnc": {
    "kind": "Freelance experience",
    "dates": "2025 · active commercial system",
    "title": "CNC Process Management System",
    "lede": "I built a system for a manufacturing customer to follow materials, inventory and workstations during CNC production.",
    "context": "I handled the project from the initial engineering meetings to the working application and its deployment.",
    "contribution": [
      "Gathered requirements and designed the architecture and data model.",
      "Built the frontend and backend on my own.",
      "Implemented tracking for production processes, inventory, material flow and workstations.",
      "Tested and deployed the application and maintain it."
    ],
    "stack": "Python, Django, PostgreSQL, Redis, HTMX, Docker, Docker Compose, Nginx, uWSGI",
    "evidence": [
      [
        "Manufacturing application",
        "https://erp.arfadaei.ir"
      ]
    ],
    "limits": "The application is closed source and currently in use by the client. Private operational records are not included here."
  },
  "brassica": {
    "kind": "Freelance experience",
    "dates": "2022 · team research software project",
    "title": "BrassicaLNC Scientific Research Database",
    "lede": "I built the backend of a research database at Isfahan University of Technology, while a teammate worked on its frontend.",
    "context": "The database provides 1,852 curated long noncoding RNAs from 2,361 RNA-Seq libraries across 110 BioProjects.",
    "contribution": [
      "Developed the Django/DRF API and scientific data models.",
      "Managed the research data, set up the servers and handled deployment and maintenance."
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
    "lede": "I worked on the backend of a travel marketplace prototype connecting travellers with local guides.",
    "context": "We reached the MVP stage, but the project did not launch because of legal issues.",
    "contribution": [
      "Co-designed and built the Django REST Framework backend with a teammate.",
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
    "lede": "I developed the original website for a beauty-products company in 2020 using Flask.",
    "context": "The client needed a first public website for its business.",
    "contribution": [
      "Built and delivered the initial Flask website."
    ],
    "stack": "Python, Flask",
    "evidence": [],
    "limits": "The business still has an active website. Later versions and changes were not part of my work."
  },
  "event_ticketing": {
    "kind": "Independent technical assessment",
    "dates": "Technical hiring assessment",
    "title": "FastAPI Event Ticketing",
    "lede": "I built this ticket reservation API for a technical hiring assessment at Aminyx.",
    "context": "The difficult part was handling simultaneous requests for the same remaining tickets without overselling.",
    "contribution": [
      "Built the API using FastAPI, SQLAlchemy and PostgreSQL.",
      "Used transactional row locking to handle competing reservations and background finalization.",
      "Tested concurrent requests with pytest and packaged the service using Docker."
    ],
    "stack": "Python, FastAPI, SQLAlchemy, PostgreSQL, Docker, pytest",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/fastapi-event-ticketing"
      ]
    ],
    "limits": "This was my independent hiring assessment, not a production system."
  },
  "roadsense": {
    "kind": "University of Oulu · individual course project",
    "dates": "Software Defined Systems",
    "title": "RoadSense",
    "lede": "I wrote RoadSense on my own for the Software Defined Systems course at the University of Oulu.",
    "context": "The aim was to replay recorded road vibration data and build a distributed pipeline that could turn those sensor readings into useful information.",
    "contribution": [
      "Used MQTT/Mosquitto to replay readings and separate the signal-processing and road-analysis services.",
      "Stored processed data in PostgreSQL and built a FastAPI API and Streamlit dashboard.",
      "Created Docker Compose and Kubernetes/OpenShift deployment configurations, including TLS-authenticated messaging."
    ],
    "stack": "Python, MQTT, Mosquitto, FastAPI, PostgreSQL, SQLite, Streamlit, Docker Compose, Kubernetes, OpenShift",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/road-sense"
      ],
      [
        "Final course submission",
        "https://github.com/Aliz-f/roadsense-final"
      ]
    ],
    "limits": "This is an exploratory course project using recorded IMU data, not a validated pothole detector or a production service."
  },
  "mlkem": {
    "kind": "University of Oulu · team course project",
    "dates": "Software Development, Maintenance and Operations",
    "title": "ML-KEM Legacy Modernization",
    "lede": "I led this university team project to explore how ML-KEM could help secure a simulated legacy-device, edge gateway and cloud system.",
    "context": "The course required us to modernize an existing system and compare approaches to securing its communication. I was responsible for designing the system and bringing the team’s components together.",
    "contribution": [
      "Designed the architecture and interfaces, and led component integration.",
      "Worked with the team on the containerized legacy, edge and cloud components and authenticated payload protection.",
      "Contributed to the comparative evaluation."
    ],
    "stack": "ML-KEM, authenticated payload protection, Docker, distributed architecture",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/ml-kem-legacy-modernization"
      ]
    ],
    "limits": "This was a simulated academic project. It was not a production modernization."
  },
  "open_code": {
    "kind": "Independent open-source tooling",
    "dates": "AI-assisted engineering",
    "title": "OpenCode Workspace",
    "lede": "I put together a reusable workspace for running different AI coding agents with clearly defined roles.",
    "context": "I wanted to avoid setting up the same agents and development workflow from scratch for each project.",
    "contribution": [
      "Created configurations for specialized agents and documented how to use them.",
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
    "lede": "I evaluated an existing literature-focused RAG API for my individual AI Engineering course project.",
    "context": "Rather than implement another RAG service, I wanted to measure how the existing API performed on a fixed set of questions.",
    "contribution": [
      "Created a reproducible 100-question benchmark.",
      "Evaluated the answers using Ragas and two LLM judges.",
      "Used statistical analysis and offline verification to inspect the results."
    ],
    "stack": "Python, RAG evaluation, Ragas, LLM judges, statistical analysis",
    "evidence": [
      [
        "Public repository",
        "https://github.com/Aliz-f/literature-explorer-evaluation"
      ]
    ],
    "limits": "I evaluated the external API; I did not build that RAG backend. This is a course project, not a peer-reviewed publication."
  },
  "planforge": {
    "kind": "University of Oulu · individual AI Engineering course project",
    "dates": "AI Engineering",
    "title": "PlanForge",
    "lede": "I built PlanForge as an individual AI Engineering course project to help turn software requirements into an architecture and implementation plan.",
    "context": "The workflow separates requirements, design and planning so that each stage can be inspected and checked before continuing.",
    "contribution": [
      "Designed and built the multi-agent workflow.",
      "Implemented the requirements, architecture and planning stages.",
      "Added validation, execution inspection and project memory."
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
    "lede": "I built a small application for experimenting with two collaborating AI agents: a painter and a critic.",
    "context": "Instead of stopping at the first generated image, the critic evaluates it and the painter can use that feedback for another iteration.",
    "contribution": [
      "Developed the agents using Google ADK and LiteLLM.",
      "Implemented tool calls, repeated generation and critique cycles, and execution inspection.",
      "Built the FastAPI application around the workflow."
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
    "lede": "My first master’s research focused on intrusion detection in resource-constrained dew computing environments.",
    "context": "The study compared a lightweight CNN trained centrally with a federated approach in which a server aggregates model updates rather than collecting raw client data.",
    "contribution": [
      "Implemented the 1D-CNN using TensorFlow and federated training using Flower.",
      "Evaluated binary, six-class and fifteen-class classifications with IID and non-IID distributions on Edge-IIoTset.",
      "The published 15-class experiments reached 97.01% centralized accuracy and 96.67% federated accuracy."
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
    "limits": "These figures are experimental results under the published study’s conditions, not production detection accuracy."
  },
  "centralized": {
    "kind": "Research & M.Sc. thesis",
    "dates": "Comparative baselines",
    "title": "Centralized Intrusion Detection",
    "lede": "I built centralized comparison models as part of my federated intrusion detection research.",
    "context": "The central models provided a baseline against which to compare federated training.",
    "contribution": [
      "Implemented and compared 1D-CNN and LightGBM models.",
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
    "limits": "These experiments support the same published study; they are not a separate publication."
  },
  "tv": {
    "kind": "Academic research implementation",
    "dates": "2024",
    "title": "TV Advertisement Scheduling Optimization",
    "lede": "I independently built three components for another researcher’s master’s-thesis project on TV advertisement scheduling at Sharif University of Technology.",
    "context": "The problem combined synthetic scheduling scenarios, an exact mathematical model and search algorithms for finding candidate schedules.",
    "contribution": [
      "Created a synthetic scheduling data generator.",
      "Implemented the mixed-integer linear programming model using CPLEX/DOcplex.",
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
    "limits": "This was a research implementation I developed for another person’s thesis. I did not study or receive a degree at Sharif.",
    "image": {
      "src": "tv-ad-scheduling-optimisation.png",
      "alt": "Television advertisement scheduling optimization illustration"
    }
  },
  "adsb": {
    "kind": "Academic research project",
    "dates": "B.Sc. thesis",
    "title": "ADS-B Aircraft Observation Station",
    "lede": "For my undergraduate thesis, I built a station that receives and displays real-time ADS-B aircraft observations.",
    "context": "The goal was to receive live broadcasts, process them and show the observations in a usable form.",
    "contribution": [
      "Designed and implemented the observation system.",
      "Received the department’s Best B.Sc. Thesis Award for the project."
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
  main.innerHTML=`<article class="case"><header class="case-header"><a class="back" href="../#${back}">← Back to portfolio</a><p class="eyebrow">${esc(c.kind)}</p><h1>${esc(c.title)}</h1><div class="meta"><span class="tag">${esc(c.dates)}</span></div><p class="lede">${esc(c.lede)}</p>${links?`<div class="links intro-links">${links}</div>`:''}${c.image?`<img class="project-image" src="../assets/images/${esc(c.image.src)}" alt="${esc(c.image.alt)}" loading="lazy">`:''}</header><div class="case-body"><section class="case-section"><h2>The project</h2><p>${esc(c.context)}</p></section><section class="case-section"><h2>My contribution</h2><ol class="contributions">${c.contribution.map(item=>`<li>${esc(item)}</li>`).join('')}</ol></section><section class="case-section"><h2>Tools and technologies</h2><div class="skill-list">${skills}</div></section>${c.limits?`<section class="case-section"><h2>Scope and limitations</h2><p>${esc(c.limits)}</p></section>`:''}</div></article>`;
}
addEventListener('hashchange',()=>{renderReadable();window.scrollTo(0,0);});renderReadable();
