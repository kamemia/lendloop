"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IntegrationsSection } from "../components/IntergrationSection";
import {
  DiscordLogo,
  GmailLogo,
  SlackLogo,
  WhatsAppLogo,
} from "../components/BrandLogos";
import { PUBLIC_AVAILABLE_TOOLS, TOOL_CATEGORY_COUNT } from "@/lib/tools";

type HeroSplitTab = 'updates' | 'reminders';

const FEED_ITEMS = {
  updates: [
    {
      Logo: GmailLogo,
      title: 'New borrow request received',
      detail: '18V Brushless Cordless Drill · Sat, May 16 – Mon, May 18',
    },
    {
      Logo: WhatsAppLogo,
      title: 'Request approved by neighbor',
      detail: '4-Person Dome Tent · Pickup window confirmed',
    },
    {
      Logo: SlackLogo,
      title: 'Tool marked returned',
      detail: 'Compact Circular Saw is back on the neighborhood board',
    },
  ],
  reminders: [
    {
      Logo: GmailLogo,
      title: 'Friendly return reminder sent',
      detail: '24ft Extension Ladder was due back yesterday',
    },
    {
      Logo: WhatsAppLogo,
      title: 'Due back tomorrow',
      detail: 'Electric Pressure Washer · Coordinate drop-off in app',
    },
    {
      Logo: DiscordLogo,
      title: 'Daily check complete',
      detail: 'All reminders logged · Never sends duplicates',
    },
  ],
} as const;

const TEASER_BLUR_CLASSES = [
  'blur-[1.5px] opacity-80',
  'blur-[3.5px] opacity-50',
  'blur-[6px] opacity-25',
];

const STATS = [
  { value: `${PUBLIC_AVAILABLE_TOOLS.length}`, label: 'tools listed nearby' },
  { value: `${TOOL_CATEGORY_COUNT}`, label: 'tool categories' },
  { value: 'Daily', label: 'automatic return checks' },
];

export default function Home() {
  const [heroTab, setHeroTab] = useState<HeroSplitTab>('updates');

  const tabClass = (tab: HeroSplitTab) =>
    `rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors duration-150 ${heroTab === tab
      ? 'bg-[#001F3D] text-white'
      : 'text-[#5B7288] hover:text-[#001F3D]'
    }`;

  return (
    <div className="min-h-screen bg-white text-[#001F3D]">
      <main>
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden border-b border-[#E2E8EE]"
        >
          <div className="mx-auto max-w-6xl border-x border-[#E2E8EE] px-6 pt-32 pb-14 md:pt-40 md:pb-20">
            <h1
              id="hero-title"
              className="font-display max-w-4xl text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#001F3D] [text-wrap:balance]"
            >
              Borrow what you need.
              <br />
              <span className="text-[#0072EF]">Lend what you don&apos;t.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[clamp(17px,1.5vw,20px)] leading-[1.45] text-[#4A6278]">
              Browse shared tools on your block in seconds. Sign in to borrow
              what you need, lend what sits idle, and let automatic reminders
              keep returns effortless.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <Button
                type="button"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#001F3D] px-5 text-[15px] font-medium text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072EF]"
              >
                <span>Sign in to lend or borrow</span>
              </Button>
              <a
                href="#tools"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#CBD6E2] bg-white px-5 text-[15px] font-medium text-[#001F3D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F3F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072EF]"
              >
                Browse available tools
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 border-t border-[#E2E8EE] lg:grid-cols-2">
            {/* Left split: reminders & notifications */}
            <div className="relative flex justify-end overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(230,173,215,0.22),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(0,114,239,0.14),transparent_65%),#F8FAFC]">
              <div className="flex w-full max-w-[576px] flex-col px-6 pt-8 pb-12 lg:pr-10">
                <div className="flex justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B7288]">
                  <span className="text-[#001F3D]">REMINDERS</span>
                  <span>AUTOMATIC UPDATES</span>
                </div>

                <h2 className="mt-4 font-display text-[clamp(28px,3vw,38px)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#001F3D]">
                  Zero awkward follow-ups.
                </h2>
                <p className="mt-2.5 max-w-md text-[16px] leading-[1.45] text-[#4A6278]">
                  Neighbors get friendly updates when requests are approved and
                  gentle nudges if a return date slips.
                </p>

                <a
                  href="#integrations"
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-[#CBD6E2] bg-white px-4 py-2.5 text-[14.5px] font-medium text-[#001F3D] transition-colors duration-150 hover:bg-[#EFF4F9]"
                >
                  <span>See notification channels</span>
                  <span aria-hidden="true">→</span>
                </a>

                <div className="mt-8">
                  <div
                    role="tablist"
                    aria-label="Preview neighbor notifications"
                    className="mb-2.5 flex w-fit gap-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroTab === 'updates'}
                      onClick={() => setHeroTab('updates')}
                      className={tabClass('updates')}
                    >
                      Request updates
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroTab === 'reminders'}
                      onClick={() => setHeroTab('reminders')}
                      className={tabClass('reminders')}
                    >
                      Return reminders
                    </button>
                  </div>

                  <div className="min-h-[300px] overflow-hidden rounded-2xl border border-[#DCE5EE] bg-white shadow-[0_12px_32px_rgba(0,31,61,0.08)]">
                    <div className="flex items-center justify-between border-b border-[#E2E8EE] bg-[#F8FAFC] px-4 py-3 text-[12px] font-medium text-[#4A6278]">
                      <span>
                        {heroTab === 'updates'
                          ? 'Recent borrow updates'
                          : 'Daily return check'}
                      </span>
                      <span className="text-[#0072EF]">
                        {heroTab === 'updates' ? 'Instant alerts' : 'Runs every morning'}
                      </span>
                    </div>

                    <ul className="divide-y divide-[#EDF2F7]">
                      {FEED_ITEMS[heroTab].map(({ Logo, title, detail }) => (
                        <li key={title} className="flex items-start gap-3.5 px-4 py-4">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8EE] bg-white">
                            <Logo className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[13.5px] font-semibold text-[#001F3D]">
                              {title}
                            </p>
                            <p className="mt-0.5 text-[13px] text-[#4A6278]">
                              {detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right split: public board */}
            <div
              id="tools"
              className="relative flex scroll-mt-20 border-t border-[#E2E8EE] bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.20),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(230,173,215,0.16),transparent_65%),#FFFFFF] lg:border-t-0 lg:border-l"
            >
              <div className="flex w-full max-w-[576px] flex-col px-6 pt-8 pb-12 lg:pl-10">
                <div className="flex justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B7288]">
                  <span className="text-[#0072EF]">PUBLIC BOARD</span>
                  <span>NAME · CATEGORY ONLY</span>
                </div>

                <h2 className="mt-4 font-display text-[clamp(28px,3vw,38px)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#001F3D]">
                  Browse your neighborhood.
                </h2>
                <p className="mt-2.5 max-w-md text-[16px] leading-[1.45] text-[#4A6278]">
                  Preview what tools are shared nearby. Neighbor profiles stay
                  hidden until you sign in.
                </p>

                <a
                  href="#tools"
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-[#CBD6E2] bg-white px-4 py-2.5 text-[14.5px] font-medium text-[#001F3D] transition-colors duration-150 hover:bg-[#EFF4F9]"
                >
                  <span>Browse all {PUBLIC_AVAILABLE_TOOLS.length} tools</span>
                  <span aria-hidden="true">→</span>
                </a>

                <div className="mt-8 lg:mt-[42px]">
                  <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-[#DCE5EE] bg-white shadow-[0_12px_32px_rgba(0,31,61,0.08)]">
                    <div className="flex items-center justify-between border-b border-[#E2E8EE] bg-[#F8FAFC] px-4 py-3 text-[12px] font-medium text-[#4A6278]">
                      <span>Public tool index</span>
                      <span className="tabular-nums">
                        {PUBLIC_AVAILABLE_TOOLS.length} available
                      </span>
                    </div>

                    <div className="grid grid-cols-12 border-b border-[#EDF2F7] px-4 py-2.5 text-[11.5px] font-medium text-[#647B91]">
                      <span className="col-span-7">Tool name</span>
                      <span className="col-span-5">Category</span>
                    </div>

                    <ul className="divide-y divide-[#EDF2F7]">
                      {PUBLIC_AVAILABLE_TOOLS.slice(0, 3).map((tool) => (
                        <li
                          key={tool.id}
                          className="grid grid-cols-12 items-center px-4 py-3 text-[13px]"
                        >
                          <span className="col-span-7 truncate pr-3 font-medium text-[#001F3D]">
                            {tool.name}
                          </span>
                          <span className="col-span-5 text-[#4A6278]">
                            {tool.category}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Progressive blur teaser rows */}
                    <div className="relative overflow-hidden">
                      <ul
                        aria-hidden="true"
                        className="pointer-events-none select-none divide-y divide-[#EDF2F7]"
                      >
                        {PUBLIC_AVAILABLE_TOOLS.slice(3, 6).map((tool, index) => (
                          <li
                            key={tool.id}
                            className={`grid grid-cols-12 items-center px-4 py-3 text-[13px] ${TEASER_BLUR_CLASSES[index] ?? TEASER_BLUR_CLASSES[2]
                              }`}
                          >
                            <span className="col-span-7 truncate pr-3 font-medium text-[#001F3D]">
                              {tool.name}
                            </span>
                            <span className="col-span-5 text-[#4A6278]">
                              {tool.category}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-b from-transparent via-white/55 to-white px-4 pb-3.5 pt-8">
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 rounded-full border border-[#DCE5EE] bg-white/95 px-4 py-2 text-[13px] font-medium text-[#001F3D] shadow-sm transition-colors duration-150 hover:border-[#0072EF] hover:text-[#0072EF]"
                        >
                          <Lock className="h-3.5 w-3.5 text-[#0072EF]" aria-hidden="true" />
                          <span>
                            Sign in to view all {PUBLIC_AVAILABLE_TOOLS.length} tools
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto max-w-6xl border-x border-[#E2E8EE]">
            <div className="grid grid-cols-1 border-t border-[#E2E8EE] sm:grid-cols-3">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`relative px-5 py-9 text-center ${idx > 0
                      ? 'border-t border-[#E2E8EE] sm:border-t-0 sm:border-l'
                      : ''
                    }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px h-px bg-[linear-gradient(90deg,rgba(230,173,215,0)_0%,#E6ADD7_30%,#0072EF_70%,rgba(0,114,239,0)_100%)]"
                  />
                  <div className="font-display text-[clamp(30px,3vw,44px)] font-semibold leading-none tracking-[-0.03em] text-[#001F3D] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mx-auto mt-2.5 text-[15px] text-[#4A6278]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <IntegrationsSection />
      </main>
    </div>
  );
}