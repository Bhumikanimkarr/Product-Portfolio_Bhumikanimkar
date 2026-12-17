'use client'

import React, { useState } from 'react'
import { docuratePhase2Flow, type FlowTrackId } from '@/data/projects'

type TrackFilter = 'all' | FlowTrackId

const FILTER_TABS: { id: TrackFilter; label: string }[] = [
  { id: 'all', label: 'Full Flow' },
  { id: 'admin-setup', label: 'Admin & Setup' },
  { id: 'upload-routing', label: 'Upload & Routing' },
  { id: 'processor-flow', label: 'Processor (#838383)' },
  { id: 'validator-flow', label: 'Validator (#876726)' },
]

export function DocurateUserFlow() {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('all')

  const visibleTracks =
    selectedTrack === 'all'
      ? docuratePhase2Flow
      : docuratePhase2Flow.filter((item) => item.track === selectedTrack)

  return (
    <div className="mt-6 rounded-2xl border border-[#E5DFD5] bg-[#F5F2EC] p-5 sm:p-7 text-[#111111]">
      <div className="flex flex-col gap-4 border-b border-[#E5DFD5] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#E85D2A]">
            PHASE 2 · INTERACTIVE USER FLOW
          </p>
          <h4 className="mt-1 text-lg sm:text-xl font-semibold tracking-tight text-[#111111]">
            Product Admin (Deecogs), Processor &amp; Validator Workflow
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-[#57524B]">
            Color guide: <span className="font-medium text-[#111111]">Processor (#838383)</span> and{' '}
            <span className="font-medium text-[#111111]">Validator (#876726)</span> tracks from project creation to validation &amp; outputs.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter user flow tracks">
          {FILTER_TABS.map((tab) => {
            const active = selectedTrack === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTrack(tab.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#111111] text-[#FAF8F5]'
                    : 'bg-[#FAF8F5] text-[#2A2723] border border-[#DFD8CC] hover:border-[#E85D2A]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleTracks.map((flowItem, index) => (
          <article
            key={flowItem.id}
            className="flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#57524B]">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: flowItem.colorGuide }}
                    aria-hidden="true"
                  />
                  {flowItem.stage}
                </span>
                <span className="text-xs font-mono text-[#7A746B]">
                  0{index + 1}
                </span>
              </div>

              <h5 className="mt-2.5 text-base font-semibold leading-snug text-[#111111]">
                {flowItem.title}
              </h5>

              <ul className="mt-3 space-y-2 border-t border-[#ECE7DD] pt-3 text-sm leading-relaxed text-[#3A3631]">
                {flowItem.nodes.map((nodeText) => (
                  <li key={nodeText} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E85D2A]"
                      aria-hidden="true"
                    />
                    <span>{nodeText}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#ECE7DD] pt-2.5 text-[11px] font-mono text-[#6E685F]">
              <span>TRACK: {flowItem.track.toUpperCase()}</span>
              <span>COLOR: {flowItem.colorGuide}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
