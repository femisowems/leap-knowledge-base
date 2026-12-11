import { createClient } from 'next-sanity'

const seedingClient = createClient({
  projectId: '57codmsc',
  dataset: 'production',
  apiVersion: '2024-04-12',
  useCdn: false,
  token: process.env.SANITY_AUTH_TOKEN // Provided by 'sanity exec --with-user-token'
})

/**
 * LEAP sample content seed.
 *
 * 10 categories: 5 "real" categories populated with public information about
 * LEAP Legal Software (sourced from leaplegalsoftware.com), and 5 "Demo Ideas"
 * categories showcasing ideal/demo concepts. Demo Ideas articles are concepts,
 * not existing LEAP features, and are labelled as such in their copy.
 *
 * Idempotent: deterministic IDs + createOrReplace. The 10 original generic
 * seeded categories/articles are deleted in the same run. To revert to the
 * generic content, run `npm run seed` (scripts/seed_content.ts) — note it
 * does not delete these LEAP documents; remove them in Studio if needed.
 */

type Section = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

type Article = {
  title: string
  sections: Section[]
  callout: { type: 'info' | 'tip'; text: string }
}

type Category = {
  title: string
  description: string
  articles: Article[]
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

let keyCounter = 0
const nextKey = (prefix: string) => `${prefix}-${keyCounter++}`

const textBlock = (style: 'normal' | 'h2', text: string) => ({
  _type: 'block',
  _key: nextKey('block'),
  style,
  markDefs: [],
  children: [{ _key: nextKey('span'), _type: 'span', text, marks: [] }]
})

const bulletBlock = (text: string) => ({
  _type: 'block',
  _key: nextKey('block'),
  style: 'normal',
  listItem: 'bullet',
  level: 1,
  markDefs: [],
  children: [{ _key: nextKey('span'), _type: 'span', text, marks: [] }]
})

const articleBody = (article: Article) => {
  const body: Record<string, unknown>[] = []
  for (const section of article.sections) {
    body.push(textBlock('h2', section.heading))
    for (const paragraph of section.paragraphs ?? []) {
      body.push(textBlock('normal', paragraph))
    }
    for (const bullet of section.bullets ?? []) {
      body.push(bulletBlock(bullet))
    }
  }
  body.push({
    _type: 'callout',
    _key: nextKey('callout'),
    type: article.callout.type,
    text: article.callout.text
  })
  return body
}

const categories: Category[] = [
  // ---------------------------------------------------------------------------
  // REAL categories — public information from leaplegalsoftware.com
  // ---------------------------------------------------------------------------
  {
    title: 'Getting Started with LEAP',
    description:
      'Sample content populated with public information about LEAP Legal Software: what the platform is and how the electronic matter works.',
    articles: [
      {
        title: 'What Is LEAP? One System for the Whole Firm',
        sections: [
          {
            heading: 'An all-in-one legal practice platform',
            paragraphs: [
              'LEAP is a cloud-based legal practice management platform built for law firms. Instead of stitching together separate tools for matters, documents, accounting, and billing, LEAP brings them into one synchronized system, hosted on AWS with Canadian firm data stored in Canada.',
              'The idea is simple: everything about a client file lives in one place, and every part of the system works from the same information. Update a client detail once, and documents, forms, and invoices reflect it.'
            ]
          },
          {
            heading: 'What is included',
            bullets: [
              'Matter and case management with an electronic file for every client matter',
              'Document automation and management, including thousands of automated court and government forms',
              'Matter-based legal accounting, trust accounting, billing, and time recording',
              'Reporting, a mobile app with automatic time capture, and multi-factor authentication',
              'A legal AI suite — LawY, Matter AI, AI Prompt Templates, and Generator — included in subscriptions'
            ]
          },
          {
            heading: 'Who it is for',
            paragraphs: [
              'LEAP is designed for small and mid-sized law firms across practice areas such as family law, conveyancing, civil litigation, estates, personal injury, criminal, business, and immigration. It is sold as a per-user subscription, with product demos available instead of a free trial.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      },
      {
        title: 'The Electronic Matter: Your Single Source of Truth',
        sections: [
          {
            heading: 'One file for everything',
            paragraphs: [
              'At the centre of LEAP is the electronic matter: a single digital file that holds a matter\u2019s documents, emails, client data, accounting, and history. Correspondence and documents are saved to the matter automatically, so the file builds itself as the team works.'
            ]
          },
          {
            heading: 'Why it matters day to day',
            bullets: [
              'No hunting through inboxes or shared drives — the matter file is the record',
              'Anyone with permission can pick up a file and see the full picture',
              'Client and matter details flow into forms, precedents, and invoices without re-typing',
              'The same matter is available in the office, at home, or on mobile'
            ]
          },
          {
            heading: 'Paperless by default',
            paragraphs: [
              'Because the electronic matter is the source of truth, firms can run paperless files with confidence: what is in LEAP is the complete, current record of the matter, from first intake to final bill.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      }
    ]
  },
  {
    title: 'Matter & Document Management',
    description:
      'Sample content populated with public information about LEAP Legal Software: automated forms, precedents, and Microsoft 365 document workflows.',
    articles: [
      {
        title: 'Automated Court Forms and Precedents',
        sections: [
          {
            heading: 'Thousands of maintained forms',
            paragraphs: [
              'LEAP includes thousands of automated court and government forms and precedents, tailored by province and practice area. When forms change, the library is updated centrally, so firms are not maintaining their own templates by hand.'
            ]
          },
          {
            heading: 'Populated from the matter',
            paragraphs: [
              'Forms and precedents draw their details from the electronic matter — client names, addresses, matter numbers, and key dates are filled in automatically. That removes repetitive typing and the copy-and-paste errors that come with it.'
            ],
            bullets: [
              'Consistent documents across the whole firm, not per-lawyer templates',
              'Less time drafting routine documents, more time on legal work',
              'Province-specific forms for Canadian practice areas'
            ]
          },
          {
            heading: 'Across practice areas',
            paragraphs: [
              'The library spans family law, real estate and conveyancing, civil litigation, estates and probate, wills and powers of attorney, and more, so most of a firm\u2019s routine paperwork starts from a maintained, automated precedent.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      },
      {
        title: 'Document Automation with Microsoft 365',
        sections: [
          {
            heading: 'Work where you already work',
            paragraphs: [
              'LEAP integrates with Microsoft 365, so lawyers draft in Word, calculate in Excel, and manage email in Outlook while everything stays connected to the electronic matter. Documents and emails are saved back to the file without manual filing.'
            ]
          },
          {
            heading: 'From matter data to finished document',
            bullets: [
              'Precedents merge client and matter details directly into Word documents',
              'Outlook email is captured to the matter, keeping correspondence with the file',
              'Excel calculations stay linked to the matter they belong to',
              'Version history lives with the document, not in someone\u2019s downloads folder'
            ]
          },
          {
            heading: 'One workflow, not five',
            paragraphs: [
              'The point of the integration is removing the seams: drafting, emailing, and filing happen in the tools the team already knows, while LEAP keeps the matter record complete behind the scenes.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      }
    ]
  },
  {
    title: 'Legal AI',
    description:
      'Sample content populated with public information about LEAP Legal Software: LawY, Matter AI, and AI Prompt Templates.',
    articles: [
      {
        title: 'LawY: Verified AI Legal Research',
        sections: [
          {
            heading: 'AI research inside LEAP',
            paragraphs: [
              'LawY is LEAP\u2019s AI legal research and drafting assistant. It helps with legal research, drafting, and documents such as affidavits, and it is included in LEAP subscriptions at no extra cost.'
            ]
          },
          {
            heading: 'Optional lawyer verification',
            paragraphs: [
              'What sets LawY apart is verification: answers can optionally be checked by qualified Canadian lawyers, giving firms a human-verified layer over AI output before it is relied on. LawY rolled out in Canada starting in Ontario, then British Columbia.'
            ]
          },
          {
            heading: 'Part of a broader AI suite',
            bullets: [
              'LawY — AI legal research and drafting with optional verification',
              'Matter AI — ask questions of the matter file itself',
              'AI Prompt Templates — matter-specific first drafts of pleadings and documents',
              'Generator — AI document and template generation'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      },
      {
        title: 'Matter AI: Chat With Your File',
        sections: [
          {
            heading: 'Ask the matter, get answers',
            paragraphs: [
              'Matter AI lets you chat with a matter file. It analyses the documents and correspondence already in the electronic matter and answers questions from that material — timelines, key facts, what was agreed, what is outstanding.'
            ]
          },
          {
            heading: 'Useful moments',
            bullets: [
              'Getting up to speed on a file you have inherited',
              'Preparing for a client call or court appearance',
              'Summarising long correspondence threads',
              'Checking details without re-reading the whole file'
            ]
          },
          {
            heading: 'Grounded in your documents',
            paragraphs: [
              'Because Matter AI works from the matter\u2019s own documents, its answers are grounded in the file rather than the open internet — the electronic matter being the single source of truth is what makes this possible.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      },
      {
        title: 'AI Prompt Templates for Drafting',
        sections: [
          {
            heading: 'First drafts, faster',
            paragraphs: [
              'AI Prompt Templates generate matter-specific first drafts of pleadings and other documents. Instead of starting from a blank page or an old file, the draft is built around the matter at hand.'
            ]
          },
          {
            heading: 'How it fits the workflow',
            bullets: [
              'Choose a template for the document you need',
              'The draft is shaped by the matter\u2019s details',
              'Review, edit, and finalise in Word, saved to the electronic matter',
              'Pairs with automated forms and precedents for routine documents'
            ]
          },
          {
            heading: 'AI with a lawyer in the loop',
            paragraphs: [
              'The templates are a starting point, not a substitute for judgment: the lawyer reviews and owns the final document, with AI removing the blank-page stage of drafting.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      }
    ]
  },
  {
    title: 'Accounting & Billing',
    description:
      'Sample content populated with public information about LEAP Legal Software: trust accounting, time recording, and getting paid.',
    articles: [
      {
        title: 'Matter-Based Trust Accounting',
        sections: [
          {
            heading: 'Accounting built for law firms',
            paragraphs: [
              'LEAP\u2019s accounting is matter-based: every transaction is tied to a client matter, which is how law firm bookkeeping actually works. Trust accounting and reconciliations are built in, alongside accounts receivable and firm reporting.'
            ]
          },
          {
            heading: 'What is covered',
            bullets: [
              'Trust accounting with reconciliations',
              'Matter-based ledgers, so balances are visible per file',
              'Accounts receivable and billing from the same system as the matter',
              'Reporting for the firm without exporting to separate software',
              'Integrations with QuickBooks Online and Xero where firms use them'
            ]
          },
          {
            heading: 'Why matter-based matters',
            paragraphs: [
              'When accounting lives with the matter, questions like "what is in trust for this client?" or "what is outstanding on this file?" are answered in seconds, from the file itself — not reconstructed from a separate ledger at month end.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      },
      {
        title: 'Time Recording and Getting Paid Faster',
        sections: [
          {
            heading: 'Capture time as you work',
            paragraphs: [
              'LEAP\u2019s mobile app records time automatically as you work, so billable minutes are captured on the go instead of reconstructed at the end of the week. Time entries land against the right matter, ready for invoicing.'
            ]
          },
          {
            heading: 'From time entry to payment',
            bullets: [
              'Automatic mobile time recording against matters',
              'Invoices generated from recorded time and matter balances',
              'Online payments by card and pre-authorized debit (PAD)',
              'Accounts receivable visibility so follow-up is timely'
            ]
          },
          {
            heading: 'The compounding effect',
            paragraphs: [
              'Firms typically lose revenue in the gaps: unrecorded time, slow invoicing, slow payment. Capturing time automatically and offering online payment closes those gaps in one workflow.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      }
    ]
  },
  {
    title: 'Practice Areas & Integrations',
    description:
      'Sample content populated with public information about LEAP Legal Software: family law, conveyancing, and the integration ecosystem.',
    articles: [
      {
        title: 'LEAP for Family Law and Conveyancing',
        sections: [
          {
            heading: 'Family law with DivorceMate',
            paragraphs: [
              'For family law, LEAP works with DivorceMate, bringing its calculations and forms into the matter workflow. Financial statements, support calculations, and court forms draw on the same client and matter data as the rest of the file.'
            ]
          },
          {
            heading: 'Conveyancing with Closer',
            paragraphs: [
              'For real estate, Closer handles conveyancing end to end — sale and refinance files managed inside the same system as the rest of the practice, rather than a separate conveyancing silo.'
            ]
          },
          {
            heading: 'One system across the firm',
            bullets: [
              'Family, conveyancing, litigation, estates, and more in one platform',
              'Province-tailored forms and precedents per practice area',
              'Estates and probate support including Estatesearch Canada',
              'Shared client data, accounting, and AI tools across every department'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      },
      {
        title: 'Extending LEAP: Integrations and Marketplace',
        sections: [
          {
            heading: 'Connected to the tools firms use',
            paragraphs: [
              'LEAP integrates with the software around a law firm: Microsoft 365 for documents and email, QuickBooks Online and Xero for accounting, InfoTrack for searches and filing, and LawConnect for client document requests.'
            ]
          },
          {
            heading: 'The LEAP Marketplace',
            paragraphs: [
              'Beyond the core integrations, the LEAP Marketplace offers additional apps that extend the platform, so firms can add capabilities without leaving the matter-centred workflow.'
            ],
            bullets: [
              'Microsoft 365 — Word, Excel, and Outlook connected to the matter',
              'QuickBooks Online and Xero — accounting integrations',
              'InfoTrack — searches and e-filing',
              'LawConnect — secure client document requests',
              'Marketplace apps for specialised needs'
            ]
          },
          {
            heading: 'Why integration depth matters',
            paragraphs: [
              'Every disconnected tool is a place where the file record can drift. Integrations that write back to the electronic matter keep one source of truth while letting firms keep the tools they like.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Sample article populated with public information from leaplegalsoftware.com, as part of a headless CMS demo.'
        }
      }
    ]
  }
]

// -----------------------------------------------------------------------------
// DEMO IDEAS categories — concepts by Femi, NOT existing LEAP features.
// Each article is labelled as a demo idea in its copy.
// -----------------------------------------------------------------------------
const demoCategories: Category[] = [
  {
    title: 'Demo Ideas: Headless CMS',
    description:
      'Demo ideas (concepts, not LEAP features): what a Storyblok-powered marketing site could do — component libraries, visual editing, localization, and personalization.',
    articles: [
      {
        title: 'Storyblok-Powered Marketing Pages',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. Marketing pages assembled from a Storyblok component library (bloks): hero, feature grid, testimonial wall, pricing table, FAQ accordion, demo-booking CTA. The marketing team composes landing pages in the visual editor with live preview, while developers own the components, design tokens, and performance budget.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Component library with typed fields — every blok validated, no broken layouts',
              'Visual editor with live preview and click-to-edit on the real page',
              'Draft/publish workflow with scheduled releases for campaigns',
              'Reusable global blocks: one testimonial updated everywhere at once',
              'Asset manager with focal-point cropping and automatic WebP/AVIF',
              'Content relationships: practice-area pages pull in related features, articles, and webinars automatically'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Next.js front end rendering Storyblok stories via the Content Delivery API, with the Storyblok Bridge for preview. Components map 1:1 to bloks, styled from a shared design-token file so light/dark themes and brand updates propagate everywhere. Webhooks trigger incremental revalidation, so published changes appear in seconds without a full rebuild.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Campaign pages ship in hours instead of sprint cycles, regional teams reuse proven components instead of forking pages, and the site stays fast and consistent because every block is engineered once.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for a headless CMS marketing site — not an existing LEAP feature.'
        }
      },
      {
        title: 'One Content Model, Every Region',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. One structured content model serving Canada, the US, Australia, and the UK: shared components and copy where the product is the same, regional overrides where law, forms, or terminology differ.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Locale-aware routing (/ca, /us, /au, /uk) with hreflang generated from the CMS',
              'Field-level localization: translate the headline, inherit the layout',
              'Region-specific proof points: Canadian data residency on /ca, local testimonials per market',
              'Terminology swaps handled in content (conveyancing vs real estate closing), not code forks',
              'Fallback rules so an untranslated page degrades gracefully instead of 404ing',
              'Per-region SEO metadata, OG images, and structured data from the same story'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Storyblok internationalization with dimension-based locales, a Next.js middleware layer resolving region from URL and geo signals, and a translation workflow that flags stale locales when the source story changes. Analytics segmented by region so each market sees its own funnel.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'LEAP already sells into multiple countries with province- and state-specific forms. A single content model keeps global campaigns coherent while letting each region speak its own legal language.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for multi-region content — not an existing LEAP feature.'
        }
      },
      {
        title: 'Personalization by Practice Area',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. The homepage and feature pages adapt to the visitor\u2019s practice area: a family lawyer arriving from a DivorceMate campaign sees family-law proof points first; a conveyancer sees Closer. Personalization rules live in the CMS, not in code deploys.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'UTM- and referrer-aware hero variants (campaign, practice area, firm size)',
              'Returning-visitor memory: last viewed practice area resurfaces in nav and CTAs',
              'Audience segments synced from Pardot lists for known prospects',
              'A/B testing built into the same layer: headline, CTA, and social-proof experiments with statistical guardrails',
              'Holdout groups so marketing can prove personalization lift, not just assume it',
              'Privacy-first: consent-aware, no personalization before opt-in where required'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Edge middleware assigns a segment, Storyblok delivers variant bloks per segment, and experiments report into GA4 with server-side event forwarding. Editors preview every variant in the visual editor before launch.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Law firms buy for their practice area, not for "legal software" in general. Showing the right proof in the first screen is the cheapest conversion lift available.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Demo idea: a concept showcase by Femi for personalization and A/B testing — not an existing LEAP feature.'
        }
      },
      {
        title: 'Building With the Marketing Team: Requests, Previews and Fast Turnarounds',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. The web developer sits inside Marketing, so the workflow is built for collaboration: a lightweight intake for requests, staging previews the team can click through, and a shared component library that turns "can we have a page for this campaign?" into same-week delivery.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Request intake that captures goal, audience, deadline, and success metric up front',
              'Staging preview links for every change — the team reviews the real page, not screenshots',
              'Shared Storyblok component library: marketing assembles, development extends',
              'Weekly iteration loop: analytics review → hypothesis → test → ship',
              'A visible roadmap board so priorities are negotiated, not guessed',
              'Design and copy reviews in the CMS with comments on the actual blocks'
            ]
          },
          {
            heading: 'How it would work day to day',
            paragraphs: [
              'Small changes ship through the visual editor without a developer. Bigger ideas get a preview build within days, measured against the metric named at intake. Wins become components; losses become learnings documented next to the experiment.'
            ]
          },
          {
            heading: 'Why it matters',
            paragraphs: [
              'The best marketing sites are built by a team sport: marketers who can publish safely, a developer who removes friction, and analytics closing the loop. This is the working style this demo was built to show.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Demo idea: a concept showcase by Femi for collaborative marketing-web workflow — not an existing LEAP feature.'
        }
      }
    ]
  },
  {
    title: 'Demo Ideas: Tracking & Attribution',
    description:
      'Demo ideas (concepts, not LEAP features): server-side tracking with GTM and Meta CAPI, consent mode, Pardot/Salesforce attribution, and GA4 dashboards.',
    articles: [
      {
        title: 'Google Tag Manager: Containers, Data Layer and Server-Side Tagging',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. Google Tag Manager as the single control plane for every tag on the marketing site: web container for browser tags, server container for first-party, server-side delivery — including Meta Conversions API (CAPI) — so demo bookings and form submits are measured accurately even with ad blockers, ITP, and cookie loss.'
            ]
          },
          {
            heading: 'Container strategy',
            bullets: [
              'One web container per property, one server container on a first-party subdomain',
              'Environments for dev/staging/production so tags are tested before they touch live traffic',
              'Workspaces per campaign or team member — no overwriting each other\u2019s changes',
              'Naming conventions and folders (GA4, Ads, Meta, Pardot) so the container stays auditable',
              'Versioning with named, described releases and one-click rollback'
            ]
          },
          {
            heading: 'The data layer, done properly',
            paragraphs: [
              'A documented data layer is the contract between the site and marketing: page type, practice area, region, firm size, and conversion events pushed in a consistent schema from the Next.js app — never scraped from the DOM by fragile CSS selectors.'
            ],
            bullets: [
              'Typed event schema shared between developers and marketers',
              'Custom events for demo_booked, form_submit, resource_download, tool_completed',
              'Consent state pushed before any tag fires',
              'Automated data-layer tests in CI so a redesign cannot silently break tracking'
            ]
          },
          {
            heading: 'Server-side tagging and Meta CAPI',
            bullets: [
              'Deduplicated browser + server events (shared event_id) for Meta and Google Ads',
              'First-party cookies set server-side for longer attribution windows',
              'Enhanced conversions with hashed, consented identifiers',
              'Consent Mode v2: tags respect regional consent states automatically',
              'Event taxonomy as code: one schema for page_view, demo_booked, form_submit, resource_download',
              'Monitoring alerts when event volume drops — broken tracking caught in hours, not quarters',
              'Preview and debug workflow: Tag Assistant on staging, event-shape checks before publish',
              'Tag governance: who can publish, change log reviewed like code'
            ]
          },
          {
            heading: 'Consent mode',
            paragraphs: [
              'Consent Mode v2 wired through GTM: tags read the visitor\u2019s consent state by region, ad and analytics storage adapt automatically, and modelled conversions fill the gaps where consent is withheld — compliant measurement instead of no measurement.'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'A GTM server container on a first-party subdomain, the Next.js site sending events to it, and CAPI forwarding to Meta with deduplication keys. Consent state flows from the banner into every event, and QA runs through tag preview plus automated event-shape tests in CI.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Paid campaigns for legal software are expensive per click. Accurate conversion signals are what let ad platforms optimise toward firms that actually book demos — and let marketing prove which spend works.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for server-side tracking — not an existing LEAP feature.'
        }
      },
      {
        title: 'Pardot Forms With Salesforce Attribution',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. Every form on the marketing site — demo request, webinar signup, gated resource — writes clean, attributed data into Pardot (Marketing Cloud Account Engagement) and Salesforce, with first-touch and last-touch campaign data preserved.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Progressive profiling: ask less up front, enrich over repeat visits',
              'UTM and referrer capture stored on the prospect, not lost in a cookie',
              'Practice-area and firm-size fields mapped to Salesforce for routing and scoring',
              'Instant demo-booking handoff: form submit books the meeting, no email tag',
              'Spam defence that does not punish humans: honeypots, timing checks, risk-based CAPTCHA',
              'Form analytics: field-level drop-off so marketing can shorten what hurts'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Headless form components posting to Pardot form handlers with hidden attribution fields, server-side validation, and a Salesforce sync audit dashboard. Every form is a CMS blok, so new landing pages inherit tracking by default.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Attribution is how a marketing team defends budget. Clean Pardot/Salesforce data turns "the website generated leads" into "this campaign, this practice area, this revenue."'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Demo idea: a concept showcase by Femi for Pardot/Salesforce attribution — not an existing LEAP feature.'
        }
      },
      {
        title: 'Google Analytics (GA4) for the Marketing Team',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. Google Analytics 4 set up as the marketing team\u2019s source of truth: clean events and conversions, explorations that answer real questions, Search Console linked, and dashboards people actually open.'
            ]
          },
          {
            heading: 'Events and conversions',
            bullets: [
              'Recommended events plus custom ones: demo_booked, form_submit, resource_download, tool_completed',
              'Key events (conversions) defined once, shared with Google Ads for bidding',
              'Custom dimensions: practice area, region, firm size, campaign, content type',
              'Enhanced measurement tuned — scrolls and outbound clicks that mean something',
              'Cross-domain and subdomain measurement stitched (site, blog, booking flow)',
              'DebugView and real-time reports used in QA before every campaign launch'
            ]
          },
          {
            heading: 'Explorations and attribution',
            bullets: [
              'Funnel explorations: landing → feature page → demo form → booked, by segment',
              'Path exploration: what do firms that book actually read first?',
              'Data-driven attribution with lookback windows matched to a considered B2B purchase',
              'Advertising snapshot: which campaigns assist, not just last-click',
              'Audience building for remarketing by practice area and intent'
            ]
          },
          {
            heading: 'Search Console and content insight',
            paragraphs: [
              'GA4 linked to Google Search Console joins queries to behaviour: which searches bring firms that convert, which high-impression pages underperform, and where new content should go. Content performance ranked by assisted conversions, not pageviews, drives the refresh-and-prune cycle.'
            ]
          },
          {
            heading: 'Dashboards marketing actually opens',
            bullets: [
              'Funnel view: landing → feature page → demo form → booked, by practice area and region',
              'Content performance: articles ranked by assisted conversions, not just pageviews',
              'Campaign scorecards joining GA4 with Pardot/Salesforce outcomes',
              'Core Web Vitals overlay: slow templates flagged next to their conversion rate',
              'Anomaly alerts for traffic or conversion drops on money pages',
              'A one-page weekly digest emailed to the team — no dashboard archaeology'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'A documented GA4 event schema fed by the server-side GTM container, custom dimensions for practice area/region/firm size, and Looker Studio boards with row-level filters per region. Definitions live in the repo next to the tracking code.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Dashboards nobody opens are decoration. Three trusted views, refreshed automatically, beat thirty reports — and they make the case for the next content investment.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for GA4 reporting — not an existing LEAP feature.'
        }
      }
    ]
  },
  {
    title: 'Demo Ideas: SEO, GEO & AEO',
    description:
      'Demo ideas (concepts, not LEAP features): ranking in search and AI answers, structured data, performance budgets, and accessibility as a growth lever.',
    articles: [
      {
        title: 'Ranking in Search and AI Answers',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. SEO, GEO (generative engine optimization), and AEO (answer engine optimization) treated as one discipline: pages that rank in Google, get cited by AI assistants, and answer questions directly.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Question-led content clusters per practice area ("how do I reconcile a trust account in Ontario?")',
              'Answer-first page structure: the direct answer up top, depth below',
              'FAQ and HowTo schema generated from CMS fields, never hand-written',
              'llms.txt and clean semantic HTML so AI crawlers parse the site accurately',
              'Digital PR hooks: original data (e.g. billing benchmarks) that AI answers love to cite',
              'Citation tracking: monitor whether AI assistants mention LEAP for target questions'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Storyblok content models with dedicated answer, FAQ, and schema fields; Next.js metadata and JSON-LD generated per story; Search Console plus AI-citation monitoring feeding a monthly content-pruning and refresh cycle.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Firms increasingly ask AI assistants "what practice management software should a family law firm use?" Being the cited answer is the new first page of Google.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for SEO/GEO/AEO — not an existing LEAP feature.'
        }
      },
      {
        title: 'Structured Data for Legal Software Pages',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. Rich structured data across the marketing site: SoftwareApplication, FAQPage, BreadcrumbList, Organization, Event for webinars, and Article for resources — all generated from CMS content.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'SoftwareApplication schema with feature lists per practice-area page',
              'FAQ rich results from the same FAQ bloks visitors see — no drift',
              'Webinar Event schema so sessions surface in search with dates',
              'Breadcrumb and sitelink signals for clean search listings',
              'Automated validation in CI: invalid schema fails the build',
              'Rich-result monitoring in Search Console with regression alerts'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'A typed JSON-LD builder in the Next.js app reading Storyblok fields, snapshot-tested per template. Editors never touch schema; filling in the FAQ blok is enough.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Structured data is how search engines and AI systems understand what LEAP is, who it is for, and what it does — the foundation under every other visibility effort.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Demo idea: a concept showcase by Femi for structured data — not an existing LEAP feature.'
        }
      },
      {
        title: 'Fast, Accessible Pages as a Growth Lever',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. Performance budgets and WCAG/AODA accessibility enforced in the pipeline: every template ships fast on a mid-range phone and usable with a keyboard or screen reader.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Core Web Vitals budgets per template (LCP, INP, CLS) checked on every PR',
              'Image pipeline: responsive sizes, modern formats, reserved space — no layout shift',
              'WCAG 2.2 AA: focus states, contrast-checked tokens, labelled forms, skip links',
              'Reduced-motion and dark-mode support from the design-token layer',
              'Accessibility audits in CI (axe) plus manual screen-reader passes per release',
              'A public accessibility statement with a feedback route — AODA-ready'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Design tokens with contrast pairs baked in, component-level a11y tests, Lighthouse CI budgets, and real-user monitoring segmented by template. The light/dark theming on this very demo is the token approach in miniature.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Speed is conversion and ranking; accessibility is law in Ontario and the right thing everywhere. A legal software company\u2019s site should model both.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for performance and accessibility — not an existing LEAP feature.'
        }
      }
    ]
  },
  {
    title: 'Demo Ideas: Conversion',
    description:
      'Demo ideas (concepts, not LEAP features): demo booking flows, ROI calculators, practice-area finders, interactive tours, and gated resource libraries.',
    articles: [
      {
        title: 'Demo Booking Flows That Convert',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. A demo-booking flow that respects a busy lawyer\u2019s time: two steps, calendar-first, with the meeting booked before the form fatigue sets in.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Calendly-style instant booking embedded in the page, timezone-aware',
              'Practice-area routing: family law prospects meet a family-law specialist',
              'Progressive profiling — book first, enrich the record after',
              'Smart defaults from campaign data (region, practice area pre-filled)',
              'Reminder sequence with calendar holds and a one-tap reschedule',
              'No-show recovery flow with a recorded walkthrough as the fallback'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'A booking blok in Storyblok embedding the scheduling tool, attribution fields passed through to Pardot/Salesforce, and server-side conversion events fired on confirmed booking — the metric that actually matters.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'The demo booking is the marketing site\u2019s money conversion. Every field removed and every second saved shows up directly in pipeline.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for demo booking flows — not an existing LEAP feature.'
        }
      },
      {
        title: 'Interactive ROI and Practice-Area Finders',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. Interactive tools that give before they ask: an ROI calculator (hours saved on billing, forms, and filing), a practice-area finder quiz, and a "which plan fits my firm" guide.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'ROI calculator with firm-size and practice-area inputs, results as a shareable report',
              'Practice-area finder: three questions to a tailored feature tour',
              'Interactive product tour: clickable matter file, no signup required',
              'Webinar and event pages with registration, reminders, and on-demand replay',
              'Resource library with faceted search and gated downloads that feed Pardot',
              'Every tool instrumented: completion rate and assisted bookings in GA4'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Lightweight interactive bloks in Storyblok with client-side state, results captured as structured data into Pardot, and SEO landing pages wrapping each tool so it ranks for "law firm ROI calculator" style queries.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Tools earn links, rankings, and qualified leads at once — and they let a firm feel the product\u2019s value before a sales call.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Demo idea: a concept showcase by Femi for interactive conversion tools — not an existing LEAP feature.'
        }
      },
      {
        title: 'A Resource Library Firms Bookmark',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. A resource library — guides, checklists, webinar replays, trust-accounting explainers — with real search, facets, and content recommendations instead of a chronological blog dump.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              '⌘K instant search across articles, webinars, and downloads (like this demo)',
              'Facets by practice area, firm size, topic, and format',
              'Gated premium guides with progressive profiling; ungated basics for SEO',
              'Related-content rails driven by taxonomy, not manual linking',
              'Reading progress, table of contents, and light/dark themes for long guides',
              'Content pruning reports: stale resources refreshed or retired on evidence'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Storyblok taxonomy fields powering facets, a search index (Algolia or equivalent) synced by webhook, and recommendation rules in the CMS. This LEAP Knowledge Base demo is a working sketch of the reading experience.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'A library firms actually use builds the trust that makes the demo booking easy — and it compounds: every guide is an SEO and AEO asset.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for a resource library — not an existing LEAP feature.'
        }
      }
    ]
  },
  {
    title: 'Demo Ideas: This Knowledge Base',
    description:
      'Demo ideas (concepts, not LEAP features): how this sample knowledge base is built, and what taking it to production would involve.',
    articles: [
      {
        title: 'How This Demo Is Built',
        sections: [
          {
            heading: 'The stack',
            paragraphs: [
              'Demo idea — honest build notes about this sample site. The LEAP Knowledge Base is a Next.js app with Sanity as the headless CMS: categories and articles are structured documents, rendered as Portable Text with callouts and syntax-highlighted code blocks.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Headless content model: category + article documents, references, slugs',
              '⌘K search palette across all articles',
              'Light and dark themes from CSS variables, system-aware with a persisted toggle',
              'Scroll-spy table of contents and reading-progress bar on articles',
              'Embedded Sanity Studio at /studio for editing',
              'Seed scripts that repopulate the whole knowledge base idempotently'
            ]
          },
          {
            heading: 'Why build it this way',
            paragraphs: [
              'The same patterns — structured content, component rendering, instant search, theming tokens — are what a Storyblok marketing site or a production help centre needs. This demo is those patterns at small scale, with real content.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: build notes for this sample knowledge base — a concept showcase by Femi, not a LEAP product.'
        }
      },
      {
        title: 'From Sample to Production Knowledge Base',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. What this sample would grow into as a production help centre for a legal software platform: versioned articles, editorial workflow, feedback loops, and AI-assisted answers grounded in the docs.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Content versioning with release notes tied to product versions',
              'Editorial workflow: draft → review → publish, with scheduled releases',
              'Article feedback ("was this helpful?") routed to the docs backlog',
              'AI chat over the documentation, answering with citations to articles',
              'Analytics-driven pruning: zero-result searches become new articles',
              'Localization workflow so help content ships in every market\u2019s language',
              'A Storyblok port: same content model, visual editor for the docs team'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'The content model here already separates structure from presentation, so the port is mechanical: map category/article to Storyblok content types, keep the Next.js rendering layer, add workflow and search indexing. The demo proves the model; production adds process.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Support deflection and onboarding speed live in the knowledge base. A docs system the team can actually maintain — visual editing, feedback, analytics — is a product feature, not a cost centre.'
            ]
          }
        ],
        callout: {
          type: 'tip',
          text: 'Demo idea: a concept showcase by Femi for a production knowledge base — not an existing LEAP feature.'
        }
      },
      {
        title: 'Design System Tokens, Light and Dark',
        sections: [
          {
            heading: 'The idea',
            paragraphs: [
              'Demo idea — a concept, not an existing LEAP feature. One design-token system driving the marketing site, help centre, and product-adjacent surfaces: colour, type, spacing, and elevation tokens with light and dark values, contrast-checked in pairs.'
            ]
          },
          {
            heading: 'Feature showcase',
            bullets: [
              'Token pipeline: single source file → CSS variables for web, JSON for other platforms',
              'Light/dark themes as token swaps (this demo\u2019s warm paper and warm charcoal)',
              'Contrast pairs validated in CI — inaccessible combinations cannot ship',
              'Component library documented with live examples (Storybook-style)',
              'Brand refresh = token update, not a site-wide find-and-replace',
              'Regional campaign themes as token overrides, still on-system'
            ]
          },
          {
            heading: 'How it would be built',
            paragraphs: [
              'Tokens defined once, compiled to CSS custom properties, consumed by Tailwind and by Storyblok blok components. The theming on this site — variables switched by a data-theme attribute — is the working miniature.'
            ]
          },
          {
            heading: 'Why it matters for LEAP',
            paragraphs: [
              'Consistency at scale: every region, campaign, and surface looks like LEAP, and accessibility is enforced by the system rather than by vigilance.'
            ]
          }
        ],
        callout: {
          type: 'info',
          text: 'Demo idea: a concept showcase by Femi for design tokens and theming — not an existing LEAP feature.'
        }
      }
    ]
  }
]

categories.push(...demoCategories)

// Original generic seeded documents (scripts/seed_content.ts), removed in the
// same run so the demo carries only the LEAP sample + Demo Ideas content.
const OLD_CATEGORY_IDS = [
  'cat-getting-started',
  'cat-core-architecture',
  'cat-security-protocols',
  'cat-deployment-guides',
  'cat-api-reference',
  'cat-ui-components',
  'cat-performance-tuning',
  'cat-database-management',
  'cat-troubleshooting',
  'cat-community-resources'
]

const OLD_ARTICLE_IDS = [
  'art-installation-guide',
  'art-understanding-server-components',
  'art-zero-trust-security',
  'art-vercel-deployment-workflow',
  'art-the-groq-query-language',
  'art-building-with-tailwind-v4',
  'art-optimizing-turbopack',
  'art-scaling-with-postgresql',
  'art-debugging-hydration-errors',
  'art-how-to-contribute'
]

async function seed() {
  console.log('🚀 Starting LEAP sample content seed...')

  let articleCount = 0

  for (const cat of categories) {
    const catSlug = slugify(cat.title)
    const category = await seedingClient.createOrReplace({
      _type: 'category',
      _id: `cat-${catSlug}`, // Deterministic ID
      title: cat.title,
      description: cat.description,
      slug: { _type: 'slug', current: catSlug }
    })
    console.log(`✅ Category created: ${category.title}`)

    for (const art of cat.articles) {
      const slug = slugify(art.title)
      const article = await seedingClient.createOrReplace({
        _type: 'post',
        _id: `art-${slug}`, // Deterministic ID
        title: art.title,
        slug: { _type: 'slug', current: slug },
        category: { _type: 'reference', _ref: category._id },
        body: articleBody(art)
      })
      articleCount++
      console.log(`📝 Article created: ${article.title}`)
    }
  }

  // Remove the original generic seeded content (articles first — they hold
  // references to the old categories). Only delete documents that exist, so
  // re-runs stay idempotent.
  const oldIds = [...OLD_ARTICLE_IDS, ...OLD_CATEGORY_IDS]
  const existing: string[] = await seedingClient.fetch(
    '*[_id in $ids]._id',
    { ids: oldIds }
  )
  for (const id of oldIds) {
    if (existing.includes(id)) {
      await seedingClient.delete(id)
      console.log(`🗑️  Removed old document: ${id}`)
    }
  }

  console.log(
    `✨ LEAP seeding complete: ${categories.length} categories, ${articleCount} articles.`
  )
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err)
  process.exit(1)
})
