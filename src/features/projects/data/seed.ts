import type { Project } from '@/features/projects/types'

function daysFromNow(days: number): string {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

const owners = [
  'Alex Morgan',
  'Jordan Lee',
  'Sam Rivera',
  'Taylor Chen',
  'Casey Brooks',
]

const seeds: Array<Omit<Project, 'id' | 'createdAt' | 'updatedAt'>> = [
  {
    name: 'Support chatbot fine-tune',
    description:
      'Fine-tune a customer support model on the last 12 months of ticket transcripts.',
    status: 'active',
    priority: 'high',
    dueDate: daysFromNow(12),
    owner: owners[0],
  },
  {
    name: 'Content summarizer',
    description:
      'Build a multi-document summarizer for publishing workflows and editorial briefs.',
    status: 'planned',
    priority: 'medium',
    dueDate: daysFromNow(28),
    owner: owners[1],
  },
  {
    name: 'RAG indexer',
    description:
      'Index product docs into a vector store with incremental sync and quality checks.',
    status: 'active',
    priority: 'critical',
    dueDate: daysFromNow(5),
    owner: owners[2],
  },
  {
    name: 'Prompt library',
    description:
      'Curate reusable prompt templates with review, versioning, and ownership tags.',
    status: 'paused',
    priority: 'low',
    dueDate: daysFromNow(45),
    owner: owners[3],
  },
  {
    name: 'Image generation quota tools',
    description:
      'Dashboards and alerts for monthly image generation usage across workspaces.',
    status: 'completed',
    priority: 'medium',
    dueDate: daysFromNow(-4),
    owner: owners[4],
  },
  {
    name: 'Evaluation harness',
    description:
      'Automated eval suite for hallucination rate, latency, and groundedness scores.',
    status: 'active',
    priority: 'high',
    dueDate: daysFromNow(18),
    owner: owners[0],
  },
  {
    name: 'Voice assistant pilot',
    description:
      'Pilot speech-to-intent flows for internal helpdesk with fallback handoff rules.',
    status: 'planned',
    priority: 'high',
    dueDate: daysFromNow(36),
    owner: owners[1],
  },
  {
    name: 'Dataset labeling sprint',
    description:
      'Label 5k examples for classification quality and disagreement arbitration.',
    status: 'active',
    priority: 'medium',
    dueDate: daysFromNow(9),
    owner: owners[2],
  },
  {
    name: 'Model card generator',
    description:
      'Generate model cards from training metadata, eval results, and risk notes.',
    status: 'archived',
    priority: 'low',
    dueDate: daysFromNow(-40),
    owner: owners[3],
  },
  {
    name: 'Latency budget monitor',
    description:
      'Track p95 latency against SLOs and open incidents when budgets are breached.',
    status: 'active',
    priority: 'critical',
    dueDate: daysFromNow(3),
    owner: owners[4],
  },
  {
    name: 'Safety classifier v2',
    description:
      'Retrain safety classifier with adversarial samples and bilingual coverage.',
    status: 'planned',
    priority: 'critical',
    dueDate: daysFromNow(21),
    owner: owners[0],
  },
  {
    name: 'Agent orchestration UI',
    description:
      'Visual builder for tool-using agents with step tracing and replay support.',
    status: 'paused',
    priority: 'high',
    dueDate: daysFromNow(50),
    owner: owners[1],
  },
  {
    name: 'Embedding cache',
    description:
      'Add Redis-backed embedding cache to cut repeat retrieval cost by 40%.',
    status: 'completed',
    priority: 'medium',
    dueDate: daysFromNow(-12),
    owner: owners[2],
  },
  {
    name: 'Feedback loop service',
    description:
      'Capture thumbs-up/down signals and route them into weekly training batches.',
    status: 'active',
    priority: 'medium',
    dueDate: daysFromNow(15),
    owner: owners[3],
  },
  {
    name: 'PDF knowledge ingest',
    description:
      'Parse and chunk PDF manuals with layout-aware OCR for search grounding.',
    status: 'planned',
    priority: 'high',
    dueDate: daysFromNow(30),
    owner: owners[4],
  },
  {
    name: 'Canary release gates',
    description:
      'Progressive rollout controls for model endpoints with automatic rollback.',
    status: 'active',
    priority: 'critical',
    dueDate: daysFromNow(7),
    owner: owners[0],
  },
  {
    name: 'Persona playground',
    description:
      'Sandbox for experimenting with system prompts and brand tone profiles.',
    status: 'paused',
    priority: 'low',
    dueDate: daysFromNow(60),
    owner: owners[1],
  },
  {
    name: 'Cost attribution report',
    description:
      'Allocate token spend by project, team, and environment for monthly finance.',
    status: 'completed',
    priority: 'high',
    dueDate: daysFromNow(-2),
    owner: owners[2],
  },
  {
    name: 'Multimodal triage bot',
    description:
      'Route screenshot + text support requests to the right specialist queue.',
    status: 'planned',
    priority: 'medium',
    dueDate: daysFromNow(40),
    owner: owners[3],
  },
  {
    name: 'Offline eval packs',
    description:
      'Package golden datasets so reviewers can run evals without production access.',
    status: 'active',
    priority: 'medium',
    dueDate: daysFromNow(11),
    owner: owners[4],
  },
  {
    name: 'Secrets rotation playbook',
    description:
      'Automate API key rotation for model providers with zero downtime cutover.',
    status: 'archived',
    priority: 'high',
    dueDate: daysFromNow(-55),
    owner: owners[0],
  },
  {
    name: 'Citation highlighter',
    description:
      'Highlight source passages in answers and expose confidence per citation.',
    status: 'active',
    priority: 'high',
    dueDate: daysFromNow(14),
    owner: owners[1],
  },
  {
    name: 'Batch transcription jobs',
    description:
      'Queue long-form audio for async transcription with webhook completion events.',
    status: 'planned',
    priority: 'low',
    dueDate: daysFromNow(33),
    owner: owners[2],
  },
  {
    name: 'Policy compliance scanner',
    description:
      'Scan prompts and outputs against internal policy rules before publish.',
    status: 'paused',
    priority: 'critical',
    dueDate: daysFromNow(8),
    owner: owners[3],
  },
]

export function createSeedProjects(): Project[] {
  const now = new Date().toISOString()
  return seeds.map((seed, index) => ({
    ...seed,
    id: `prj_${String(index + 1).padStart(3, '0')}`,
    createdAt: now,
    updatedAt: now,
  }))
}
