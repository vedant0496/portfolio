export const profile = {
  name: 'Vedant Kaushik',
  role: 'AI & Backend Engineer',
  location: 'Gurugram, IN',
  email: 'vedant.1610183@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/vedant0496' },
    { label: 'GitHub', href: 'https://github.com/vedant0496' },
  ],
};

export const stats = [
  { value: 6, suffix: '+', label: 'Years shipping production backends' },
  { value: 5, suffix: 'M', label: 'Subscribers migrated from 4G to 5G' },
  { value: 11, label: 'MCP servers behind one RCA agent' },
  { value: 4, prefix: '<', suffix: '%', label: 'Alert false positives, down from ~20%' },
];

// Flow steps marked `planned` are on the roadmap but not built yet.
export const projects = [
  {
    slug: 'argus',
    title: ['Argus'],
    kind: 'Open source · In development',
    period: '2026',
    summary:
      'Incident intelligence for distributed systems. Argus takes in metrics, logs and change events, streams them through Kafka, and is growing into a pipeline that detects anomalies, groups them into incidents and asks an LLM agent for a cited root cause.',
    flow: [
      { step: 'Ingest', detail: 'FastAPI · API keys · Redis rate limits' },
      { step: 'Stream', detail: 'Redpanda / Kafka, keyed by series' },
      { step: 'Detect', detail: 'Online baselines per series', planned: true },
      { step: 'Correlate', detail: 'Anomalies → one incident', planned: true },
      { step: 'Explain', detail: 'LLM agent + runbook RAG', planned: true },
    ],
    metrics: [
      { value: '51.6k', label: 'points/s per replica in load tests' },
      { value: '2 / 7', label: 'roadmap sprints shipped' },
    ],
    tags: ['FastAPI', 'Kafka', 'Redis', 'TimescaleDB', 'LLM agents'],
    link: { label: 'Read the code', href: 'https://github.com/vedant0496/argus' },
  },
  {
    slug: 'rca-agent',
    title: ['Autonomous', 'RCA Agent'],
    kind: 'Developer tooling · Ciena',
    period: '2024 — now',
    summary:
      'Turns GitHub Copilot into a read-only root-cause analyst for Blue Planet. Point it at a failing build, a ticket or a live site; it checks a knowledge graph of the codebase, pulls evidence through MCP tools and writes a report where every claim traces back to YAML evidence.',
    flow: [
      { step: 'Ask', detail: 'One command in Copilot Chat' },
      { step: 'Locate', detail: 'Knowledge graph of the codebase' },
      { step: 'Gather', detail: 'CI · Jira · code search · live site' },
      { step: 'Verify', detail: 'Falsify first, then write' },
      { step: 'Report', detail: 'YAML evidence + Markdown' },
    ],
    metrics: [
      { value: '11', label: 'MCP servers, read-only by contract' },
      { value: '95%', label: 'smaller prompt codebase (7,900 → 400 lines)' },
    ],
    tags: ['MCP', 'GitHub Copilot', 'Knowledge graph', 'Qdrant', 'Python'],
  },
  {
    slug: 'ai-studio',
    title: ['AI Studio', 'MCP Platform'],
    kind: 'Agent platform · Ciena',
    period: '2024 — now',
    summary:
      'Core contributor to Ciena’s enterprise agent-building platform. I led the MCP move from SSE to Streamable HTTP, upgraded to FastMCP 4, added human approval for every write call, and rebuilt knowledge-base ingestion around direct uploads to object storage.',
    flow: [
      { step: 'Agent', detail: 'LangGraph, exposed over A2A' },
      { step: 'Transport', detail: 'Streamable HTTP · FastMCP 4' },
      { step: 'Approve', detail: 'MCP elicitation, human in the loop' },
      { step: 'Act', detail: 'Write API call, stateless across replicas' },
      { step: 'Ground', detail: 'Knowledge base on Qdrant' },
    ],
    metrics: [
      { value: 'FastMCP 4', label: 'upgrade, plus SSE → Streamable HTTP' },
      { value: 'Every', label: 'write call gated by human approval' },
    ],
    tags: ['FastAPI', 'FastMCP', 'LangGraph', 'Qdrant', 'Kubernetes'],
  },
  {
    slug: 'aiops-rag',
    title: ['AIOps RAG', 'Alert Triage'],
    kind: 'AIOps · Ciena',
    period: '2024 — now',
    summary:
      'A production RAG pipeline that reads runbooks and incident history to triage live network alerts. An LLM-as-judge evaluation loop drove the prompt work that cut false positives by roughly five times.',
    flow: [
      { step: 'Alert', detail: 'Live network telemetry' },
      { step: 'Retrieve', detail: 'Runbooks + incident history' },
      { step: 'Triage', detail: 'LLM reasoning over evidence' },
      { step: 'Judge', detail: 'LLM-as-judge evaluation' },
      { step: 'Route', detail: 'Automated investigation' },
    ],
    metrics: [
      { value: '<4%', label: 'false positives, down from ~20%' },
      { value: '70%+', label: 'of routine alert investigation automated' },
    ],
    tags: ['RAG', 'LangChain', 'Vector DB', 'LLM evaluation', 'Python'],
  },
  {
    slug: 'cicd-remediation',
    title: ['Self-healing', 'CI/CD'],
    kind: 'CI/CD automation · Ciena',
    period: '2024 — now',
    summary:
      'A LangGraph multi-agent system that diagnoses CI/CD failures, drafts the fix, opens the pull request and updates the ticket. Staged human approval sits in front of anything that changes production.',
    flow: [
      { step: 'Fail', detail: 'Pipeline failure detected' },
      { step: 'Diagnose', detail: 'LangGraph agents + MCP tools' },
      { step: 'Fix', detail: 'Code change drafted' },
      { step: 'Propose', detail: 'Pull request + Jira update' },
      { step: 'Approve', detail: 'Staged human sign-off' },
    ],
    metrics: [
      { value: '40%', label: 'better deployment pipeline efficiency' },
      { value: '0', label: 'unintended production changes in 6 months' },
    ],
    tags: ['LangGraph', 'MCP', 'GitHub API', 'Jira API', 'Kubernetes'],
  },
  {
    slug: 'naas',
    title: ['Conversational', 'NaaS'],
    kind: 'Telecom automation PoC',
    period: '2024 — now',
    summary:
      'A Network-as-a-Service proof of concept for a tier-1 telco. Service orders flow from TMF 641 through Blue Planet, TOSCA plans and Camunda BPMN into inventory. A chat agent handles bandwidth changes and asks for confirmation before anything destructive.',
    flow: [
      { step: 'Chat', detail: 'Langflow agent · LiteLLM' },
      { step: 'Tools', detail: 'FastMCP server' },
      { step: 'Order', detail: 'TMF 641 service order' },
      { step: 'Orchestrate', detail: 'TOSCA plans · Camunda BPMN' },
      { step: 'Record', detail: 'BPI inventory' },
    ],
    metrics: [
      { value: 'Zero-touch', label: 'wavelength and EPL service lifecycle' },
      { value: 'Human', label: 'confirmation before destructive operations' },
    ],
    tags: ['TMF 641', 'Camunda', 'FastMCP', 'Langflow', 'LiteLLM'],
  },
  {
    slug: 'subscriber-migration',
    title: ['4G → 5G', 'Migration'],
    kind: '5G core · Ciena',
    period: '2022 — 23',
    summary:
      'A parallel Kafka and Kubernetes pipeline that moved subscribers from the legacy 4G HSS to the 5G UDM core inside strict maintenance windows, with a rate limiter that kept bursts from overwhelming the target system.',
    flow: [
      { step: 'Source', detail: 'Legacy 4G HSS' },
      { step: 'Partition', detail: 'IMSI ranges' },
      { step: 'Queue', detail: 'Kafka work queues' },
      { step: 'Throttle', detail: 'Redis token bucket (Lua)' },
      { step: 'Target', detail: '5G UDM core' },
    ],
    metrics: [
      { value: '5M', label: 'subscribers migrated' },
      { value: '2M/hr', label: 'devices per hour at peak throughput' },
    ],
    tags: ['Kafka', 'Kubernetes', 'Redis', 'Lua', '5G core'],
  },
];

export const timeline = [
  {
    period: '2024 — Now',
    role: 'Senior Software Engineer',
    track: 'AI & Systems',
    company: 'Ciena',
    focus: ['AI agents', 'MCP', 'Retrieval', 'Kubernetes'],
    description:
      'Build backend and infrastructure features for Blue Planet AI Studio, including MCP hosting, knowledge-base ingestion and evaluation pipelines. Developed AI-assisted troubleshooting workflows that connect CI and telemetry evidence with runbooks to help engineers investigate failures.',
  },
  {
    period: '2022 — 2023',
    role: 'Software Engineer',
    track: 'Backend & Data',
    company: 'Ciena',
    focus: ['Kafka', 'Telecom orchestration', 'Python', 'AWS'],
    description:
      'Built distributed workflows for subscriber migration, 5G service orchestration and zero-touch fiber provisioning. Added resilience and cross-service tracing to a shared Python SDK so teams could follow requests across HTTP and Kafka.',
  },
  {
    period: '2020 — 2021',
    role: 'Software Engineer',
    track: 'Backend',
    company: 'Nagarro',
    focus: ['Django', 'Flask', 'PostgreSQL'],
    description:
      'Built Python CRM backends with Django and Flask. Improved throughput with concurrent processing and optimized PostgreSQL queries and schemas as business data volumes grew.',
  },
];

export const stack = [
  'LangGraph',
  'MCP',
  'FastAPI',
  'Kafka',
  'Kubernetes',
  'Qdrant',
  'Langfuse',
  'Python',
  'Helm',
  'PostgreSQL',
  'Redis',
  'OpenTelemetry',
  'AWS EKS',
  'A2A',
];
