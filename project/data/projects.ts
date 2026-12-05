export type ProjectCategory =
  | 'AI & Agentic'
  | 'Enterprise SaaS'
  | 'HealthTech'
  | 'Security & IAM'

export type MockupId =
  | 'authlynk'
  | 'authlynk-audit'
  | 'aiims'
  | 'docurate-export'
  | 'msk-chat'

/**
 * `crop` shows one region of a large screenshot. `size` is the source image's
 * pixel size; `rect` is [x, y, width] of the region to show (height follows the frame's 16:10 ratio).
 */
export type ProjectVisual =
  | { type: 'image'; src: string; alt: string; pan?: 'y' }
  | { type: 'strip'; src: string; alt: string; background: string }
  | {
      type: 'crop'
      src: string
      alt: string
      size: [number, number]
      rect: [number, number, number]
      background: string
    }
  | {
      type: 'stack'
      primary: { src: string; alt: string }
      secondary: { src: string; alt: string }
      device?: { src: string; alt: string }
    }
  | { type: 'mockup'; id: MockupId }

export type Metric = { value: string; label: string }

export type CaseStudy = {
  executiveSummary: string
  meta: { role: string; duration: string; team: string; platform: string }
  impact: [Metric, Metric, Metric]
  problem: { intro: string; points: { title: string; body: string }[] }
  research: {
    intro: string
    methods: string[]
    insights: { source: string; title: string; body: string }[]
    quote?: { text: string; source: string }
  }
  process: {
    intro: string
    flow: { title: string; detail: string }[]
    architecture: { group: string; items: string[] }[]
    decisions: { title: string; body: string }[]
  }
  solution: {
    id: string
    title: string
    summary: string
    bullets: string[]
    visual?: ProjectVisual
  }[]
  takeaways: {
    impact: { title: string; body: string }[]
    learnings: { title: string; body: string }[]
  }
}

export type Project = {
  slug: string
  title: string
  tagline: string
  category: string
  filters: ProjectCategory[]
  summary: string
  problem: string
  solution: string
  metrics: Metric[]
  visual: ProjectVisual
  link?: string
  recognition?: {
    prefix: string
    label: string
    url: string
  }
  caseStudy: CaseStudy
}

export const projectFilters: ('All' | ProjectCategory)[] = [
  'All',
  'AI & Agentic',
  'Enterprise SaaS',
  'HealthTech',
  'Security & IAM',
]

const docurateFrames = {
  src: '/images/docurate-frames.png',
  size: [1146, 1380] as [number, number],
  background: '#ababab',
}

const mskFrames = {
  src: '/images/msk-frames.png',
  size: [1632, 476] as [number, number],
  background: '#767676',
}

export const projects: Project[] = [
  {
    slug: 'docurate',
    title: 'Docurate',
    tagline: 'Unified AI-powered OCR platform',
    category: 'B2B Enterprise SaaS / AI',
    filters: ['Enterprise SaaS', 'AI & Agentic'],
    summary:
      'Reimagining document intelligence across Healthcare, Finance, Supply Chain and HR with automated parsing and gamified validation workflows.',
    problem:
      'Traditional OCR tools fail on handwritten and multi-format documents, causing manual file sharing and slow reviews.',
    solution:
      'An AI parsing platform with Markdown/JSON exports, batch uploads and human-in-the-loop validator workflows.',
    metrics: [
      { value: '~95%', label: 'AI accuracy' },
      { value: '4', label: 'Industries served' },
      { value: '8 wks', label: 'Timeline' },
    ],
    visual: {
      type: 'image',
      src: '/images/docurate-frames.png',
      alt: 'Docurate admin console, create-project modal and validator console screens',
      pan: 'y',
    },
    caseStudy: {
      executiveSummary:
        'Docurate turns messy, handwritten and multi-format documents into clean structured data. I designed the admin and validator consoles so AI does the heavy lifting and people only check what matters.',
      meta: {
        role: 'Lead Product Designer',
        duration: '8 weeks',
        team: '1 PM, 4 engineers, 1 ML lead',
        platform: 'Web (B2B SaaS)',
      },
      impact: [
        { value: '~95%', label: 'AI extraction accuracy' },
        { value: '4', label: 'Industries on one platform' },
        { value: '8 wks', label: 'Research to handoff' },
      ],
      problem: {
        intro:
          'Operations teams in healthcare, finance, supply chain and HR were still retyping documents by hand. Existing OCR tools broke on handwriting, mixed layouts and scanned tables, so every file needed a person to check it.',
        points: [
          {
            title: 'OCR breaks on real documents',
            body: 'Handwritten prescriptions, stamped invoices and multi-column forms produced garbled output that nobody trusted.',
          },
          {
            title: 'Reviews lived in email threads',
            body: 'Files were shared over email and chat for checking, with no audit trail and no idea who had verified what.',
          },
          {
            title: 'Output was not usable downstream',
            body: 'Engineering teams needed structured JSON for their systems, but tools exported flat text or PDFs.',
          },
          {
            title: 'Validation was slow and tiring',
            body: 'Validators scanned whole documents line by line, which led to fatigue, missed errors and slow turnaround.',
          },
        ],
      },
      research: {
        intro:
          'I looked at how documents actually move through each industry, from upload to the system they end up in, and where people lose time along the way.',
        methods: [
          'Stakeholder interviews',
          'Validator shadowing',
          'Competitor audit',
          'Workflow mapping',
          'Document sampling',
        ],
        insights: [
          {
            source: 'Validator shadowing',
            title: 'People only care about the uncertain fields',
            body: 'Validators spent most of their time re-reading fields the AI already got right. They needed the doubtful ones pointed out.',
          },
          {
            source: 'Stakeholder interviews',
            title: 'Every industry groups work differently',
            body: 'Finance grouped by vendor, healthcare by patient and HR by employee. A rigid folder system would not fit everyone.',
          },
          {
            source: 'Competitor audit',
            title: 'No tool showed the source and the output together',
            body: 'Competing tools hid the original scan behind the extracted text, so checking a value meant switching between windows.',
          },
        ],
        quote: {
          text: 'I don\u2019t need to read the whole page. Just show me what the machine wasn\u2019t sure about.',
          source: 'Validator, healthcare operations',
        },
      },
      process: {
        intro:
          'I mapped one end-to-end flow shared by all four industries, then designed two role-based consoles on top of it: Admin for setting up projects and Validator for reviewing them.',
        flow: [
          { title: 'Create project', detail: 'Choose document type and industry template' },
          { title: 'Batch upload', detail: 'Drag in PDFs, scans and photos' },
          { title: 'AI parsing', detail: 'Extract fields with confidence scores' },
          { title: 'Validate', detail: 'Review only the low-confidence fields' },
          { title: 'Export', detail: 'Download Markdown or JSON, or push via API' },
        ],
        architecture: [
          { group: 'Admin console', items: ['All projects', 'Create project', 'Update project', 'All files'] },
          { group: 'Validator console', items: ['Assigned projects', 'Review queue', 'Side-by-side review'] },
          { group: 'Outputs', items: ['Markdown export', 'JSON export', 'Audit history'] },
        ],
        decisions: [
          {
            title: 'Side-by-side review over modal editing',
            body: 'The original scan sits next to the extracted data, so validators check values without losing context.',
          },
          {
            title: 'Confidence-first review queue',
            body: 'Fields are sorted by AI confidence, so attention goes where errors are most likely.',
          },
          {
            title: 'Templates as the project starting point',
            body: 'Admins pick a document type and industry first, which preloads the right fields and keeps setup to one modal.',
          },
        ],
      },
      solution: [
        {
          id: 'console',
          title: 'Admin console',
          summary:
            'A visual project library where admins see every document set at a glance, filter by type and jump into any project.',
          bullets: [
            'Thumbnail cards with project ID, type and progress',
            'Filters for document type and status',
            'One-click entry to update or reassign',
          ],
          visual: {
            type: 'crop',
            ...docurateFrames,
            alt: 'Docurate admin console showing project cards with document thumbnails',
            rect: [30, 278, 360],
          },
        },
        {
          id: 'create',
          title: 'Guided project setup',
          summary:
            'Creating a project is one focused modal: choose a document type, pick an industry template and name it.',
          bullets: [
            'Chip-based document type picker',
            'Industry templates preload extraction fields',
            'Same modal for new and edited projects',
          ],
          visual: {
            type: 'crop',
            ...docurateFrames,
            alt: 'Create project modal with document type and template selection',
            rect: [397, 398, 340],
          },
        },
        {
          id: 'review',
          title: 'Side-by-side validation',
          summary:
            'The original document sits beside its extracted table, so validators can confirm or fix each value in place.',
          bullets: [
            'Source scan and extracted fields in one view',
            'Page thumbnails for multi-page files',
            'Inline editing with change history',
          ],
          visual: {
            type: 'crop',
            ...docurateFrames,
            alt: 'Update project view with extracted table beside the original document',
            rect: [397, 150, 340],
          },
        },
        {
          id: 'export',
          title: 'Structured exports',
          summary:
            'Validated data exports as clean Markdown for people or JSON for systems, ready for downstream tools.',
          bullets: [
            'Toggle between Markdown and JSON preview',
            'Batch download across a whole project',
            'API-ready schema per template',
          ],
          visual: { type: 'mockup', id: 'docurate-export' },
        },
      ],
      takeaways: {
        impact: [
          {
            title: 'Faster, focused validation',
            body: 'Validators now review flagged fields instead of whole documents, which reduces repetitive checking.',
          },
          {
            title: 'One platform, four industries',
            body: 'Template-driven setup let one product serve healthcare, finance, supply chain and HR without custom builds.',
          },
          {
            title: 'Traceable reviews',
            body: 'Moving reviews out of email gave teams a clear audit history of who verified each file.',
          },
        ],
        learnings: [
          {
            title: 'Design for trust, not just accuracy',
            body: 'High model accuracy only mattered once people could see why a field was flagged and fix it quickly.',
          },
          {
            title: 'Make the system flexible',
            body: 'Building on templates instead of fixed screens kept the product adaptable as new industries came on.',
          },
        ],
      },
    },
  },
  {
    slug: 'msk-triage',
    title: 'MSK Triage',
    tagline: 'Conversational UX for AI physiotherapy triage',
    category: 'Healthcare / Conversational AI',
    filters: ['HealthTech', 'AI & Agentic'],
    summary:
      'Remote-first physiotherapy triage aligned with NHS guidelines, combining conversational dialogue with anonymized pose estimation for Range of Motion analysis.',
    problem:
      'Existing remote physio tools compromise privacy with raw video or lack clinical precision for early intervention.',
    solution:
      'A privacy-first conversational triage flow with skeletal keypoint tracking, clinical red-flag categorization and clinician review dashboards.',
    metrics: [
      { value: '85%', label: 'Usability score' },
      { value: '+64%', label: 'Trust score' },
      { value: '12 wks', label: 'Timeline' },
    ],
    recognition: {
      prefix: 'Recognised at the ',
      label: 'Insurance Times Tech & Innovation Awards 2025',
      url: 'https://www.insurancetimes.co.uk/',
    },
    visual: {
      type: 'strip',
      src: '/images/msk-frames.png',
      alt: 'MSK triage flow: guided stretch with pose tracking, completion screen and screening summary dashboard',
      background: '#767676',
    },
    caseStudy: {
      executiveSummary:
        'A remote triage experience for musculoskeletal pain that talks patients through their symptoms and measures movement with anonymised pose tracking. Clinicians get a clear, NHS-aligned summary before the first appointment.',
      meta: {
        role: 'Product & Conversational UX Designer',
        duration: '12 weeks',
        team: '1 physiotherapist advisor, 3 engineers, 1 CV engineer',
        platform: 'Web (desktop & tablet)',
      },
      impact: [
        { value: '85%', label: 'Usability score' },
        { value: '+64%', label: 'Increase in patient trust' },
        { value: '12 wks', label: 'Research to validated prototype' },
      ],
      problem: {
        intro:
          'Patients with back, neck and joint pain often wait weeks for a first physio assessment. Remote tools either record raw video, which patients don\u2019t trust, or use static forms that miss the movement data clinicians need.',
        points: [
          {
            title: 'Privacy concerns stop people using video',
            body: 'Patients didn\u2019t want recordings of themselves at home stored on unknown servers.',
          },
          {
            title: 'Forms miss clinical precision',
            body: 'Questionnaires can\u2019t capture range of motion, so clinicians still had to repeat assessments in person.',
          },
          {
            title: 'Red flags can get buried',
            body: 'Urgent symptoms such as numbness or bladder changes were mixed in with routine answers and easy to overlook.',
          },
          {
            title: 'Long waits make pain worse',
            body: 'Without early guidance, minor issues became chronic before patients were seen.',
          },
        ],
      },
      research: {
        intro:
          'I combined clinical guidance with patient interviews to understand what a safe, trustworthy remote assessment needs to cover.',
        methods: [
          'NHS MSK pathway review',
          'Physiotherapist interviews',
          'Patient interviews',
          'Competitor analysis',
          'Usability testing',
        ],
        insights: [
          {
            source: 'NHS guidelines',
            title: 'Red-flag screening has to come first',
            body: 'NHS MSK pathways expect serious pathology to be ruled out before routine advice, so the conversation needed a safety gate up front.',
          },
          {
            source: 'Patient interviews',
            title: 'Seeing a skeleton, not a video, builds trust',
            body: 'Patients were much more comfortable when they saw that only body keypoints were captured, never their face or home.',
          },
          {
            source: 'Physiotherapist interviews',
            title: 'Clinicians want angles, not footage',
            body: 'Physios said measured range of motion and a structured symptom summary were more useful than watching raw video.',
          },
          {
            source: 'Competitor analysis',
            title: 'Chatbots felt cold and robotic',
            body: 'Existing symptom checkers used long, rigid forms. A warmer, step-by-step conversation reduced drop-off.',
          },
        ],
        quote: {
          text: 'If I can see it\u2019s just dots and lines, not me in my living room, I\u2019m happy to do it.',
          source: 'Patient, usability testing',
        },
      },
      process: {
        intro:
          'The flow mirrors a real first physio appointment: talk about the pain, check for anything urgent, measure movement, then hand a summary to a clinician.',
        flow: [
          { title: 'Conversational intake', detail: 'Location, onset and severity of pain' },
          { title: 'Red-flag gate', detail: 'NHS-aligned safety questions first' },
          { title: 'Guided movement', detail: 'On-screen coaching with a camera preview' },
          { title: 'Pose estimation', detail: 'Anonymised keypoints measure range of motion' },
          { title: 'Clinician summary', detail: 'Triage category and next steps' },
        ],
        architecture: [
          { group: 'Patient flow', items: ['Welcome & consent', 'Symptom chat', 'Red-flag check', 'Movement tests', 'Completion'] },
          { group: 'Clinician dashboard', items: ['Screening summary', 'Range of motion', 'Possible conditions', 'Next steps'] },
          { group: 'Safety layer', items: ['Urgent escalation', 'Privacy controls', 'Audit trail'] },
        ],
        decisions: [
          {
            title: 'Show the skeleton overlay live',
            body: 'Patients see their keypoints while moving, which made it clear that no video is kept.',
          },
          {
            title: 'Red flags stop the flow',
            body: 'Any urgent answer ends the self-assessment and points the patient to urgent care, so safety comes before completion.',
          },
          {
            title: 'One question at a time',
            body: 'Short conversational steps with answer chips replaced long forms and kept people engaged.',
          },
        ],
      },
      solution: [
        {
          id: 'chat',
          title: 'Conversational intake',
          summary:
            'A friendly assistant asks one question at a time, with tap-to-answer chips and an early red-flag safety check.',
          bullets: [
            'Body-area and severity chips',
            'NHS-aligned red-flag questions',
            'Plain-language explanations at every step',
          ],
          visual: { type: 'mockup', id: 'msk-chat' },
        },
        {
          id: 'movement',
          title: 'Guided movement test',
          summary:
            'On-screen prompts coach the patient into position while a reference video shows the movement.',
          bullets: [
            'Picture-in-picture reference pose',
            'Live instructions and timer',
            'Progress shown for each repetition',
          ],
          visual: {
            type: 'crop',
            ...mskFrames,
            alt: 'Patient performing a seated stretch with reference video and timer',
            rect: [0, 75, 300],
          },
        },
        {
          id: 'pose',
          title
