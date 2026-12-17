'use client'

import React, { useState } from 'react'

type FlowTrack = 'all' | 'processor' | 'validator'

interface BranchNode {
  title: string
  items: string[]
}

interface FlowTrackConfig {
  id: 'processor' | 'validator'
  label: string
  color: string
  excelOrGate: string
  routing: string[]
  dashboard: BranchNode
}

const TRACKS: FlowTrackConfig[] = [
  {
    id: 'processor',
    label: 'Processor flow',
    color: '#838383',
    excelOrGate: "Added to Project's Excel",
    routing: ['Single vs. Bulk', 'Own Doc ID vs. Common ID', 'Add more files'],
    dashboard: {
      title: 'Main Dashboard (3 Sections)',
      items: [
        'Project ID, Doc Type, Status & Dates',
        'Assigned To & Uploaded Docs',
        'Outputs: Markdown, JSON, Text, Chat & Summary',
      ],
    },
  },
  {
    id: 'validator',
    label: 'Validator flow',
    color: '#876726',
    excelOrGate: 'Validation Queue & AI Accuracy',
    routing: ['Passed / Auto Validated', 'Failed / Auto Rejected / Pending', 'Review & Action CTAs'],
    dashboard: {
      title: 'Main Validator Dashboard',
      items: [
        'Side-by-side doc & extracted check',
        'Validate, Download & Delete actions',
        'Summary & output verification',
      ],
    },
  },
]

const TABS: { id: FlowTrack; label: string }[] = [
  { id: 'all', label: 'All tracks' },
  { id: 'processor', label: 'Processor flow' },
  { id: 'validator', label: 'Validator flow' },
]

export function DocurateUserFlow() {
  const [filter, setFilter] = useState<FlowTrack>('all')

  const visibleTracks =
    filter === 'all' ? TRACKS : TRACKS.filter((t) => t.id === filter)

  return (
    <div className="mt-4 rounded-2xl border bg-card p-4 sm:p-5 text-foreground">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-3.5">
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
          <span>PHASE 2 FLOW</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#838383]" />
            Processor flow
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#876726]" />
            Validator flow
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter flow track">
          {TABS.map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-ink text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Horizontal tree canvas */}
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-[680px] items-center gap-0">
          {/* Column 1: Entry & Project Setup */}
          <div className="flex w-44 shrink-0 flex-col gap-2">
            <div className="rounded-xl bg-ink px-3 py-2 text-xs font-semibold text-primary-foreground">
              Product Admin (Deecogs)
            </div>
            <div className="ml-2.5 flex flex-col gap-1.5 border-l-2 border-dashed border-brand/40 pl-2.5">
              <div className="relative rounded-lg border bg-secondary px-2.5 py-1.5 text-[11px] font-medium leading-snug">
                <span className="absolute -left-2.5 top-1/2 h-px w-2.5 bg-brand/40" />
                Login -&gt; Project Dashboard
              </div>
              <div className="relative rounded-lg border bg-secondary px-2.5 py-1.5 text-[11px] font-medium leading-snug">
                <span className="absolute -left-2.5 top-1/2 h-px w-2.5 bg-brand/40" />
                Create New Project
              </div>
              <div className="relative rounded-lg border bg-secondary px-2.5 py-1.5 text-[11px] font-medium leading-snug">
                <span className="absolute -left-2.5 top-1/2 h-px w-2.5 bg-brand/40" />
                Upload CTA &amp; Progress Bar
              </div>
            </div>
          </div>

          {/* Connector from Entry to Tracks */}
          <div className="flex w-6 shrink-0 items-center justify-center">
            <div className="h-px w-full border-t-2 border-dashed border-brand/50" />
          </div>

          {/* Columns 2-4: Core Track Trees */}
          <div className="flex flex-1 flex-col gap-4">
            {visibleTracks.map((track) => (
              <div
                key={track.id}
                className="grid grid-cols-[1fr_20px_1fr_20px_1.15fr] items-center rounded-xl border border-dashed border-border/80 bg-background/60 p-3"
              >
                {/* Stage A: Track Root & Queue */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-primary-foreground">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: track.color }}
                    />
                    <span>{track.label}</span>
                  </div>
                  <div className="rounded-lg bg-secondary px-3 py-1.5 text-[11px] font-medium leading-snug">
                    {track.excelOrGate}
                  </div>
                </div>

                {/* Connector */}
                <div className="flex items-center justify-center">
                  <div
                    className="h-0.5 w-full"
                    style={{ backgroundColor: track.color }}
                  />
                </div>

                {/* Stage B: Branching & States */}
                <div className="flex flex-col gap-1.5 border-l-2 border-dashed border-brand/40 pl-2.5">
                  {track.routing.map((r) => (
                    <div
                      key={r}
                      className="relative rounded-full bg-secondary px-3 py-1 text-[11px] leading-snug"
                    >
                      <span className="absolute -left-2.5 top-1/2 h-px w-2.5 bg-brand/40" />
                      {r}
                    </div>
                  ))}
                </div>

                {/* Connector */}
                <div className="flex items-center justify-center">
                  <div
                    className="h-0.5 w-full"
                    style={{ backgroundColor: track.color }}
                  />
                </div>

                {/* Stage C: Dashboard & Outputs */}
                <div className="flex flex-col gap-1.5">
                  <div className="rounded-lg border bg-card px-3 py-1.5 text-xs font-semibold leading-snug">
                    {track.dashboard.title}
                  </div>
                  <div className="flex flex-col gap-1 border-l-2 border-dashed border-brand/40 pl-2.5">
                    {track.dashboard.items.map((item) => (
                      <div
                        key={item}
                        className="relative rounded-full bg-secondary px-2.5 py-1 text-[11px] leading-snug text-muted-foreground"
                      >
                        <span className="absolute -left-2.5 top-1/2 h-px w-2.5 bg-brand/40" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
