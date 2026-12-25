import React from 'react';

export type SSDGuideVisualVariant =
  | 'firmware-inventory'
  | 'm2-interface-keys'
  | 'disk-management-states';

interface SSDGuideVisualProps {
  variant: SSDGuideVisualVariant;
}

const FrameLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-full border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-stone-600">
    {children}
  </span>
);

function FirmwareInventory() {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(15rem,.8fr)]">
      <div data-kcroc-surface="dark" className="rounded-xl border border-slate-700 bg-[#111a22] p-4 text-slate-100 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.16em] text-cyan-300">UEFI system setup</p>
            <p className="mt-1 text-sm font-bold text-white">Storage overview</p>
          </div>
          <span className="rounded-md border border-slate-600 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-300">Illustrative</span>
        </div>
        <div className="mt-4 grid gap-2">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wide text-slate-400">M.2 / NVMe slot 1</p>
              <p className="mt-1 break-words text-sm font-bold text-white">NVMe SSD · 1 TB</p>
            </div>
            <span className="self-center rounded-md bg-emerald-400/15 px-2 py-1 text-xs font-bold text-emerald-200">Detected</span>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-lg border border-slate-700 bg-slate-800/60 p-3">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wide text-slate-400">M.2 / NVMe slot 2</p>
              <p className="mt-1 text-sm font-bold text-slate-200">No device reported</p>
            </div>
            <span className="self-center rounded-md bg-slate-700 px-2 py-1 text-xs font-bold text-slate-300">Empty</span>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-lg border border-slate-700 bg-slate-800/60 p-3">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wide text-slate-400">Storage controller</p>
              <p className="mt-1 text-sm font-bold text-slate-200">Intel VMD / RST</p>
            </div>
            <span className="self-center rounded-md bg-amber-400/15 px-2 py-1 text-xs font-bold text-amber-200">Enabled</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <p className="text-sm font-black text-slate-900">What to record</p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
          <li><span className="font-bold">Drive identity:</span> model and reported capacity</li>
          <li><span className="font-bold">Controller path:</span> NVMe, SATA, VMD or RAID</li>
          <li><span className="font-bold">Slot state:</span> detected, empty or not listed</li>
          <li><span className="font-bold">Menu location:</span> general storage or controller submenu</li>
        </ul>
        <p className="mt-4 border-t border-stone-200 pt-3 text-xs leading-relaxed text-stone-600">
          Firmware layouts and menu labels differ by manufacturer. This is a diagram of the information to look for, not a real BIOS screenshot.
        </p>
      </div>
    </div>
  );
}

function M2InterfaceKeys() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-black text-slate-900">M.2 SATA — often B+M keyed</h3>
          <FrameLabel>Common example</FrameLabel>
        </div>
        <svg viewBox="0 0 360 150" role="img" aria-label="Illustrative M.2 card edge with two key notches, commonly found on B plus M keyed modules" className="mt-3 block h-auto w-full">
          <rect x="18" y="18" width="324" height="86" rx="8" fill="#d9e2dc" stroke="#52625c" strokeWidth="2" />
          <rect x="34" y="31" width="122" height="10" rx="3" fill="#94a79c" />
          <rect x="34" y="48" width="205" height="8" rx="3" fill="#94a79c" />
          <rect x="34" y="64" width="165" height="8" rx="3" fill="#94a79c" />
          <rect x="34" y="80" width="82" height="8" rx="3" fill="#94a79c" />
          <path d="M18 104 H92 V89 H112 V104 H220 V89 H240 V104 H342 V131 H18 Z" fill="#c69a49" stroke="#946c2d" strokeWidth="2" />
          <path d="M92 104 V89 H112 V104 M220 104 V89 H240 V104" fill="none" stroke="#fffdf9" strokeWidth="3" />
          <text x="102" y="123" fontSize="10" textAnchor="middle" fill="#302719" fontWeight="700">B</text>
          <text x="230" y="123" fontSize="10" textAnchor="middle" fill="#302719" fontWeight="700">M</text>
          <text x="180" y="145" fontSize="10" textAnchor="middle" fill="#52625c">Gold contacts · simplified edge view</text>
        </svg>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">Many M.2 SATA modules use a B+M notch pattern. Some B+M modules can also use PCIe, so the notch alone does not prove the protocol.</p>
      </section>
      <section className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-black text-slate-900">M.2 NVMe — commonly M keyed</h3>
          <FrameLabel>Common example</FrameLabel>
        </div>
        <svg viewBox="0 0 360 150" role="img" aria-label="Illustrative M.2 card edge with one M key notch, commonly found on PCIe NVMe modules" className="mt-3 block h-auto w-full">
          <rect x="18" y="18" width="324" height="86" rx="8" fill="#d9e2dc" stroke="#52625c" strokeWidth="2" />
          <rect x="34" y="31" width="122" height="10" rx="3" fill="#94a79c" />
          <rect x="34" y="48" width="205" height="8" rx="3" fill="#94a79c" />
          <rect x="34" y="64" width="165" height="8" rx="3" fill="#94a79c" />
          <rect x="34" y="80" width="82" height="8" rx="3" fill="#94a79c" />
          <path d="M18 104 H220 V89 H240 V104 H342 V131 H18 Z" fill="#c69a49" stroke="#946c2d" strokeWidth="2" />
          <path d="M220 104 V89 H240 V104" fill="none" stroke="#fffdf9" strokeWidth="3" />
          <text x="230" y="123" fontSize="10" textAnchor="middle" fill="#302719" fontWeight="700">M</text>
          <text x="180" y="145" fontSize="10" textAnchor="middle" fill="#52625c">Gold contacts · simplified edge view</text>
        </svg>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">PCIe NVMe modules commonly use an M-key notch. The exact drive and slot specification still determines supported lanes and protocol.</p>
      </section>
      <p className="md:col-span-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
        <strong>Compatibility rule:</strong> M.2 is a form factor, not a protocol. Check the exact laptop or motherboard manual for SATA, PCIe/NVMe and lane-sharing support before buying or moving a drive.
      </p>
    </div>
  );
}

function DiskManagementStates() {
  const states = [
    {
      name: 'Healthy · no drive letter',
      badge: 'Detected',
      tone: 'green',
      detail: 'A recognised volume may only need a drive letter. Confirm it is a normal data partition, not EFI or Recovery.'
    },
    {
      name: 'Unallocated',
      badge: 'Check data first',
      tone: 'amber',
      detail: 'A new blank disk may need a partition. If the disk previously held files, stop and do not create a volume.'
    },
    {
      name: 'Offline',
      badge: 'Investigate',
      tone: 'slate',
      detail: 'Windows sees the disk but has it offline. Check its role, storage pool, identifiers and policy before bringing it online.'
    },
    {
      name: 'RAW / Not Initialized',
      badge: 'Stop if used',
      tone: 'red',
      detail: 'Windows cannot read the expected file-system or partition state. Do not initialize or format a previously used drive.'
    }
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {states.map((state) => (
        <article key={state.name} className={`min-w-0 rounded-xl border p-4 ${state.tone === 'green' ? 'border-emerald-200 bg-emerald-50/60' : state.tone === 'amber' ? 'border-amber-200 bg-amber-50/70' : state.tone === 'red' ? 'border-rose-200 bg-rose-50/70' : 'border-stone-200 bg-white'}`}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="min-w-0 text-sm font-black text-slate-900">{state.name}</h3>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${state.tone === 'green' ? 'bg-emerald-100 text-emerald-900' : state.tone === 'amber' ? 'bg-amber-100 text-amber-950' : state.tone === 'red' ? 'bg-rose-100 text-rose-950' : 'bg-stone-200 text-stone-800'}`}>{state.badge}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{state.detail}</p>
        </article>
      ))}
    </div>
  );
}

export default function SSDGuideVisuals({ variant }: SSDGuideVisualProps) {
  const visual = {
    'firmware-inventory': {
      title: 'Example BIOS/UEFI storage inventory',
      description: 'Look for the SSD model, capacity and controller path. Menu labels vary by manufacturer.'
    },
    'm2-interface-keys': {
      title: 'M.2 SATA versus PCIe/NVMe: common key patterns',
      description: 'The connector pattern is a clue. The exact slot and drive specifications decide compatibility.'
    },
    'disk-management-states': {
      title: 'Windows 11 Disk Management: what the states mean',
      description: 'A drive can be detected even when it is not ready to appear in File Explorer.'
    }
  }[variant];

  return (
    <figure data-kcroc-ssd-visual={variant} className="my-8 min-w-0 rounded-2xl border border-stone-200 bg-[#faf7f1] p-4 sm:p-5">
      <figcaption className="mb-4">
        <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#8f4f2c]">Technical visual · illustrative diagram</p>
        <h3 className="mt-1 text-lg font-black text-slate-900">{visual.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{visual.description}</p>
      </figcaption>
      {variant === 'firmware-inventory' && <FirmwareInventory />}
      {variant === 'm2-interface-keys' && <M2InterfaceKeys />}
      {variant === 'disk-management-states' && <DiskManagementStates />}
      <p className="mt-4 border-t border-stone-200 pt-3 text-xs leading-relaxed text-stone-600">
        Diagram for troubleshooting orientation only. Confirm the actual drive state, firmware menu and hardware compatibility on the device being diagnosed.
      </p>
    </figure>
  );
}
