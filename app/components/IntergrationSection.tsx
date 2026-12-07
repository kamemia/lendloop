'use client';

import { useState, type ComponentType } from 'react';
import {
  DiscordLogo,
  GmailLogo,
  N8nLogo,
  SlackLogo,
  WhatsAppLogo,
} from './BrandLogos';

type ChannelId = 'gmail' | 'slack' | 'discord' | 'whatsapp';
type TriggerId = 'request' | 'overdue';

interface ChannelOption {
  id: ChannelId;
  code: string;
  name: string;
  role: string;
  Logo: ComponentType<{ className?: string }>;
  samples: Record<
    TriggerId,
    {
      destination: string;
      subject: string;
      body: string;
      fields: string[];
    }
  >;
}

const CHANNELS: ChannelOption[] = [
  {
    id: 'gmail',
    code: 'Channel 01',
    name: 'Gmail',
    role: 'Direct email updates for lenders and borrowers when dates change.',
    Logo: GmailLogo,
    samples: {
      request: {
        destination: 'To: Tool owner',
        subject: 'New borrow request: 18V Brushless Cordless Drill',
        body: 'A neighbor asked to borrow your drill from Sat, May 16 to Mon, May 18. Open Lendloop to approve or decline.',
        fields: ['Tool name', 'Requested dates', 'Request status'],
      },
      overdue: {
        destination: 'To: Borrower',
        subject: 'Friendly return reminder: 24ft Aluminum Extension Ladder',
        body: 'Your scheduled return date was yesterday (Mon, May 18). Drop it off when convenient and mark it returned in Lendloop.',
        fields: ['Tool name', 'Return date', 'Loan status'],
      },
    },
  },
  {
    id: 'slack',
    code: 'Channel 02',
    name: 'Slack',
    role: 'Keep neighborhood co-op and building channels effortlessly updated.',
    Logo: SlackLogo,
    samples: {
      request: {
        destination: 'Channel: #tool-lending',
        subject: 'Borrow request created',
        body: 'Random Orbital Sander (5-inch) requested for May 22 – May 24. Waiting on owner confirmation.',
        fields: ['Tool name', 'Borrow window', 'Status'],
      },
      overdue: {
        destination: 'Channel: #tool-lending',
        subject: 'Daily return check',
        body: '1 loan is past due by 1 day: Electric Pressure Washer (1800 PSI). Reminder sent to the borrower.',
        fields: ['Tool name', 'Days overdue', 'Reminder sent'],
      },
    },
  },
  {
    id: 'discord',
    code: 'Channel 03',
    name: 'Discord',
    role: 'Great for local block servers, apartment groups, and makerspaces.',
    Logo: DiscordLogo,
    samples: {
      request: {
        destination: 'Server: #shed-requests',
        subject: 'Request approved',
        body: '4-Person Dome Tent & Footprint is confirmed for Jun 5 – Jun 7. Pickup details are ready inside Lendloop.',
        fields: ['Tool name', 'Approved dates', 'Status'],
      },
      overdue: {
        destination: 'Server: #shed-reminders',
        subject: 'Scheduled return nudge',
        body: 'Dual-Burner Propane Camp Stove was due back on Jun 8. A gentle reminder was sent.',
        fields: ['Tool name', 'Due date', 'Reminder state'],
      },
    },
  },
  {
    id: 'whatsapp',
    code: 'Channel 04',
    name: 'WhatsApp',
    role: 'Quick mobile nudges for pickup windows and timely tool returns.',
    Logo: WhatsAppLogo,
    samples: {
      request: {
        destination: 'WhatsApp message',
        subject: 'Lendloop update',
        body: 'Hi! Your request to borrow Stand Mixer (5-Quart Bowl) was approved for Sat–Sun. Open Lendloop for pickup notes.',
        fields: ['Tool name', 'Approval status', 'Borrow dates'],
      },
      overdue: {
        destination: 'WhatsApp message',
        subject: 'Lendloop reminder',
        body: 'Friendly reminder that Wet/Dry Shop Vacuum was due back yesterday. Mark it returned once dropped off!',
        fields: ['Tool name', 'Return date', 'Status'],
      },
    },
  },
];

export function IntegrationsSection() {
  const [activeChannel, setActiveChannel] = useState<ChannelId>('gmail');
  const [activeTrigger, setActiveTrigger] = useState<TriggerId>('request');

  const currentChannel =
    CHANNELS.find((channel) => channel.id === activeChannel) ?? CHANNELS[0];
  const { Logo: CurrentLogo } = currentChannel;
  const sample = currentChannel.samples[activeTrigger];

  return (
    <section id="integrations" className="border-b border-[#E2E8EE] bg-white">
      <div className="mx-auto max-w-6xl border-x border-[#E2E8EE] px-6 py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0072EF]">
              Communication channels
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#001F3D] [text-wrap:balance]">
              Updates sent where neighbors actually reply.
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-[16px] leading-[1.5] text-[#4A6278]">
              Powered quietly in the background by n8n, Lendloop sends borrow
              updates and friendly return reminders to the apps your block uses.
            </p>
          </div>
        </div>

        {/* Architectural Tile Grid with Real Brand Logos */}
        <div className="mt-12 grid grid-cols-1 border-t border-l border-[#E2E8EE] md:grid-cols-3">
          {CHANNELS.map((channel) => {
            const { Logo } = channel;
            const isSelected = channel.id === activeChannel;
            return (
              <button
                key={channel.id}
                type="button"
                onClick={() => setActiveChannel(channel.id)}
                className={`relative flex min-h-[210px] flex-col justify-between border-r border-b border-[#E2E8EE] p-7 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0072EF] ${
                  isSelected
                    ? 'bg-[linear-gradient(160deg,#EFF6FF_0%,#FFFFFF_70%)]'
                    : 'bg-white hover:bg-[#F8FAFC]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-[13px] ${
                      isSelected ? 'font-medium text-[#0072EF]' : 'text-[#5B7288]'
                    }`}
                  >
                    {channel.code}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8EE] bg-white shadow-2xs">
                    <Logo className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-[24px] leading-[1.15] text-[#001F3D]">
                    {channel.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.45] text-[#4A6278]">
                    {channel.role}
                  </p>
                </div>
              </button>
            );
          })}

          {/* Wide Dark Navy Preview Tile */}
          <div className="flex flex-col justify-between border-r border-b border-[#E2E8EE] bg-[#001F3D] p-7 text-white md:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
              <div className="flex items-center gap-2.5 text-[13.5px] font-medium text-white">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white">
                  <CurrentLogo className="h-4 w-4" />
                </span>
                <span>{currentChannel.name} notification</span>
                <span className="text-white/40" aria-hidden="true">
                  ·
                </span>
                <span className="text-[12.5px] text-white/75">
                  {sample.destination}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Preview notification type"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/6 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTrigger === 'request'}
                  onClick={() => setActiveTrigger('request')}
                  className={`rounded-full px-3 py-1 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    activeTrigger === 'request'
                      ? 'bg-white text-[#001F3D]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  Request update
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTrigger === 'overdue'}
                  onClick={() => setActiveTrigger('overdue')}
                  className={`rounded-full px-3 py-1 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    activeTrigger === 'overdue'
                      ? 'bg-white text-[#001F3D]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  Return reminder
                </button>
              </div>
            </div>

           <div className="my-7 min-h-0 flex-1 overflow-hidden">
              <h4 className="font-display text-[22px] leading-[1.2] tracking-[-0.01em] text-white">
                {sample.subject}
              </h4>
              <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.55] text-white/80">
                {sample.body}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-[12.5px]">
              <span className="text-white/80">
                Shared in message: {sample.fields.join(' · ')}
              </span>
              <span className="inline-flex items-center gap-2 text-white/70">
                <N8nLogo className="h-4 w-4" />
                <span>Automated with n8n · No duplicate reminders</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}