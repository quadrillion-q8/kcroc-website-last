import { imageDimensions } from '../utils/imageDimensions';
// File: app/frontend/src/pages/BlogPostTemplate.tsx
import { Head } from 'vite-react-ssg';
import './KCROCEditorialRollout.css';
import './ContextualEditorialLayout.css';
import './SSDGuideExperience.css';
import { editorialFormat, EDITORIAL_FORMAT_LABEL } from '../utils/editorialPolicy';
import { contextualSections } from '../utils/contextualEditorial';
import React, { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import { useLoaderData, Navigate, Link, useLocation } from 'react-router-dom';
import {
  Calendar, Clock, User, ArrowLeft, ExternalLink, Share2, ChevronRight, Network,
  List, Info, Lightbulb, Sparkles, AlertTriangle, HelpCircle, Quote as QuoteIcon,
  ChevronDown, Link2, ArrowUp, Phone, MessageCircle, Check
} from 'lucide-react';

import { ROUTES, getBlogRoute, getContentRoute } from '../constants/routes';
import { ALL_CARDS, type EditorialCard } from '../data/editorialCards.generated';
import type { BlogPost, ContentBlock, HeadingBlock } from '../constants/blogPosts';
import { NAV_GRAPH } from '../data/navGraph.generated';
import { EDITORIAL_DIRECTORY } from '../data/editorialDirectory.generated';
import { AutoLink } from '../utils/linkGraph';
import { getIntentWhatsAppLink } from '../utils/whatsappIntent';
import { trackLead } from '../utils/analytics';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { StandaloneRelatedLinks, RelatedLinkItem } from '@/components/content/StandaloneRelatedLinks';
import { KuwaitLocalCTA } from '@/components/content/KuwaitLocalCTA';
import { HeadTermCallout } from '@/components/content/HeadTermCallout';
import GamingPcDebugLedSelector from '@/components/content/GamingPcDebugLedSelector';
import NoPowerQuickTriage from '@/components/content/NoPowerQuickTriage';
import DLSS5BenchmarkExplorer from '@/components/content/DLSS5BenchmarkExplorer';
import SSDGuideVisuals from '@/components/content/SSDGuideVisuals';

// Single source of truth for business identity — see graph.ts 'biz-kcroc'.
// (Previously duplicated via constants/data.ts's BUSINESS_INFO.)
const business = NAV_GRAPH.business!;

// Standalone guide pages are not ALL_CARDS records. Add a lightweight card
// record so editorial cluster links can point to the dedicated React route.
const GAMEBAR_PRESENCE_WRITER_GUIDE_CARD: BlogPost = {
  id: 'guide-gamebar-presence-writer',
  slug: 'gamebar-presence-writer-fix',
  title: 'GameBarPresenceWriter.exe: Test Gaming Stutter Safely',
  excerpt: 'A measured, reversible Game Bar process-isolation test with frame-time comparison, safe settings checks and registry-risk guidance.',
  content: [],
  image: '/images/blog/windows-11-laptop-multitasking.webp',
  date: '2026-11-11',
  author: 'Imran Natiq',
  category: 'Gaming & Windows',
  readTime: '10–12 min read',
  contentType: 'guide',
};

// Standalone BIOS/UEFI recovery guide card for related-guide navigation.
const BIOS_UEFI_RECOVERY_GUIDE_CARD: BlogPost = {
  id: 'guide-bios-uefi',
  slug: 'bios-uefi-recovery-kuwait',
  title: 'Gaming PC Won’t Boot After a BIOS Update: Kuwait Recovery Guide',
  excerpt: 'Diagnose failed BIOS and UEFI updates, black screens and no-POST firmware faults using model-specific recovery methods.',
  content: [],
  image: '/images/custom-gaming-pc-teardown-and-diagnostics-workbench.webp',
  date: '2026-11-09',
  author: 'Imran Natiq',
  category: 'BIOS & Firmware',
  readTime: '18–22 min read',
  contentType: 'guide',
};

// Standalone Windows gaming stutter guide card for related-guide navigation.
const WINDOWS_GAMING_STUTTER_GUIDE_CARD: BlogPost = {
  id: 'guide-windows-gaming-stutter',
  slug: 'windows-gaming-performance-stutter-fix',
  title: 'Windows 11 Gaming Stutter & FPS Drops: Complete Fix Guide for 2026',
  excerpt: 'Diagnose frame-time spikes, shaders, Game Bar, DPC latency, drivers, RAM, GPU limits and thermal throttling in Windows 11.',
  content: [],
  image: '/images/geforce-rtx-gaming-pc-rgb-lighting.webp',
  date: '2026-09-29',
  author: 'Imran Natiq',
  category: 'Gaming Performance',
  readTime: '10–12 min read',
  contentType: 'guide',
};

// Keep company-specific privacy links out of global Windows/technical copy.
const GLOBAL_EDITORIAL_AUTOLINK_EXCLUSIONS = ['page-privacy'];

const toAbsoluteAssetUrl = (value: string) =>
  value.startsWith('http')
    ? value
    : `${business.websiteUrl}${value.startsWith('/') ? value : `/${value}`}`;

const getModifiedDate = (post: BlogPost) => {
  if (!post.technicalReviewDate) return post.date;
  const parsed = new Date(post.technicalReviewDate);
  return Number.isNaN(parsed.getTime()) ? post.date : parsed.toISOString();
};

const getTechnicalReviewDateLabel = (post: BlogPost, fallback: string) => {
  if (!post.technicalReviewDate) return fallback;

  // Preserve the calendar date as authored. An ISO timestamp such as
  // 2026-11-09T00:00:00+03:00 represents November 9 locally, but parsing it
  // and formatting in UTC can incorrectly display November 8. Use the
  // timestamp's explicit YYYY-MM-DD portion for the visible editorial date,
  // while getModifiedDate continues to emit the normalized UTC schema value.
  const authoredDate = post.technicalReviewDate.match(/^(\d{4}-\d{2}-\d{2})(?:T|$)/)?.[1];
  const parsed = new Date(authoredDate ? `${authoredDate}T12:00:00.000Z` : post.technicalReviewDate);
  if (Number.isNaN(parsed.getTime())) return post.technicalReviewDate;

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
};


const STANDALONE_REPAIR_PATHS: Record<string, { title: string; intro: string; links: RelatedLinkItem[] }> = {
  'windows-11-100-disk-usage-causes-solutions': {
    title: 'Windows 11 100% Disk Usage: related repair paths',
    intro: 'Once you identify persistent storage activity, use the matching KCROC service or problem path instead of changing Windows settings at random.',
    links: [
      { href: '/laptop-running-very-slow', label: 'Laptop Running Extremely Slow', description: 'For slow boots, freezing and persistent high disk usage across everyday tasks.' },
      { href: '/ssd-ram-upgrade-kuwait', label: 'SSD & RAM Upgrade Kuwait', description: 'For confirmed storage or memory bottlenecks that can be solved with a compatible upgrade.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For deeper diagnosis when Windows, thermals, storage and hardware symptoms overlap.' },
      { href: '/laptop-overheating-kuwait', label: 'Laptop Overheating', description: 'For cases where slow performance is accompanied by high temperatures or thermal throttling.' },
    ],
  },
  'how-often-clean-laptop-replace-thermal-paste-kuwait': {
    title: 'Laptop cooling: related repair paths',
    intro: 'If cleaning or thermal maintenance is no longer enough, use the repair path that matches the symptom.',
    links: [
      { href: '/laptop-cleaning-thermal-paste-kuwait', label: 'Standard Laptop Cleaning & Thermal Paste', description: 'For non-gaming Windows laptop fan noise, blocked vents and diagnosis-led thermal service.' },
      { href: '/laptop-overheating-kuwait', label: 'Laptop Overheating', description: 'For persistent high temperatures, thermal throttling, or unexpected shutdowns.' },
      { href: '/gaming-laptop-cleaning-kuwait', label: 'Gaming Laptop Cleaning', description: 'For dust-restricted airflow, fan noise, and gaming-laptop thermal maintenance.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For broader diagnosis when cooling symptoms overlap with another hardware fault.' },
      { href: '/motherboard-repair-kuwait', label: 'Motherboard Repair Kuwait', description: 'For board-level faults that remain after cooling checks.' },
    ],
  },
  'laptop-wont-turn-on-causes-fixes': {
    title: "Laptop won't turn on: related repair paths",
    intro: 'Use the symptom that best matches what the laptop is actually doing before choosing a repair destination.',
    links: [
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'The broader repair and diagnosis path when the exact cause of the no-start problem is not yet known.' },
      { href: '/motherboard-repair-kuwait', label: 'Motherboard Repair Kuwait', description: 'For measured board-level power, charging, short-circuit, or component faults.' },
      { href: '/laptop-screen-repair-kuwait', label: 'Laptop Screen Repair', description: 'For laptops that power on but remain on a black or failed internal display.' },
      { href: '/battery-replacement-kuwait', label: 'Battery Replacement', description: 'For confirmed battery wear, swelling, failed cells, or battery-related shutdown symptoms.' },
      { href: '/problems', label: 'Laptop Problems', description: 'Browse the broader laptop and computer problem hub when the startup symptom is still being classified.' },
      { href: '/blog/why-is-my-laptop-so-slow', label: "Why Is My Laptop So Slow in 2026?", description: 'A measurement-led guide to memory pressure, storage latency, thermal limits and power behaviour.' },
      { href: '/laptop-overheating-kuwait', label: 'Laptop Overheating', description: 'For shutdowns or startup failures associated with excessive heat, thermal throttling, or cooling problems.' },
      { href: '/windows-wont-boot-kuwait', label: "Windows Won't Boot", description: 'Use this path when the laptop powers on and reaches the boot or Windows stage but cannot start the operating system.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Repair', description: 'For related power, startup, GPU, or stability symptoms on gaming systems.' },
      { href: '/contact', label: 'Contact / Booking', description: 'Contact KCROC to arrange diagnosis and repair after basic checks have been completed.' },
    ],
  },
  'laptop-wont-turn-on': {
    title: "Laptop won't turn on: related repair paths",
    intro: 'Use the symptom that best matches what the laptop is actually doing before choosing a repair destination.',
    links: [
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'The broader repair and diagnosis path when the exact cause of the no-start problem is not yet known.' },
      { href: '/computer-repair-kuwait', label: 'Computer Repair Kuwait', description: 'For desktops, gaming PCs and other devices that will not power on.' },
      { href: '/motherboard-repair-kuwait', label: 'Motherboard Repair Kuwait', description: 'For measured board-level power, charging, short-circuit, or component faults.' },
      { href: '/laptop-screen-repair-kuwait', label: 'Laptop Screen Repair', description: 'For laptops that power on but remain on a black or failed internal display.' },
      { href: '/battery-replacement-kuwait', label: 'Battery Replacement', description: 'For confirmed battery wear, swelling, failed cells, or battery-related shutdown symptoms.' },
      { href: '/windows-wont-boot-kuwait', label: "Windows Won't Boot", description: 'Use this path when the laptop powers on but cannot start the operating system.' },
    ],
  },
  'laptop-temperatures-kuwait-safe-cpu-gpu-temperatures': {
    title: 'Laptop temperatures: related repair paths',
    intro: 'If temperature readings are accompanied by performance loss, shutdowns, or persistent fan problems, continue to the matching service path.',
    links: [
      { href: '/laptop-overheating-kuwait', label: 'Laptop Overheating', description: 'Use the problem page for sustained heat, thermal throttling, or unexpected shutdowns.' },
      { href: '/gaming-laptop-cleaning-kuwait', label: 'Gaming Laptop Cleaning', description: 'For dust-restricted airflow, fan noise, and thermal maintenance on gaming laptops.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For broader diagnosis when cooling symptoms overlap with other hardware faults.' },
      { href: '/motherboard-repair-kuwait', label: 'Motherboard Repair Kuwait', description: 'For board-level power or component faults that remain after cooling checks.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Repair', description: 'For desktop gaming systems with persistent thermal, power or GPU instability.' },
      { href: '/pricing', label: 'KCROC repair pricing', description: 'See current starting references; the final price depends on diagnosis and compatible parts.' },
    ],
  },
  'why-8gb-ram-is-no-longer-enough-for-windows-11': {
    title: 'RAM upgrade: related repair paths',
    intro: 'When memory pressure is the issue, connect the informational article to the upgrade and diagnostic services that can resolve it.',
    links: [
      { href: '/ssd-ram-upgrade-kuwait', label: 'SSD & RAM Upgrade Kuwait', description: 'The direct service path for memory upgrades and storage improvements.' },
      { href: '/laptop-running-very-slow', label: 'Laptop Running Very Slow', description: 'For slowdowns where RAM, storage, thermals, or background software may all contribute.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'Use broader diagnosis when performance problems are not explained by memory alone.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For gaming systems where RAM capacity interacts with GPU, CPU, thermals, or stability.' },
    ],
  },
  '10-reasons-why-people-are-dumping-windows-11': {
    title: 'Windows troubleshooting: related repair paths',
    intro: 'If a Windows complaint has become a concrete fault, move to the relevant diagnostic destination instead of treating every issue as an operating-system problem.',
    links: [
      { href: '/windows-wont-boot-kuwait', label: "Windows Won't Boot", description: 'For startup failures, boot loops, or systems that cannot reach Windows normally.' },
      { href: '/blue-screen-of-death-bsod-fix-kuwait', label: 'BSOD Diagnostic', description: 'For repeated blue-screen crashes and stop-code troubleshooting.' },
      { href: '/computer-repair-kuwait', label: 'Computer Hardware Repair', description: 'For physical PC and laptop faults; KCROC does not provide malware removal.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For hardware or mixed software/hardware faults that need technician diagnosis.' },
    ],
  },
  'gaming-pc-mistakes-kuwait': {
    title: 'Gaming PC problems: related repair paths',
    intro: 'Connect common gaming-PC mistakes to the service or evidence page that matches the resulting hardware symptom.',
    links: [
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For instability, crashes, artifacting, GPU, RAM, power, and component-level faults.' },
      { href: '/blog/gaming-pc-cooling', label: 'Gaming PC Cooling Guide', description: 'For heat, dust, fan, airflow, and thermal-interface problems.' },
      { href: '/motherboard-repair-kuwait', label: 'Motherboard Repair Kuwait', description: 'For board-level faults caused by power, thermal, or component problems.' },
    ],
  },
  'microsoft-windows-surface-event-october-7-2026': {
    title: 'Next PC research: related KCROC guides and repair paths',
    intro: 'Use these existing KCROC pages to compare laptop platforms, plan a purchase, or move from a technology question to a real repair or upgrade diagnosis.',
    links: [
      { href: '/blog/laptop-buying-guide-kuwait-2026', label: 'Laptop Buying Guide 2026', description: 'Compare processor, memory, storage, cooling, display and ownership factors before buying a laptop in Kuwait.' },
      { href: '/blog/intel-core-ultra-vs-amd-ryzen-ai', label: 'Intel Core Ultra vs AMD Ryzen AI', description: 'A practical comparison of current Windows processor platforms and the role of AI acceleration.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For persistent performance, thermal, power or hardware problems that need technician diagnosis.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For GPU, gaming, power, cooling and component-level faults on high-performance systems.' },
    ],
  },
  'gaming-pc-not-turning-on-kuwait': {
    title: 'Gaming PC no-power: related repair paths',
    intro: 'Use the symptom path to separate total no-power, no-POST and no-display failures before ordering parts.',
    links: [
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Repair Kuwait', description: 'Main repair service for power, motherboard, GPU, cooling and stability faults.' },
      { href: '/guides/gaming-pc-black-screen-no-display-kuwait', label: 'Gaming PC Black Screen / No Display', description: 'Use this when the PC powers on but the monitor remains blank.' },
      { href: '/guides/gaming-pc-random-shutdown-kuwait', label: 'Gaming PC Random Shutdown', description: 'For instant power loss during gaming or sustained load.' },
    ],
  },
  'gaming-pc-black-screen-no-display-kuwait': {
    title: 'Gaming PC no-display: related repair paths',
    intro: 'A black screen can be a display-path, GPU, RAM, BIOS or motherboard problem. Use the related paths to classify it.',
    links: [
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Repair Kuwait', description: 'For GPU, VRAM, BIOS/VBIOS, motherboard and stability diagnosis.' },
      { href: '/guides/gaming-gpu-artifacts-repair-kuwait', label: 'GPU Artifacting & Black Screen', description: 'For visual corruption, flickering or black screens that appear under GPU load.' },
    ],
  },
  'gaming-gpu-artifacts-repair-kuwait': {
    title: 'GPU artifacting: related repair paths',
    intro: 'Artifacting can be software, display-path, thermal or hardware related. Use repeatability and load behavior to narrow the fault.',
    links: [
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Repair Kuwait', description: 'For GPU, VRAM, power-delivery and board-level gaming hardware diagnosis.' },
      { href: '/blog/gaming-pc-cooling', label: 'Gaming PC Cooling Guide', description: 'For thermal behavior, airflow, fans and cooling-related instability.' },
      { href: '/guides/gaming-pc-random-shutdown-kuwait', label: 'Gaming PC Random Shutdown', description: 'For GPU or system instability that ends in sudden power loss.' },
    ],
  },
  'gaming-pc-random-shutdown-kuwait': {
    title: 'Gaming PC shutdowns: related repair paths',
    intro: 'Sudden power loss under gaming load points toward a smaller set of power, thermal and stability branches.',
    links: [
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Repair Kuwait', description: 'For PSU, VRM, cooling, GPU and controlled-load diagnostics.' },
      { href: '/blog/gaming-pc-cooling', label: 'Gaming PC Cooling Guide', description: 'For overheating, airflow, fan, cooler and thermal-interface issues.' },
      { href: '/guides/gaming-pc-not-turning-on-kuwait', label: 'Gaming PC Won’t Turn On', description: 'For systems that became completely dead or intermittently refuse to start.' },
    ],
  },

  'windows-11-wifi-keeps-disconnecting': {
    title: 'Windows 11 Wi-Fi disconnects: related troubleshooting and repair paths',
    intro: 'Use the network guides together to separate Wi-Fi-link failures from internet-access failures, then move to hardware diagnosis when the symptom follows the laptop.',
    links: [
      { href: '/guides/windows-11-connected-to-wifi-but-no-internet', label: 'Connected to Wi-Fi but No Internet', description: 'Use this guide when the Wi-Fi link remains connected but websites and apps lose internet access.' },
      { href: '/guides/windows-gaming-frame-time-stutter', label: 'Windows Gaming Frame-Time Stutter', description: 'For gaming performance symptoms that can be confused with network or input problems.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For persistent hardware faults involving the adapter, antenna, motherboard or physical damage.' },
      { href: '/motherboard-repair-kuwait', label: 'Motherboard Repair Kuwait', description: 'For measured board-level faults when wireless and related devices fail together.' },
    ],
  },
  'windows-11-connected-to-wifi-but-no-internet': {
    title: 'Windows 11 no-internet troubleshooting: related paths',
    intro: 'Use the symptom split to determine whether the failure is the local Wi-Fi link, Windows networking, the router or the upstream internet connection.',
    links: [
      { href: '/guides/windows-11-wifi-keeps-disconnecting', label: 'Windows 11 Wi-Fi Keeps Disconnecting', description: 'Use this when the laptop repeatedly loses the wireless connection itself.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For persistent laptop-side connectivity faults after controlled network testing.' },
      { href: '/problems', label: 'Computer Problems', description: 'Browse KCROC problem pages when the symptom turns into a broader Windows or hardware fault.' },
    ],
  },
  'windows-11-100-cpu-usage': {
    title: 'Windows 11 high CPU usage: related performance paths',
    intro: 'Connect CPU symptoms to the relevant performance, thermal and repair pages instead of replacing hardware before the bottleneck is proven.',
    links: [
      { href: '/laptop-running-very-slow', label: 'Laptop Running Very Slow', description: 'For performance problems involving CPU, memory, storage, thermals or background software.' },
      { href: '/laptop-overheating-kuwait', label: 'Laptop Overheating', description: 'For high CPU usage paired with excessive temperatures, fan problems or thermal throttling.' },
      { href: '/blog/windows-11-100-disk-usage-causes-solutions', label: 'Windows 11 100% Disk Usage', description: 'Use this when CPU spikes are accompanied by severe disk activity and system paging.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For persistent high load, instability, shutdowns or hardware faults that survive software diagnosis.' },
    ],
  },
  'ssd-not-detected-windows-11': {
    title: 'SSD not detected: related storage and repair paths',
    intro: 'A missing SSD can be a Windows volume problem, a compatibility issue, a slot/controller problem or a failing drive. Preserve data before making changes.',
    links: [
      { href: '/ssd-ram-upgrade-kuwait', label: 'SSD & RAM Upgrade Kuwait', description: 'For new SSD installations and confirmed upgrade needs.' },
      { href: '/blog/windows-11-100-disk-usage-causes-solutions', label: 'Windows 11 100% Disk Usage', description: 'Related troubleshooting for storage bottlenecks and high disk activity.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For storage faults that require hands-on diagnostics of slots, controllers or system hardware.' },
      { href: '/motherboard-repair-kuwait', label: 'Motherboard Repair Kuwait', description: 'For board-level storage controller, power or slot faults.' },
    ],
  },
  'windows-troubleshooting-complete-guide': {
    title: 'Windows troubleshooting: related repair paths',
    intro: 'Once the symptom points to a specific layer, move from the universal framework to the guide or service that matches what the machine is actually doing.',
    links: [
      { href: '/guides/windows-11-update-problems', label: 'Windows 11 Update Problems', description: 'Error codes, failed installs and update recovery in detail.' },
      { href: '/guides/windows-11-connected-to-wifi-but-no-internet', label: 'Connected to Wi-Fi but No Internet', description: 'Router, DNS, DHCP, VPN and adapter checks in order.' },
      { href: '/guides/ssd-not-detected-windows-11', label: 'SSD Not Detected in Windows 11', description: 'For storage that disappears or fails during repair.' },
      { href: '/windows-wont-boot-kuwait', label: "Windows Won't Boot", description: 'For boot loops and systems that cannot reach Windows.' },
      { href: '/blue-screen-of-death-bsod-fix-kuwait', label: 'BSOD Diagnostic', description: 'For repeated stop-code crashes that survive software checks.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For hardware faults in storage, memory, power or cooling.' },
    ],
  },
  'windows-11-update-problems': {
    title: 'Windows 11 Update problems: related repair paths',
    intro: 'When an update failure turns into a specific symptom, move from generic Windows Update troubleshooting to the problem page that matches what the machine is actually doing.',
    links: [
      { href: '/windows-wont-boot-kuwait', label: "Windows Won't Boot", description: 'For systems that no longer reach Windows after an update or restart.' },
      { href: '/blue-screen-of-death-bsod-fix-kuwait', label: 'BSOD Diagnostic', description: 'For repeated stop-code crashes that began after an update or driver change.' },
      { href: '/laptop-repair-kuwait', label: 'Laptop Repair Kuwait', description: 'For update failures associated with storage, power, thermal or hardware instability.' },
      { href: '/guides/ssd-not-detected-windows-11', label: 'SSD Not Detected in Windows 11', description: 'For updates that expose storage or drive-detection problems.' },
    ],
  },
  'gaming-pc-optimization-2026': {
    title: 'Gaming PC optimization: the measurement-first cluster',
    intro: 'Start with the bottleneck, then branch into frame-time, shaders, drivers, RAM, thermals, latency and hardware diagnosis.',
    links: [
      { href: '/guides/windows-gaming-performance-stutter-fix', label: 'Windows Gaming Stutter Guide', description: 'Deep troubleshooting for frame-time spikes, overlays, shaders, driver latency and thermal behavior.' },
      { href: '/guides/windows-gaming-frame-time-stutter', label: 'Gaming Stutter With High FPS', description: 'Use frame-time to explain why high average FPS can still feel uneven.' },
      { href: '/guides/shader-compilation-stutter-windows', label: 'Shader Compilation Stutter', description: 'For repeatable first-use hitches caused by rendering pipeline preparation.' },
      { href: '/guides/dpc-latency-gaming-stutter', label: 'DPC Latency & Gaming Stutter', description: 'Advanced driver-timing diagnostics when simpler branches do not explain the hitch.' },
      { href: '/blog/gaming-pc-cooling', label: 'Gaming PC Cooling Guide', description: 'Investigate temperature, airflow, fans and sustained-load performance.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For artifacts, crashes, unstable power, thermal faults or hardware instability.' },
    ],
  },
  'windows-gaming-performance-stutter-fix': {
    title: 'Windows gaming performance: related troubleshooting paths',
    intro: 'Use the cluster as a decision tree: measure frame-time first, then branch into Game Bar, shaders, driver latency, thermals or hardware.',
    links: [
      { href: '/guides/gaming-pc-optimization-2026', label: 'Gaming PC Optimization 2026', description: 'Start with the broader measurement-first optimization workflow before branching into stutter-specific diagnostics.' },
      { href: '/guides/gamebar-presence-writer-fix', label: 'GameBarPresenceWriter.exe Fix', description: 'The proven KCROC guide for Game Bar presence, capture activity and advanced rollback-first troubleshooting.' },
      { href: '/guides/windows-gaming-frame-time-stutter', label: 'High FPS but Gaming Stutter', description: 'Understand frame-time spikes and test smoothness before changing system settings.' },
      { href: '/guides/shader-compilation-stutter-windows', label: 'Shader Compilation Stutter', description: 'Recognize first-use shader and pipeline compilation hitches and avoid unnecessary cache resets.' },
      { href: '/guides/dpc-latency-gaming-stutter', label: 'DPC Latency & Gaming Stutter', description: 'Advanced driver-latency troubleshooting for repeatable timing-related hitches.' },
      { href: '/blog/gaming-pc-cooling', label: 'Gaming PC Cooling Guide', description: 'Investigate dust, fans, thermal interfaces and sustained-load heat when stutter follows temperature.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For crashes, artifacts, unstable power, thermal faults or hardware problems that survive software testing.' },
    ],
  },
  'windows-gaming-frame-time-stutter': {
    title: 'Frame-time troubleshooting: next steps',
    intro: 'Once you know the hitch is real, use the branch that matches the trigger instead of applying a generic gaming-optimization list.',
    links: [
      { href: '/guides/gaming-pc-optimization-2026', label: 'Gaming PC Optimization 2026', description: 'Return to the measurement-first pillar before applying a specialized stutter fix.' },
      { href: '/guides/windows-gaming-performance-stutter-fix', label: 'Windows Gaming Stutter Guide', description: 'The cluster hub for frame-time, overlays, shaders, driver latency and thermal testing.' },
      { href: '/guides/gamebar-presence-writer-fix', label: 'GameBarPresenceWriter.exe Fix', description: 'Use when the hitch is linked specifically to Game Bar or capture activity.' },
      { href: '/guides/shader-compilation-stutter-windows', label: 'Shader Compilation Stutter', description: 'Use when hitches follow first-use effects, materials or game areas.' },
      { href: '/blog/gaming-pc-cooling', label: 'Gaming PC Cooling Guide', description: 'Use when frame-time becomes worse as temperature rises.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For persistent stutter with crashes, artifacts, power or hardware symptoms.' },
    ],
  },
  'shader-compilation-stutter-windows': {
    title: 'Shader stutter: related troubleshooting paths',
    intro: 'Compare first-use shader behavior with the other common causes of PC gaming hitching before changing drivers or deleting caches.',
    links: [
      { href: '/guides/gaming-pc-optimization-2026', label: 'Gaming PC Optimization 2026', description: 'Return to the measurement-first pillar before applying a specialized stutter fix.' },
      { href: '/guides/windows-gaming-performance-stutter-fix', label: 'Windows Gaming Stutter Guide', description: 'Broader decision tree for frame-time, overlays, drivers, shaders and thermals.' },
      { href: '/guides/windows-gaming-frame-time-stutter', label: 'High FPS but Gaming Stutter', description: 'Learn how to distinguish frame-time spikes from an ordinary GPU-bound workload.' },
      { href: '/guides/gamebar-presence-writer-fix', label: 'GameBarPresenceWriter.exe Fix', description: 'Use the dedicated Game Bar branch when the hitch follows overlay or capture activity.' },
      { href: '/guides/dpc-latency-gaming-stutter', label: 'DPC Latency & Gaming Stutter', description: 'Advanced branch when timing-related driver activity is a stronger hypothesis.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For stutter accompanied by crashes, artifacts or suspected GPU/VRAM/power instability.' },
    ],
  },
  'dpc-latency-gaming-stutter': {
    title: 'DPC latency: related troubleshooting paths',
    intro: 'DPC/ISR analysis is an advanced branch. Use the simpler gaming-performance branches first and return here when the evidence points to driver timing.',
    links: [
      { href: '/guides/gaming-pc-optimization-2026', label: 'Gaming PC Optimization 2026', description: 'Return to the measurement-first pillar before applying a specialized stutter fix.' },
      { href: '/guides/windows-gaming-performance-stutter-fix', label: 'Windows Gaming Stutter Guide', description: 'Start here to separate frame-time, overlays, shaders, thermals and driver-related causes.' },
      { href: '/guides/windows-gaming-frame-time-stutter', label: 'High FPS but Gaming Stutter', description: 'Confirm that the symptom is a real frame-time problem before tracing drivers.' },
      { href: '/guides/gamebar-presence-writer-fix', label: 'GameBarPresenceWriter.exe Fix', description: 'Test Game Bar and capture activity separately from driver latency.' },
      { href: '/guides/shader-compilation-stutter-windows', label: 'Shader Compilation Stutter', description: 'Check first-use shader and pipeline compilation before blaming drivers.' },
      { href: '/gaming-pc-repair-kuwait', label: 'Gaming PC Hardware Repair Kuwait', description: 'For persistent instability, crashes, artifacts, thermal faults or hardware problems.' },
      { href: '/gaming-laptop-cleaning-kuwait', label: 'Gaming Laptop Cleaning', description: 'For dust-restricted airflow, fan noise and temperature-linked throttling on gaming laptops.' },
      { href: '/pricing', label: 'KCROC repair pricing', description: 'Review published starting ranges before requesting a model-specific quote.' },
    ],
  },

};

const AUTHOR_URL = `${business.websiteUrl}/author/imran`;
const AUTHOR_IMAGE_URL =
  'https://res.cloudinary.com/dsbwzags3/image/upload/f_auto,q_auto:good,w_800,c_limit/KCROC-Owner-Image_zpdyg4';

const INTERNAL_LINK_LABELS: Record<string, string> = {
  'https://www.computerrepairkuwait.com/guides/windows-11-update-problems':
    'Windows 11 Update Problems',
  'https://www.computerrepairkuwait.com/blog/windows-11-100-disk-usage-causes-solutions':
    'Windows 11 100% Disk Usage: Causes & Solutions',
  'https://www.computerrepairkuwait.com/guides/bios-uefi-recovery-kuwait':
    'BIOS & UEFI Recovery Guide',
  'https://www.computerrepairkuwait.com/guides/bitlocker-recovery-key-after-bios-update':
    'BitLocker Recovery Key After a BIOS Update',
  'https://www.computerrepairkuwait.com/guides/windows-gaming-frame-time-stutter':
    'Gaming Stutter With High FPS',
  'https://www.computerrepairkuwait.com/guides/shader-compilation-stutter-windows':
    'Shader Compilation Stutter',
  'https://www.computerrepairkuwait.com/guides/dpc-latency-gaming-stutter':
    'DPC Latency & Gaming Stutter',
  'https://www.computerrepairkuwait.com/gaming-pc-repair-kuwait':
    'Gaming PC Hardware Repair',
  'https://www.computerrepairkuwait.com/guides/ssd-not-detected-windows-11':
    'SSD Not Detected Diagnostic Guide',
  'https://www.computerrepairkuwait.com/guides/why-is-my-laptop-so-hot':
    'Laptop Overheating & Thermal Troubleshooting Guide',
  'https://www.computerrepairkuwait.com/motherboard-repair-kuwait':
    'Component-Level Motherboard Repair in Kuwait',
  'https://www.computerrepairkuwait.com/gaming-laptop-cleaning-kuwait':
    'Gaming Laptop Cleaning & Thermal Service',
  'https://www.computerrepairkuwait.com/contact':
    'Contact KCROC',
};

const TECHNICAL_SOURCE_LABELS: Record<string, string> = {
  "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/":
    "NVIDIA — DLSS 5 rollout, October model and Hogwarts Legacy benchmarks",
  "https://www.nvidia.com/en-us/drivers/details/284062/":
    "NVIDIA — GeForce Game Ready Driver 621.14 WHQL release",
  "https://steamcommunity.com/app/990080/announcements/":
    "Hogwarts Legacy — PC patch notes, November 5, 2026",
  "https://portkeygamessupport.wbgames.com/hc/en-us/articles/56349775286419-Enabling-NVIDIA-DLSS-5-Neural-Rendering-in-Hogwarts-Legacy-PC-Steam-EGS-or-Windows-PC":
    "Portkey Games Support — DLSS 5 setup and requirements",
  "https://support.nba2k.com/hc/en-us/articles/55077998389267-NBA-2K27-NVIDIA-DLSS-5":
    "NBA 2K Support — DLSS 5 launch and compatibility details",
  "https://warthunder.com/en/news/10306-development-nvidia-dlss-5-is-coming-to-war-thunder-en":
    "War Thunder — Eagle's Shadow DLSS 5 announcement",
  "https://developer.nvidia.com/blog/nvidia-dlss-4-5-delivers-super-resolution-upgrades-and-new-dynamic-multi-frame-generation":
    "NVIDIA Developer — DLSS 4.5 Super Resolution and Multi Frame Generation",
  "https://research.nvidia.com/labs/adlr/DLSS5/":
    "NVIDIA Research — DLSS 5 3D-Guided Neural Rendering",
  "https://www.techspot.com/community/topics/testing-dlss-5s-real-performance-no-6x-frame-gen.298703/":
    "TechSpot — Independent DLSS 5 performance testing",
  "https://www.computerbase.de/artikel/grafikkarten/dlss-5-test-hogwarts-legacy.100187/seite-2":
    "ComputerBase — DLSS 5 performance testing in Hogwarts Legacy",
  'https://support.microsoft.com/en-us/windows/experience/compatibility/windows-11-system-requirements':
    'Microsoft Support — Windows 11 system requirements',
  'https://support.microsoft.com/en-us/windows/experience/compatibility/all-about-computer-memory':
    'Microsoft Support — All about computer memory',
  'https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/introduction-to-the-page-file':
    'Microsoft Learn — Introduction to the page file',
  'https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/how-to-determine-the-appropriate-page-file-size-for-64-bit-versions-of-windows':
    'Microsoft Learn — Page-file sizing guidance',
  'https://support.google.com/chrome/answer/12929150?hl=en':
    'Google Chrome Help — Memory Saver and performance settings',
  'https://www.computerrepairkuwait.com/guides/windows-11-100-cpu-usage':
    'Windows 11 100% CPU Usage: Causes, Diagnosis & Safe Fixes',
  'https://www.computerrepairkuwait.com/guides/windows-troubleshooting-complete-guide':
    'Windows Troubleshooting: Complete Guide',
  'https://blogs.windows.com/windows-insider/2026/10/02/announcing-new-builds-for-2-october-2026/':
    'Microsoft official source — Windows Insider event announcement',
  'https://www.microsoft.com/en-us/surface/devices/surface-laptop-ultra':
    'Microsoft official source — Surface Laptop Ultra product page',
  'https://blogs.windows.com/devices/2026/05/31/introducing-surface-laptop-ultra-made-for-world-makers/':
    'Microsoft official source — Surface Laptop Ultra announcement',
  'https://nvidianews.nvidia.com/news/nvidia-microsoft-windows-pcs-agents-rtx-spark':
    'NVIDIA official source — RTX Spark and Microsoft Windows PCs',
  'https://blogs.windows.com/devices/2026/09/23/introducing-surface-pro-12-inch-and-surface-laptop-13-inch-with-snapdragon-x2/':
    'Microsoft official source — Snapdragon X2 Plus Surface announcement',
  'https://www.qualcomm.com/news/onq/2026/09/snapdragon-summit-agentic-ai-pcs-linux':
    'Qualcomm official source — Snapdragon Summit 2026 coverage',
  'https://www.youtube.com/@Windows':
    'Official Windows YouTube channel',
  'https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows':
    'Microsoft Support — Tips to improve PC performance in Windows',
  'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/storage-settings-in-windows':
    'Microsoft Support — Storage settings in Windows',
  'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/free-up-drive-space-in-windows':
    'Microsoft Support — Free up drive space in Windows',
  'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/defragment-optimize-your-data-drives-in-windows':
    'Microsoft Support — Defragment / optimize your data drives in Windows',
  'https://support.microsoft.com/en-us/windows/security/windows-security/device-performance-and-health-in-the-windows-security-app':
    'Microsoft Support — Device performance & health',
  'https://support.microsoft.com/en-US/Windows/Experience/Startup-Boot/configure-startup-applications-in-windows':
    'Microsoft Support — Configure Startup applications',
  'https://support.microsoft.com/en-us/windows/security/threat-malware-protection/protect-your-pc-from-unwanted-software':
    'Microsoft Support — Protect your PC from unwanted software',
  'https://support.microsoft.com/en-us/windows/experience/backup-recovery/recovery-options-in-windows':
    'Microsoft Support — Recovery options in Windows',
  'https://support.microsoft.com/en-us/windows/experience/compatibility/how-to-know-it-s-time-for-a-new-pc':
    "Microsoft Support — How to know it's time for a new PC",
  'https://learn.microsoft.com/en-us/windows/apps/develop/settings/settings-windows-11':
    'Microsoft Learn — Windows 11 settings reference',
  'https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-applicationmanagement':
    'Microsoft Learn — AllowGameDVR policy',
  'https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/introduction-to-dpcs':
    'Microsoft Learn — Introduction to DPCs',
  'https://learn.microsoft.com/en-us/windows-hardware/drivers/devtest/example-15--measuring-dpc-isr-time':
    'Microsoft Learn — Measuring DPC/ISR time',
  'https://learn.microsoft.com/en-us/samples/microsoft/directx-graphics-samples/d3d12-pipeline-state-cache-sample-win32/':
    'Microsoft Learn — Direct3D 12 pipeline-state cache sample',
  'https://support.microsoft.com/en-us/windows/hardware/display-graphics/optimizations-for-windowed-games-in-windows-11':
    'Microsoft Support — Optimizations for windowed games, flip model, Auto HDR and VRR',
  'https://github.com/GameTechDev/PresentMon':
    'Intel GameTechDev — PresentMon frame-time capture tool',
  'https://github.com/GameTechDev/PresentMon/blob/main/README-ConsoleApplication.md':
    'Intel GameTechDev — PresentMon CSV metrics and frame-time fields',
  'https://github.com/CXWorld/CapFrameX':
    'CapFrameX — PresentMon capture, frame-time charts and comparison tool',
  'https://www.msi.com/support/technical_details/VGA_MSI_Utility_AfterBurner':
    'MSI — Afterburner hardware monitoring and RTSS setup',
  'https://www.msi.com/blog/msi-afterburner-on-screen-display':
    'MSI — Afterburner framerate graph and on-screen display guide',
  'https://developer.nvidia.com/rtx/streamline/get-started':
    'NVIDIA Developer — DLSS Frame Generation requirements, including HAGS',
  'https://learn.microsoft.com/en-us/windows/security/hardware-security/enable-virtualization-based-protection-of-code-integrity':
    'Microsoft Learn — Memory Integrity (HVCI) and Virtualization-Based Security',
  'https://learn.microsoft.com/en-us/windows/wsl/faq':
    'Microsoft Learn — Virtual Machine Platform and WSL 2 requirements',
  'https://learn.microsoft.com/en-us/windows/win32/api/dxgi1_4/ns-dxgi1_4-dxgi_query_video_memory_info':
    'Microsoft Learn — DXGI video-memory budget and CurrentUsage',
  'https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html':
    'Intel — Processor Tjunction temperature and thermal protection limits',
  'https://www.hwinfo.com/download/':
    'HWiNFO — Hardware monitoring and sensor logging',
  'https://nvidia.custhelp.com/app/answers/detail/a_id/5157/~/what-is-multi-plane-overlay-%28mpo%29-in-windows-11':
    'NVIDIA Support — Multi-Plane Overlay (MPO) in Windows 11',
  'https://www.tomshardware.com/peripherals/gaming-mice/do-you-need-a-mouse-with-an-8k-polling-rate':
    'Tom’s Hardware — 8,000 Hz mouse polling rate and CPU trade-offs',

  'https://www.nvidia.com/en-gb/geforce/news/geforce-rtx-30-series-resizable-bar-support/':
    'NVIDIA — Resizable BAR',
  'https://www.amd.com/en/products/processors/chipsets/am5.html':
    'AMD — AM5 and EXPO platform information',
  'https://docs.amd.com/r/en-US/68886-ryzen-master-user-guide/Curve-Optimizer':
    'AMD — Ryzen Master Curve Optimizer',
  'https://www.nvidia.com/en-us/geforce/technologies/reflex/':
    'NVIDIA — Reflex',
  'https://www.nvidia.com/en-gb/geforce/guides/system-latency-optimization-guide/':
    'NVIDIA — System latency optimization',
  'https://support.microsoft.com/en-us/help/4026181':
    'Microsoft Support — Find your BitLocker recovery key',
  'https://learn.microsoft.com/en-us/troubleshoot/windows-client/windows-security/suspend-bitlocker-protection-non-microsoft-updates':
    'Microsoft Learn — Suspend BitLocker protection for non-Microsoft updates',
  'https://www.microsoft.com/en-us/software-download/windows11': 'Download the official Windows 11 26H2 ISO from Microsoft',
  'https://www.microsoft.com/en-us/software-download/windows11arm64': 'Download official Windows 11 Arm64 installation media',
  'https://www.microsoft.com/en-us/windows/get-windows-11': 'Check Microsoft’s Windows 11 hardware requirements',
  'https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information': 'Check Microsoft’s Windows 11 release information',
  'https://blogs.windows.com/windowsexperience/2026/09/29/how-to-get-windows-11-2026-update/': 'Read Microsoft’s Windows 11 2026 Update announcement',
  'https://support.microsoft.com/en-au/servicing/os/windows-11/2026/09/windows-11-version-26h2-update-history': 'View the Windows 11 version 26H2 update history',
  'https://learn.microsoft.com/en-us/windows/compatibility/windows-11/': 'Review Microsoft’s Windows 11 compatibility requirements',
  'https://www.intel.com/content/www/us/en/support/processors/_https_/www.intel.la/content/www/us/en/support/articles/000005597/processors.html': 'Intel’s supported processor list',
  'https://www.intel.com/content/www/us/en/support/articles/000088048/processors.html': 'Intel processor support and compatibility information',
  'https://www.amd.com/en/products/processors/laptop/ryzen/200-series/amd-ryzen-7-260.html': 'AMD Ryzen 200 Series processor specifications',
  'https://newsroom.ibm.com/2026-11-06-ibm-unveils-its-most-advanced-quantum-computer-in-chicago,-marking-a-milestone-for-illinoiss-quantum-future':
    'IBM Newsroom — Quantum System Two deployment in Chicago (November 6, 2026)',
  'https://www.ibm.com/quantum/blog/chicago-quantum-computer':
    'IBM Quantum — Chicago research ecosystem and National Quantum Algorithm Center',
  'https://www.ibm.com/quantum/blog/nighthawk-r2':
    'IBM Quantum — Nighthawk r2 processor architecture and reset performance',
  'https://news.uchicago.edu/story/ibms-most-advanced-quantum-computer-unveiled-uchicagos-hyde-park-labs':
    'University of Chicago News — Quantum System Two at Hyde Park Labs',
  'https://www.ibm.com/quantum/hardware':
    'IBM Quantum — Hardware and Starling roadmap',
  'https://quantum.cloud.ibm.com/docs/en/guides/changelog-quantum-compute-service':
    'IBM Quantum Documentation — ibm_phoenix backend and Nighthawk r2 repetition delay',
  'https://quantum.cloud.ibm.com/docs/en/guides/processor-types':
    'IBM Quantum Documentation — Nighthawk and Heron processor types',
  'https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits':
    'IBM Newsroom — 70-logical-qubit verified computation with the University of Chicago (July 30, 2026)',
  'https://www.ncsa.illinois.edu/quantum-centric-supercomputing-at-sc26/':
    'NCSA — IBM Quantum and DeltaAI hybrid demonstration scheduled for SC26',
  'https://newsroom.ibm.com/2025-11-12-ibm-delivers-new-quantum-processors,-software,-and-algorithm-breakthroughs-on-path-to-advantage-and-fault-tolerance':
    'IBM Newsroom — Nighthawk connectivity and 300mm quantum-chip fabrication announcement',
  'https://gov.illinois.gov/news/press-release.32731.html':
    'State of Illinois — $500 million investment in the Illinois Quantum and Microelectronics Park',
  'https://epa.illinois.gov/topics/community-relations/sites/iqmp.html':
    'Illinois EPA — Illinois Quantum and Microelectronics Park site information',
  'https://support.microsoft.com/en-gb/windows/experience/storage-filemanagement/disk-management-in-windows':
    'Microsoft Support — Disk Management in Windows',
  'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/storage-spaces-in-windows':
    'Microsoft Support — Storage Spaces in Windows',
  'https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/troubleshoot-data-corruption-and-disk-errors':
    'Microsoft Learn — Troubleshoot data corruption and disk errors (Event IDs 129, 153 and 157)',
  'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device':
    'Microsoft Support — What to do about a critical warning for a storage device',
  'https://www.intel.com/content/www/us/en/support/articles/000057787/memory-and-storage/intel-optane-memory.html':
    'Intel Support — Intel VMD platforms and Intel RST driver guide',
  'https://www.dell.com/support/kbdoc/en-us/000188116/intel-11th-generation-processors-no-drives-can-be-found-during-windows-10-installation':
    'Dell Support — Intel VMD and missing drives during Windows installation',
  'https://www.amd.com/en/resources/support-articles/faqs/DH3-012.html':
    'AMD Support — Customize graphics settings in Adrenalin Edition',
  'https://www.amd.com/en/products/software/adrenalin/radeon-image-sharpening.html':
    'AMD — Radeon Image Sharpening overview',
  'https://www.nvidia.com/en-us/geforce/news/nvidia-app-global-dlss-overrides-rtx-40-series-smooth-motion/':
    'NVIDIA — App graphics and legacy driver settings',
  'https://www.nvidia.com/en-us/geforce/news/nvidia-app-download-and-features/':
    'NVIDIA — App overview, graphics controls and overlay',
  'https://www.nvidia.com/en-us/software/nvidia-app/release-highlights/':
    'NVIDIA — App overlay and Game Filters release highlights',
  'https://docs.nvidia.com/nsight-systems/AnalysisGuide/':
    'NVIDIA Nsight Systems — CPU-bound and GPU-bound frame analysis',
};

const getTechnicalSourceLabel = (url: string) => TECHNICAL_SOURCE_LABELS[url] ?? 'External source';

const getInternalLinkPath = (url: string) => {
  if (!INTERNAL_LINK_LABELS[url]) return null;
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}${parsed.hash}` || '/';
  } catch {
    return null;
  }
};

const linkTechnicalSources = (text: string) => {
  const urlRegex = /(https:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, index) => {
    if (!part.startsWith('https://')) {
      return <React.Fragment key={index}>{part}</React.Fragment>;
    }

    // Sentence punctuation often follows a URL in article prose.
    // Keep that punctuation outside the link so exact source/internal mappings still resolve.
    const rawUrl = part.replace(/[.,!?;:)\]]+$/g, '');
    const trailingPunctuation = part.slice(rawUrl.length);
    // Historical article reference used the blog prefix; the guide is canonical.
    const cleanUrl = rawUrl === 'https://www.computerrepairkuwait.com/blog/bitlocker-recovery-key-after-bios-update'
      ? 'https://www.computerrepairkuwait.com/guides/bitlocker-recovery-key-after-bios-update'
      : rawUrl;

    const internalPath = getInternalLinkPath(cleanUrl);
    const link = internalPath ? (
      <Link
        key={`${cleanUrl}-${index}`}
        to={internalPath}
        className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2"
      >
        {INTERNAL_LINK_LABELS[cleanUrl]}
      </Link>
    ) : (
      <a
        key={`${cleanUrl}-${index}`}
        href={cleanUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2"
      >
        {getTechnicalSourceLabel(cleanUrl)}
      </a>
    );

    return trailingPunctuation
      ? <React.Fragment key={`${cleanUrl}-${index}-with-punctuation`}>{link}{trailingPunctuation}</React.Fragment>
      : link;
  });
};

/* ═══════════════════════════════════════════════════════════════════
   CALLOUT STYLING
═══════════════════════════════════════════════════════════════════ */

const CALLOUT_STYLES: Record<string, { icon: React.ElementType; border: string; bg: string; text: string; label: string }> = {
  info:           { icon: Info,          border: 'border-cyan-500/30',    bg: 'bg-cyan-500/5',    text: 'text-cyan-400',    label: 'Info' },
  tip:            { icon: Lightbulb,     border: 'border-emerald-500/30', bg: 'bg-emerald-500/5', text: 'text-emerald-400', label: 'Performance Tip' },
  expert:         { icon: Sparkles,      border: 'border-purple-500/30',  bg: 'bg-purple-500/5',  text: 'text-purple-400',  label: 'Expert Advice' },
  warning:        { icon: AlertTriangle, border: 'border-amber-500/30',   bg: 'bg-amber-500/5',   text: 'text-amber-400',   label: 'Warning' },
  recommendation: { icon: Check,         border: 'border-cyan-500/30',    bg: 'bg-cyan-500/5',    text: 'text-cyan-400',    label: 'Pro Recommendation' },
  didyouknow:     { icon: HelpCircle,    border: 'border-slate-600/50',   bg: 'bg-slate-800/40',  text: 'text-slate-300',   label: 'Did You Know?' },
};

/* ═══════════════════════════════════════════════════════════════════
   FAQ ITEM (accessible native <details>, no JS required to function)
═══════════════════════════════════════════════════════════════════ */

const FAQAccordionItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => (
  <details data-kcroc-faq-item="true" className="group border border-slate-800 rounded-2xl bg-slate-900/40 open:border-cyan-500/40 transition-colors">
    <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-bold text-white select-none">
      <span>{question}</span>
      <ChevronDown className="w-4 h-4 text-cyan-400 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
    </summary>
    <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">{answer}</div>
  </details>
);

const GlobalLaptopDiagnosticScorecard: React.FC = () => {
  const [symptom, setSymptom] = React.useState("memory");
  const [evidence, setEvidence] = React.useState("unknown");

  const symptomGuidance: Record<string, { title: string; summary: string; firstCheck: string }> = {
    memory: {
      title: "Memory pressure and paging",
      summary: "A memory bottleneck is more likely when several apps are open, Available memory is low, pagefile activity rises and responsiveness improves after closing a heavy workload.",
      firstCheck: "Task Manager → Performance → Memory: compare In use, Available and Committed. Then correlate with pagefile activity and hard faults."
    },
    storage: {
      title: "Storage queue or drive health",
      summary: "A full Active Time graph is only a starting clue. Separate high-throughput background work from long response times, queueing or storage-controller resets.",
      firstCheck: "Resource Monitor → Disk: identify the process and compare throughput with response time. Check Event Viewer and SMART/NVMe health before stressing a suspect drive."
    },
    thermal: {
      title: "Thermal or platform throttling",
      summary: "A warm chassis or high fan speed alone does not prove thermal throttling. Look for a repeatable relationship between temperature, effective clock and the active limit-reason flags.",
      firstCheck: "Log CPU package temperature, effective clocks, fan behaviour and thermal/power-limit flags during the same sustained workload."
    },
    power: {
      title: "Power delivery or firmware limit",
      summary: "A low CPU clock can be caused by a thermal limit, an external platform protection signal, firmware policy, battery condition or an unrecognised/undersized adapter.",
      firstCheck: "Compare the correct OEM adapter with battery operation. Check adapter recognition, battery status, BIOS/EC messages and BD PROCHOT or power-limit flags. Do not disable protection signals."
    },
    software: {
      title: "Application, driver or Windows workload",
      summary: "When the slowdown is isolated to one app, the app's own processes, GPU assignment, extensions, drivers or background workload may explain it better than a hardware upgrade.",
      firstCheck: "Reproduce the same task, inspect the application process and GPU engine, then compare with a clean boot or a new Windows user profile where appropriate."
    }
  };

  const evidenceGuidance: Record<string, { label: string; meaning: string }> = {
    unknown: {
      label: "I have not measured it yet",
      meaning: "Reproduce the slowdown first and record the measurements before changing settings or buying parts."
    },
    highCommit: {
      label: "Committed is high and Available memory is low",
      meaning: "This supports investigating memory pressure, but Committed is not the same as physical RAM in use. Check pagefile activity and hard faults before calling it paging."
    },
    diskLatency: {
      label: "Disk Active Time stays high with long response times",
      meaning: "Identify the process, transfer rate, queue and storage events. Repeated latency spikes at low throughput deserve more attention than a short update or scan."
    },
    fallingClock: {
      label: "Effective CPU clock falls during the slowdown",
      meaning: "Compare CPU temperature with thermal, electrical and platform limit flags. A low clock alone cannot identify which protection or power policy is active."
    },
    oneApp: {
      label: "Only one application or game is slow",
      meaning: "Inspect that app's CPU, RAM and GPU usage, graphics assignment, plug-ins and recent driver changes before treating the entire laptop as faulty."
    }
  };

  const selected = symptomGuidance[symptom];
  const selectedEvidence = evidenceGuidance[evidence];

  return (
    <section className="my-12 rounded-3xl border border-cyan-500/25 bg-slate-950/80 p-5 sm:p-7" aria-labelledby="global-diagnostic-scorecard" data-kcroc-surface="dark">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-cyan-300">Interactive diagnostic tool</p>
      <h2 id="global-diagnostic-scorecard" className="mt-2 text-2xl font-black text-white sm:text-3xl">
        Global Laptop Diagnostic Scorecard
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
        Choose the symptom and the strongest clue you have measured. The scorecard suggests the next measurement; it does not diagnose a failed component from a single number.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-200">What best describes the slowdown?</span>
          <select
            value={symptom}
            onChange={(event) => setSymptom(event.target.value)}
            className="min-h-12 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
          >
            <option value="memory">Freezes when switching between apps or tabs</option>
            <option value="storage">Disk Active Time stays near 100%</option>
            <option value="thermal">Fast when cold, slower after sustained work</option>
            <option value="power">CPU clock stays unusually low, even under light load</option>
            <option value="software">Only one app or game feels slow</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-200">What have you measured?</span>
          <select
            value={evidence}
            onChange={(event) => setEvidence(event.target.value)}
            className="min-h-12 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
          >
            <option value="unknown">I have not measured it yet</option>
            <option value="highCommit">High Committed value and low Available memory</option>
            <option value="diskLatency">High disk activity with long response times</option>
            <option value="fallingClock">Effective CPU clock falls during the slowdown</option>
            <option value="oneApp">One app or game is the only slow workload</option>
          </select>
        </label>
      </div>
      <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-5" role="status" aria-live="polite">
        <h3 className="text-lg font-black text-white">{selected.title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-300">{selected.summary}</p>
        <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-cyan-300">Recommended first check</p>
        <p className="mt-1 text-sm leading-7 text-slate-300">{selected.firstCheck}</p>
        <p className="mt-4 border-t border-slate-800 pt-4 text-sm leading-7 text-slate-400">
          <strong className="text-slate-200">{selectedEvidence.label}:</strong> {selectedEvidence.meaning}
        </p>
      </div>
      <nav className="mt-5 border-t border-slate-800 pt-5" aria-label="Related technical guides">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-slate-400">Continue the diagnostic trail</p>
        <ul className="grid gap-2 text-sm sm:grid-cols-3">
          <li><Link to="/blog/windows-11-100-disk-usage-causes-solutions" className="font-semibold text-cyan-300 hover:text-cyan-200">Windows 11 100% Disk Usage</Link></li>
          <li><Link to="/blog/why-8gb-ram-is-no-longer-enough-for-windows-11" className="font-semibold text-cyan-300 hover:text-cyan-200">Is 8GB RAM Enough for Windows 11?</Link></li>
          <li><Link to="/guides/windows-11-background-services-audit" className="font-semibold text-cyan-300 hover:text-cyan-200">Windows 11 Background Services Audit</Link></li>
        </ul>
      </nav>
      <p className="mt-4 text-xs leading-6 text-slate-500">
        Safety note: stop using the laptop and disconnect its charger if you notice a burning smell, smoke, sparking, a swollen battery or unusual connector heat. Back up important data before extended testing if storage may be failing.
      </p>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   RICH CONTENT BLOCK RENDERER
═══════════════════════════════════════════════════════════════════ */

const RichBlock: React.FC<{ block: ContentBlock; headingRef?: (el: HTMLElement | null) => void; currentEntityId?: string; excludeEntityIds?: string[]; plainText?: boolean; articleTitle?: string }> = ({ block, headingRef, currentEntityId, excludeEntityIds, plainText, articleTitle }) => {
  switch (block.type) {
    case 'h2':
      return (
        <h2 id={block.id} ref={headingRef as any} className="scroll-mt-28 text-2xl md:text-3xl font-black text-white mt-14 mb-5">
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 id={block.id} className="scroll-mt-28 text-xl md:text-2xl font-bold text-white mt-10 mb-4">
          {block.text}
        </h3>
      );
    case 'editorialReference':
      return <p className="mb-4"><a className="underline underline-offset-4" href={block.href}>{block.label}</a></p>;
    case 'paragraph':
      return (
        <p className="text-slate-300 leading-relaxed mb-6">
          {block.text.includes('https://') ? linkTechnicalSources(block.text) : plainText ? block.text : <AutoLink text={block.text} currentEntityId={currentEntityId} excludeEntityIds={excludeEntityIds} />}
        </p>
      );
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag className={`${block.ordered ? 'list-decimal' : 'list-disc'} pl-6 text-slate-300 leading-7 mb-7 space-y-2`}>
          {block.items.filter((item) => typeof item === 'string' && item.trim().length > 0).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ListTag>
      );
    }
    case 'callout': {
      const style = CALLOUT_STYLES[block.variant] ?? CALLOUT_STYLES.info;
      const Icon = style.icon;
      return (
        <div data-kcroc-callout-variant={block.variant} className={`flex gap-4 p-6 rounded-2xl border ${style.border} ${style.bg} my-8 shadow-sm`} role="note">
          <Icon className={`w-6 h-6 shrink-0 ${style.text}`} aria-hidden="true" />
          <div>
            <p className={`text-xs font-black uppercase tracking-wider mb-1.5 ${style.text}`}>{block.title || style.label}</p>
            <p className="text-slate-300 text-sm leading-relaxed">
              {block.text.includes('https://') ? linkTechnicalSources(block.text) : plainText ? block.text : <AutoLink text={block.text} currentEntityId={currentEntityId} excludeEntityIds={excludeEntityIds} />}
            </p>
          </div>
        </div>
      );
    }
    case 'quote':
      return (
        <blockquote className="my-10 border-l-4 border-cyan-500 pl-6 py-2">
          <QuoteIcon className="w-6 h-6 text-cyan-500/50 mb-2" aria-hidden="true" />
          {/* Added AutoLink for consistency within Quotes */}
          <p className="text-xl md:text-2xl text-white font-medium leading-relaxed italic">{plainText ? block.text : <AutoLink text={block.text} currentEntityId={currentEntityId} excludeEntityIds={excludeEntityIds} />}</p>
          {block.attribution && <cite className="block mt-3 text-sm text-slate-500 not-italic">— {block.attribution}</cite>}
        </blockquote>
      );
    case 'statCards':
      return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
          {block.items.map((s, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 text-center hover:border-cyan-500/40 transition-colors">
              <div className="text-3xl md:text-4xl font-black text-cyan-400 mb-1">{s.value}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide font-bold">{s.label}</div>
            </div>
          ))}
        </div>
      );
    case 'comparisonTable': {
      const mobileCards = block.mobileLayout === 'cards';
      return (
        <>
          {mobileCards && (
            <div
              data-kcroc-mobile-diagnostic-cards="true"
              role="list"
              aria-label={block.title ? `${block.title} diagnostic cards` : "Diagnostic comparison"}
              className="my-8 grid gap-3 lg:hidden"
            >
              {block.rows.map((row, ri) => (
                <article key={ri} role="listitem" className="min-w-0 rounded-xl border border-stone-200 bg-white p-4">
                  <h3 className="text-base font-black leading-snug text-slate-900">{row.feature}</h3>
                  <dl className="mt-3 grid gap-3">
                    {block.columns.map((column, ci) => (
                      <div key={ci} className="min-w-0 border-t border-stone-100 pt-2.5">
                        <dt className="text-[11px] font-extrabold uppercase tracking-wide text-stone-600">{column}</dt>
                        <dd className="mt-1 break-words text-sm leading-relaxed text-slate-800">{row.values[ci] ?? 'Not specified in this comparison.'}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          )}
          <div
            data-kcroc-editorial-table="true"
            role="region"
            aria-label={block.title ? `${block.title} table` : "Horizontally scrollable comparison table"}
            tabIndex={0}
            className={`my-10 overflow-x-auto rounded-2xl border border-slate-700 bg-slate-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${mobileCards ? 'hidden lg:block' : 'block'}`}
          >
            <table className="w-full min-w-[680px] text-sm border-collapse">
              <caption className="caption-top border-b border-slate-700 px-4 py-3 text-left text-sm font-bold text-white">
                {block.title || 'Comparison table'}
              </caption>
              <thead>
                <tr className="bg-slate-900/90">
                  {block.rows.length > 0 && block.rows.every((row) => row.values.length === block.columns.length) && (
                    <th scope="col" className="border-r border-slate-700 p-4 text-left align-top text-xs font-bold uppercase tracking-wide text-slate-300">
                      {block.featureLabel || 'Feature'}
                    </th>
                  )}
                  {block.columns.map((col, i) => (
                    <th key={i} scope="col" className={`border-r border-slate-700 p-4 text-left align-top text-xs font-black uppercase tracking-wide ${i === 1 ? 'bg-cyan-500/10 text-cyan-300' : 'text-slate-300'}`}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri} className="border-b border-slate-700/80 even:bg-slate-900/30">
                    <th scope="row" className="border-r border-slate-700 p-4 text-left align-top font-semibold leading-relaxed text-slate-200">
                      {row.feature}
                    </th>
                    {row.values.map((v, ci) => (
                      <td key={ci} className={`border-r border-slate-700 p-4 text-left align-top whitespace-normal leading-relaxed ${ci === 1 ? 'bg-cyan-500/5 text-cyan-200' : 'text-slate-300'}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );
    }
    case 'timeline':
      return (
        <div className="my-10">
          {block.title && <h3 className="text-lg font-bold text-white mb-6">{block.title}</h3>}
          <ol role="list" aria-label={block.title || 'Installation steps'} className="relative m-0 list-none border-l border-slate-800 pl-6 space-y-6">
            {block.steps.map((step, i) => (
              <li key={i} className="relative">
                {block.numbered ? (
              <span className="absolute -left-[36px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500 text-[11px] font-black text-slate-950 ring-4 ring-brand-dark" aria-hidden="true">{i + 1}</span>
            ) : (
              <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full bg-cyan-500 ring-4 ring-brand-dark" aria-hidden="true" />
            )}
                <p className="font-bold text-white">{step.label}</p>
                {step.note && <p className="text-sm text-slate-400 mt-0.5">{step.note}</p>}
              </li>
            ))}
          </ol>
        </div>
      );
    case 'debugLedSelector':
      return <GamingPcDebugLedSelector />;
    case 'benchmarkExplorer':
      return <DLSS5BenchmarkExplorer />;
    case 'code':
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
          {block.title && (
            <figcaption className="border-b border-slate-700 px-5 py-3 text-sm font-bold text-white">
              {block.title}
            </figcaption>
          )}
          <pre className="overflow-x-auto p-5 text-sm leading-6 text-slate-200">
            <code className={`language-${block.language || 'text'}`}>{block.code}</code>
          </pre>
        </figure>
      );
    case 'faq': {
      const faqItems = Array.isArray(block.items)
        ? block.items.filter((item) => Boolean(
            item &&
            typeof item.question === 'string' && item.question.trim() &&
            typeof item.answer === 'string' && item.answer.trim()
          ))
        : [];
      if (faqItems.length === 0) return null;
      return block.display === 'static' ? (
        <div className="my-10 space-y-5" aria-label="Frequently asked questions">
          {faqItems.map((item, i) => (
            <section key={i} data-kcroc-faq-item="true" className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <h3 className="text-base font-bold leading-snug text-white">{item.question}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.answer}</p>
            </section>
          ))}
        </div>
      ) : (
        <div className="my-10 space-y-3" aria-label="Frequently asked questions">
          {faqItems.map((item, i) => (
            <FAQAccordionItem key={i} question={item.question} answer={item.answer} />
          ))}
        </div>
      );
    }
    case 'image':
      return (
        <figure className="my-10">
          <img src={block.src} alt={block.alt} {...(block.width && block.height ? { width: block.width, height: block.height } : imageDimensions(block.src))} loading="lazy" decoding="async" className="w-full rounded-2xl border border-slate-800" />
          {block.caption && <figcaption className="text-xs text-slate-500 text-center mt-2">{block.caption}</figcaption>}
        </figure>
      );
    case 'ssdGuideVisual':
      return <SSDGuideVisuals variant={block.variant} />;
    case 'kuwaitLocalCTA':
      return <KuwaitLocalCTA topic={articleTitle || 'SSD Not Detected in Windows 11'} placement={block.placement} />;
    default: {
      // Type-safety exhaustiveness check — catches new block types at compile time
      const _exhaustiveCheck: never = block;
      console.warn(`Unhandled block type encountered: ${(_exhaustiveCheck as any)?.type}`);
      return null;
    }
  }
};

/* ═══════════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════════ */

export default function BlogPostTemplate() {
  const post = useLoaderData() as BlogPost | null;
  const location = useLocation();
  const isGuide = location.pathname.startsWith('/guides/');
  const isNews = location.pathname.startsWith('/news/');
  const contentRoute = (post: EditorialCard) =>
    getContentRoute(post.slug, post.contentType ?? 'blog');
  const currentGraphEntityId = useMemo(() => {
    if (!post) return undefined;
    const route = contentRoute(post);
    const matchingEntity = EDITORIAL_DIRECTORY.pages.find((page) => {
      const canonicalPath = page.seo.canonicalUrl.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '/';
      return canonicalPath === route;
    });
    return matchingEntity?.id;
  }, [post]);

  const currentGraphEntity = useMemo(
    () => currentGraphEntityId ? EDITORIAL_DIRECTORY.pages.find((page) => page.id === currentGraphEntityId) : undefined,
    [currentGraphEntityId]
  );

  const graphRelatedServices = useMemo(() => {
    return (currentGraphEntity?.relatedServiceIds ?? [])
      .map((id) => EDITORIAL_DIRECTORY.services.find((service) => service.id === id))
      .filter(Boolean)
      .slice(0, 6);
  }, [currentGraphEntity]);

  const graphArabicEquivalent = useMemo(() => {
    const englishCanonical = currentGraphEntity?.seo.canonicalUrl;
    if (!englishCanonical) return undefined;
    return EDITORIAL_DIRECTORY.pages.find((page) =>
      page.isActive &&
      page.seo.locale === 'ar_KW' &&
      page.seo.alternates?.['en-KW'] === englishCanonical
    );
  }, [currentGraphEntity]);

  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  
  const articleRef = useRef<HTMLElement>(null);
  const tocRef = useRef<HTMLDetailsElement>(null);
  const headingRefs = useRef<Record<string, HTMLElement | null>>({});

  // 🩹 FIX: all hooks in this component now run unconditionally on every
  // render. Previously `if (!post) return <Navigate .../>` sat in the middle
  // of the hook list (after `headings` but before five other useMemo calls),
  // a Rules-of-Hooks violation. Since every blog post routes through this
  // one shared template, navigating client-side from an invalid slug to a
  // valid one (or vice versa) — no full page remount — would make React
  // throw "rendered fewer/more hooks than expected" and crash the page.
  // Each memo below is now null-safe via `post?.` and the not-found bailout
  // happens after all hooks have run.
  const headings = useMemo(
    () => (post?.richContent
      ?.filter((b): b is HeadingBlock => b.type === 'h2')
      .map((heading) => ({
        ...heading,
        // The visual article heading retains its authored text. The ToC strips
        // a leading number before applying native ordered-list numbering.
        tocLabel: heading.text.replace(/^(?:First:\s*|\d+[.)]\s*)/i, ''),
      })) ?? []),
    [post]
  );

  // Reading progress bar + back-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(total > 0 ? Math.round((scrolled / total) * 100) : 0);
      setShowBackToTop(window.scrollY > 800);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [post]);

  // Keep the single native TOC sticky below the actual header height.
  // Resolve the most recent heading above the reading line, including when
  // scrolling upwards or jumping directly to an anchor in a long section.
  useEffect(() => {
    const article = articleRef.current;
    if (!article || !headings.length) return;
    const header = document.querySelector<HTMLElement>('header[data-premium-chrome="header"]');
    const toc = tocRef.current;
    const summary = toc?.querySelector('summary');
    let frame = 0;
    let readingLine = 140;
    const measure = () => {
      const headerHeight = Math.ceil(header?.getBoundingClientRect().height ?? 80);
      const summaryHeight = Math.ceil(summary?.getBoundingClientRect().height ?? 52);
      article.style.setProperty('--kcroc-editorial-sticky-top', `${headerHeight + 8}px`);
      readingLine = headerHeight + (window.matchMedia('(max-height: 420px)').matches ? 0 : summaryHeight) + 28;
      article.style.setProperty('--kcroc-editorial-reading-line', `${readingLine}px`);
    };
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const heading of headings) {
        const el = headingRefs.current[heading.id] ?? document.getElementById(heading.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= readingLine + 2) current = heading.id;
        else break;
      }
      setActiveHeadingId(current);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const resize = () => { measure(); schedule(); };
    if (toc) toc.open = false;
    measure();
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (header) observer?.observe(header);
    if (summary) observer?.observe(summary);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('hashchange', schedule);
    return () => {
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      window.removeEventListener('hashchange', schedule);
      article.style.removeProperty('--kcroc-editorial-sticky-top');
      article.style.removeProperty('--kcroc-editorial-reading-line');
    };
  }, [headings]);

  const setHeadingRef = useCallback((id: string) => (el: HTMLElement | null) => {
    headingRefs.current[id] = el;
  }, []);

  const pageUrl = post ? `${business.websiteUrl}${contentRoute(post)}` : '';
  const waLink = post ? getIntentWhatsAppLink("blog", post.title) : '';

  // Combine all FAQ blocks for unified Schema.org metadata
  const faqBlocks = useMemo(
    () => post?.richContent?.filter((b): b is Extract<ContentBlock, { type: 'faq' }> => b.type === 'faq') ?? [],
    [post]
  );
  
  const allFaqItems = useMemo(
    () => faqBlocks.flatMap(block => Array.isArray(block.items)
      ? block.items.filter((item) => Boolean(
          item &&
          typeof item.question === 'string' && item.question.trim() &&
          typeof item.answer === 'string' && item.answer.trim()
        ))
      : []),
    [faqBlocks]
  );

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    if (post.relatedPostSlugs?.length) {
      const postsBySlug = new Map(
        [...ALL_CARDS, GAMEBAR_PRESENCE_WRITER_GUIDE_CARD, BIOS_UEFI_RECOVERY_GUIDE_CARD, WINDOWS_GAMING_STUTTER_GUIDE_CARD].map((item) => [item.slug, item] as const)
      );
      return post.relatedPostSlugs
        .map((relatedSlug) => postsBySlug.get(relatedSlug))
        .filter((item): item is EditorialCard => Boolean(
          item && !item.redirectTo &&
          typeof item.slug === 'string' && item.slug.trim() &&
          typeof item.title === 'string' && item.title.trim()
        ));
    }
    if (post.isPillar) {
      return ALL_CARDS.filter(p => p.clusterParent === post.slug).slice(0, 5);
    } else if (post.clusterParent) {
      const parent = ALL_CARDS.find(p => p.slug === post.clusterParent);
      const siblings = ALL_CARDS.filter(p => p.clusterParent === post.clusterParent && p.slug !== post.slug);
      return [parent, ...siblings].filter(Boolean) as EditorialCard[];
    }
    return [];
  }, [post]);

  const relatedArticleCards = useMemo(() => {
    if (post?.slug !== 'windows-gaming-performance-stutter-fix') return relatedPosts;
    const gameBarCard = relatedPosts.find((item) => item.slug === 'gamebar-presence-writer-fix');
    if (!gameBarCard) return relatedPosts;
    return [...relatedPosts.filter((item) => item.slug !== 'gamebar-presence-writer-fix'), gameBarCard];
  }, [post, relatedPosts]);

  const recentPosts = useMemo(
    () => post ? ALL_CARDS
      .filter((item) => Boolean(
        item && !item.redirectTo &&
        typeof item.slug === 'string' && item.slug.trim() && item.slug !== post.slug &&
        typeof item.title === 'string' && item.title.trim()
      ))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
      .slice(0, 4) : [],
    [post]
  );

  const categories = useMemo(() => {
    const categoryGroups: Record<string, string> = {
      'Windows & Microsoft': 'Windows & OS',
      'Windows & Performance': 'Windows & OS',
      'Windows & Software': 'Windows & OS',
      'Windows & Drivers': 'Windows & OS',
      'Windows Troubleshooting': 'Windows & OS',
      'Gaming': 'Gaming & GPU Performance',
      'Gaming & Windows': 'Gaming & GPU Performance',
      'Gaming Performance': 'Gaming & GPU Performance',
      'Gaming Graphics': 'Gaming & GPU Performance',
      'Gaming PC Repair': 'Gaming & GPU Performance',
      'GPU Repair': 'Gaming & GPU Performance',
      'Gaming Laptop Maintenance': 'Laptop & Hardware Maintenance',
      'Laptop Troubleshooting': 'Laptop & Hardware Maintenance',
      'Hardware': 'Laptop & Hardware Maintenance',
      'Maintenance': 'Laptop & Hardware Maintenance',
      'Laptop Performance': 'Laptop & Hardware Maintenance',
      'Storage & Upgrades': 'Storage & Upgrades',
      'BIOS & Firmware': 'Motherboard & BIOS',
    };
    const map = new Map<string, number>();
    ALL_CARDS.forEach((p) => {
      const group = categoryGroups[p.category] || 'Other';
      map.set(group, (map.get(group) || 0) + 1);
    });
    return Array.from(map.entries());
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setLinkCopied(true);
      trackLead('Blog_CopyLink_Click');
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      /* clipboard API unavailable — fail silently, non-critical */
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, url: pageUrl });
        trackLead('Blog_Share_Click');
      } catch {
        /* user cancelled share sheet — no action needed */
      }
    } else {
      handleCopyLink();
    }
  };

  const KUWAIT_EDITORIAL_EXCEPTION_SLUGS = new Set([
    'laptop-buying-guide-kuwait-2026',
    'laptop-temperatures-kuwait-safe-cpu-gpu-temperatures',
    'ar/laptop-buying-guide-kuwait-2026',
    'ar/how-often-clean-laptop-replace-thermal-paste-kuwait',
    'how-often-clean-laptop-replace-thermal-paste-kuwait',
    'laptop-repair-kuwait-2026',
  ]);
  const isNoPowerGuide = post?.slug === 'laptop-wont-turn-on';
  const isGlobalEditorialArticle = Boolean(
    post &&
    !KUWAIT_EDITORIAL_EXCEPTION_SLUGS.has(post.slug) &&
    (isNews || isGuide || post.isGlobalGuide === true || post.contentType !== 'news')
  );
  const isGlobalNewsArticle = isNews;

  // ─── SEO SCHEMA: WebPage + Article/TechArticle + optional FAQPage + Breadcrumb ───
  const SCHEMA_DATA = useMemo(() => {
    if (!post) return null;
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          "url": pageUrl,
          "name": post.title,
          "description": post.description || post.excerpt,
          ...(isGlobalEditorialArticle ? { "inLanguage": "en" } : (["why-8gb-ram-is-no-longer-enough-for-windows-11", "why-is-my-laptop-so-slow"].includes(post.slug) || isNoPowerGuide ? { "inLanguage": "en-KW" } : {})),
          ...(isGlobalEditorialArticle ? {} : { "isPartOf": { "@id": `${business.websiteUrl}/#website` } })
        },
        {
          "@type": ["windows-11-26h2-iso-released", "nvidia-dlss-5-neural-rendering-explained"].includes(post.slug)
            ? ["NewsArticle", "TechArticle"]
            : isNews ? "NewsArticle" : (isNoPowerGuide || post.slug === "gaming-pc-black-screen-no-display-kuwait" || post.slug === "why-8gb-ram-is-no-longer-enough-for-windows-11" || post.slug === "why-is-my-laptop-so-slow") ? "TechArticle" : isGuide ? "TechArticle" : ["BlogPosting", "Article"],
          "@id": `${pageUrl}#article`,
          "headline": post.title,
          "description": post.excerpt,
          ...(isGlobalEditorialArticle ? { "inLanguage": "en" } : {}),
          ...(isNews ? {
            "inLanguage": isGlobalEditorialArticle ? "en" : "en-KW",
            "articleSection": post.category,
            "keywords": post.tags ?? [],
            "isAccessibleForFree": true
          } : {}),
          ...(post.slug === "ssd-not-detected-windows-11" ? {
            "articleSection": post.category,
            "keywords": post.tags ?? [],
            "isAccessibleForFree": true,
            "proficiencyLevel": "Beginner to Advanced",
            "reviewedBy": { "@id": `${AUTHOR_URL}#person` },
            "about": [
              { "@type": "Thing", "name": "Solid-state drive" },
              { "@type": "Thing", "name": "Windows 11 storage troubleshooting" },
              { "@type": "Thing", "name": "NVM Express (NVMe)" },
              { "@type": "Thing", "name": "M.2 SATA storage" },
              { "@type": "Thing", "name": "Intel Volume Management Device (VMD)" },
              { "@type": "Thing", "name": "Windows Disk Management" }
            ]
          } : {}),
          ...(post.slug === "windows-11-26h2-iso-released" ? {
            "proficiencyLevel": "Beginner to Advanced",
            "reviewedBy": { "@id": `${AUTHOR_URL}#person` },
            "about": [
              { "@type": "Thing", "name": "Windows 11 version 26H2" },
              { "@type": "Thing", "name": "Windows operating-system installation" },
              { "@type": "Thing", "name": "UEFI and Intel VMD storage configuration" },
              { "@type": "Thing", "name": "Computer hardware diagnostics" }
            ]
          } : {}),
          ...(post.slug === "gaming-pc-not-turning-on-kuwait" ? {
            "inLanguage": "en-KW",
            "articleSection": "Gaming Hardware Troubleshooting",
            "keywords": post.tags ?? [],
            "isAccessibleForFree": true,
            "proficiencyLevel": "Beginner to Advanced",
            "reviewedBy": {
              "@type": "Person",
              "@id": `${AUTHOR_URL}#person`,
              "name": "Imran Natiq",
              "jobTitle": "Lead Hardware Repair Engineer"
            },
            "about": [
              { "@type": "Thing", "name": "Gaming PC power supply troubleshooting" },
              { "@type": "Thing", "name": "ATX motherboard power sequencing and PWR_OK" },
              { "@type": "Thing", "name": "Motherboard VRM, DrMOS and SPS diagnostics" },
              { "@type": "Thing", "name": "Gaming PC repair in Kuwait" }
            ]
          } : {}),
          ...(isNoPowerGuide ? {
            "inLanguage": "en",
            "articleSection": "Laptop Troubleshooting",
            "keywords": post.tags ?? [],
            "isAccessibleForFree": true,
            "proficiencyLevel": "Beginner to Advanced",
            "reviewedBy": { "@type": "Person", "@id": `${AUTHOR_URL}#person` },
            "about": [
              { "@type": "Thing", "name": "Laptop power troubleshooting" },
              { "@type": "Thing", "name": "USB-C Power Delivery" },
              { "@type": "Thing", "name": "OEM laptop reset and diagnostic codes" },
              { "@type": "Thing", "name": "Motherboard power sequencing" },
              { "@type": "Thing", "name": "Component-level laptop repair" }
            ]
          } : {}),
          ...(post.slug === "pc-gaming-graphics-settings-better-visuals-fps" ? {
            "articleSection": post.category,
            "keywords": post.tags ?? [],
            "isAccessibleForFree": true,
            "proficiencyLevel": "Beginner to Advanced",
            "reviewedBy": { "@id": `${AUTHOR_URL}#person` },
            "about": [
              { "@type": "Thing", "name": "PC graphics settings optimization" },
              { "@type": "Thing", "name": "GPU rendering pipeline and frame time" },
              { "@type": "Thing", "name": "Anisotropic filtering and texture sampling" },
              { "@type": "Thing", "name": "Video memory budgets and texture residency" },
              { "@type": "Thing", "name": "Screen-space ambient occlusion and reflections" },
              { "@type": "Thing", "name": "Ray tracing and path tracing" },
              { "@type": "Thing", "name": "DLSS, FSR and XeSS upscaling" },
              { "@type": "Thing", "name": "Gaming frame-time and 1% low analysis" }
            ]
          } : {}),
          ...(post.slug === "nvidia-dlss-5-neural-rendering-explained" ? {
            "reviewedBy": {
              "@type": "Person",
              "@id": `${AUTHOR_URL}#person`,
              "name": "Imran Natiq",
              "jobTitle": "Hardware Repair Engineer"
            },
            "about": [
              { "@type": "Thing", "name": "NVIDIA DLSS 5" },
              { "@type": "Thing", "name": "3D-Guided Neural Rendering" },
              { "@type": "Thing", "name": "GeForce RTX 50 Series" },
              { "@type": "Thing", "name": "Hogwarts Legacy" },
              { "@type": "Thing", "name": "GeForce Game Ready Driver 621.14" }
            ]
          } : {}),
          ...(post.slug === "ibm-quantum-system-two-nighthawk-r2-chicago" ? {
            "about": [
              { "@type": "Thing", "name": "IBM Quantum System Two" },
              { "@type": "Thing", "name": "IBM Quantum Nighthawk r2" },
              { "@type": "Thing", "name": "ibm_phoenix QPU backend" },
              { "@type": "Organization", "name": "University of Chicago" },
              { "@type": "Organization", "name": "Illinois Quantum and Microelectronics Park" }
            ],
            "reviewedBy": {
              "@type": "Person",
              "@id": `${AUTHOR_URL}#person`,
              "name": "Imran Natiq",
              "jobTitle": "Hardware Repair Engineer"
            }
          } : {}),
          ...(["why-8gb-ram-is-no-longer-enough-for-windows-11", "why-is-my-laptop-so-slow"].includes(post.slug) ? {
            "inLanguage": "en",
            "articleSection": post.category,
            "keywords": post.tags ?? [],
            "isAccessibleForFree": true,
            ...(post.slug === "why-is-my-laptop-so-slow" ? {
              "proficiencyLevel": "Beginner to Advanced",
              "reviewedBy": { "@type": "Person", "@id": `${AUTHOR_URL}#person` },
              "about": [
                { "@type": "Thing", "name": "Laptop performance diagnostics" },
                { "@type": "Thing", "name": "Random-access memory and virtual memory" },
                { "@type": "Thing", "name": "NVMe solid-state drive" },
                { "@type": "Thing", "name": "CPU thermal throttling and PROCHOT" },
                { "@type": "Thing", "name": "Windows 11 troubleshooting" }
              ]
            } : {})
          } : {}),
          "image": toAbsoluteAssetUrl(post.discoverImage || post.image),
          "datePublished": post.date,
          "dateModified": getModifiedDate(post),
          "author": post.author === "KCROC Editorial Desk"
            ? { "@type": "Organization", "name": post.author }
            : post.slug === "pc-gaming-graphics-settings-better-visuals-fps"
            ? {
                "@type": "Person",
                "@id": `${AUTHOR_URL}#person`,
                "name": "Imran Natiq",
                "jobTitle": "Hardware Repair Engineer and Technical Reviewer",
                "url": AUTHOR_URL,
                "worksFor": { "@id": `${business.websiteUrl}/#business` }
              }
            : isGlobalEditorialArticle
              ? { "@type": "Person", "name": post.author, "jobTitle": "Hardware Engineer and Technical Reviewer" }
              : post.slug === "windows-11-26h2-iso-released"
              ? { "@id": `${AUTHOR_URL}#person` }
              : post.author === "Imran Natiq" ? {
                "@type": "Person",
                "@id": `${AUTHOR_URL}#person`,
                "name": "Imran Natiq",
                "url": AUTHOR_URL,
                "jobTitle": post.slug === "gaming-pc-not-turning-on-kuwait" ? "Lead Hardware Repair Engineer" : "Hardware Repair Engineer",
                "worksFor": post.slug === "gaming-pc-not-turning-on-kuwait"
                  ? { "@id": `${business.websiteUrl}/#business` }
                  : {
                      "@type": "Organization",
                      "name": post.slug === "why-is-my-laptop-so-slow" ? "KCROC Hardware Engineering Lab" : business.legalName,
                      "url": business.websiteUrl
                    }
              } : { "@type": "Organization", "name": post.author },
          ...(isGlobalEditorialArticle && post.slug !== "pc-gaming-graphics-settings-better-visuals-fps" ? {} : {
            "publisher": post.slug === "pc-gaming-graphics-settings-better-visuals-fps"
              ? { "@id": `${business.websiteUrl}/#business` }
              : ["windows-11-26h2-iso-released", "nvidia-dlss-5-neural-rendering-explained", "gaming-pc-not-turning-on-kuwait"].includes(post.slug)
                ? { "@id": `${business.websiteUrl}/#business` }
              : {
                "@type": "Organization",
                "name": post.slug === "why-is-my-laptop-so-slow" ? "KCROC Hardware Engineering Lab" : business.legalName,
                "url": business.websiteUrl,
                "logo": { "@type": "ImageObject", "url": `${business.websiteUrl}/logo.webp`, "width": 1024, "height": 1024 }
              }
          }),
          "mainEntityOfPage": { "@id": `${pageUrl}#webpage` }
        },
        ...(post.slug === "gaming-pc-black-screen-no-display-kuwait" ? [{
          "@type": "HowTo",
          "@id": `${pageUrl}#howto`,
          "name": "Troubleshoot a gaming PC that powers on but shows no display",
          "description": "A safe sequence for checking the monitor path, motherboard POST indicators, memory training, GPU power and firmware before replacing components.",
          "step": [
            { "@type": "HowToStep", "position": 1, "name": "Confirm the display path", "text": "Check monitor power and input, use one known-good cable and connect directly to the intended graphics-card output." },
            { "@type": "HowToStep", "position": 2, "name": "Read the motherboard status indicator", "text": "Record the CPU, DRAM, VGA or BOOT indicator that remains lit and interpret it using the manual for the exact motherboard model and revision." },
            { "@type": "HowToStep", "position": 3, "name": "Allow memory training to complete", "text": "After a BIOS update, CMOS reset or memory-profile change, allow the manufacturer's documented memory-training process to finish before interrupting startup." },
            { "@type": "HowToStep", "position": 4, "name": "Inspect GPU seating and power safely", "text": "Shut down and disconnect AC power before checking GPU seating and power connectors. Stop using any visibly melted or heat-damaged connector." },
            { "@type": "HowToStep", "position": 5, "name": "Check firmware and boot-device status", "text": "Use only model-specific BIOS recovery instructions and check SSD detection and boot entries without formatting or reinstalling before considering data needs." }
          ]
        }] : []),
        ...(post.slug === "nvidia-dlss-5-neural-rendering-explained" ? [{
          "@type": "HowTo",
          "@id": `${pageUrl}#howto`,
          "name": "Enable DLSS 5 in Hogwarts Legacy on a supported PC",
          "description": "Seven documented setup checks for enabling Neural Rendering on a supported RTX 50 Series PC in the patched Windows version of Hogwarts Legacy.",
          "step": [
            { "@type": "HowToStep", "position": 1, "name": "Confirm the GPU", "text": "Check Task Manager or NVIDIA System Information. Local DLSS 5 Neural Rendering requires a GeForce RTX 50 Series GPU." },
            { "@type": "HowToStep", "position": 2, "name": "Install the November 5 game patch", "text": "Update Hogwarts Legacy through the PC launcher. The official patch notes state Neural Rendering is off by default." },
            { "@type": "HowToStep", "position": 3, "name": "Update the graphics driver", "text": "Use a compatible GeForce Game Ready driver. Portkey Games lists version 616.64 or newer; 621.14 WHQL is the November 4, 2026 release." },
            { "@type": "HowToStep", "position": 4, "name": "Open Display Settings", "text": "Open Game Settings, then Display Settings, and set Upscale Type to NVIDIA DLSS." },
            { "@type": "HowToStep", "position": 5, "name": "Enable Neural Rendering", "text": "Turn Neural Rendering on. Portkey Games also documents Shift + Alt + B as a toggle when NVIDIA DLSS is selected." },
            { "@type": "HowToStep", "position": 6, "name": "Configure the other DLSS features separately", "text": "Choose Super Resolution, Frame Generation or Multi Frame Generation, Reflex and Ray Reconstruction separately according to supported hardware and preference." },
            { "@type": "HowToStep", "position": 7, "name": "Compare the same scene", "text": "Compare image quality and base FPS with Neural Rendering off and on. Turn it off again if its image-quality benefit does not justify the frame-time cost." }
          ]
        }] : []),
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": business.websiteUrl },
            { "@type": "ListItem", "position": 2, "name": isNews ? "News" : isGuide ? "Guides" : "Blog", "item": `${business.websiteUrl}${isNews ? ROUTES.NEWS : isGuide ? ROUTES.GUIDES : ROUTES.BLOG}` },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": pageUrl }
          ]
        },
        ...(post.slug === "windows-11-boot-loop-after-update-pxhlpa64" ? [{
          "@type": "HowTo",
          "@id": `${pageUrl}#howto-winre`,
          "name": "How to find and rename the driver in Windows Recovery",
          "url": `${pageUrl}#winre-command`,
          "step": [
            ["Open Command Prompt", "Open Advanced options, then Troubleshoot, Advanced options and Command Prompt. Identify and unlock the affected Windows volume before continuing."],
            ["Locate the driver", "Run the read-only drive search shown in Step 1. Stop if it finds no file on the accessible installation. Identify the correct installation if it finds more than one."],
            ["Rename the affected file", "Run the rename line printed for the affected Windows installation. Skip this step for a driver known to be version 3.1.17 or newer."],
            ["Restart and verify the version", "Exit recovery and choose Continue. Inspect the renamed file and update or remove the application that supplied the affected version."]
          ].map(([name, text], index) => ({ "@type": "HowToStep", position: index + 1, name, text }))
        }] : []),
        ...(allFaqItems.length > 0 ? [{
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          "mainEntity": allFaqItems.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": { "@type": "Answer", "text": item.answer }
          }))
        }] : [])
      ]
    };
  }, [post, pageUrl, allFaqItems, isGuide, isNews, isNoPowerGuide, isGlobalEditorialArticle]);

  // All hooks have now run unconditionally on every render — safe to bail out.
  if (!post) return <Navigate to={isNews ? ROUTES.NEWS : isGuide ? ROUTES.GUIDES : ROUTES.BLOG} replace />;

  const isGamingPerformanceGuide = [
    'gaming-pc-optimization-2026',
    'windows-gaming-performance-stutter-fix',
  ].includes(post.slug);
  const isWindowsTroubleshootingGuide = [
    'windows-11-wifi-keeps-disconnecting',
    'windows-11-connected-to-wifi-but-no-internet',
    'windows-11-100-cpu-usage',
    'ssd-not-detected-windows-11',
    'windows-11-update-problems',
    'windows-troubleshooting-complete-guide',
  ].includes(post.slug);
  const isGamingNoDisplayGuide = post.slug === 'gaming-pc-black-screen-no-display-kuwait';
  const isWindows26H2Guide = post.slug === 'windows-11-26h2-iso-released';
  const isMicrosoftSurfaceEventNews = post.slug === 'microsoft-windows-surface-event-october-7-2026';
  const format = editorialFormat(post, isGuide);
  const socialImage = toAbsoluteAssetUrl(post.discoverImage || post.image);
  const socialImageDimensions = post.discoverImage ? { width: 1200, height: 675 } : post.imageDimensions;

  return (
    <div className="w-full min-h-screen bg-transparent text-slate-200 pt-8 sm:pt-16 lg:pt-32 pb-8 sm:pb-16 lg:pb-24" data-kcroc-rollout="article" data-kcroc-article-slug={post.slug} data-kcroc-editorial-format={format} data-kcroc-editorial-audience={isGlobalEditorialArticle ? "international" : "local"}>

      <Head htmlAttributes={isGuide || isGlobalEditorialArticle ? { lang: 'en' } : undefined}>
        <title>{post.seoTitle || `${post.title.length > 57 ? `${post.title.slice(0, 57)}…` : post.title}${isGlobalNewsArticle ? "" : " | KCROC"}`}</title>
        <meta name="description" content={post.seoDescription || (post.description || post.excerpt).slice(0, 155)} />
        <link rel="canonical" href={pageUrl} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        {post.arabicSlug && <link rel="alternate" hrefLang={isGlobalEditorialArticle ? "en" : "en-KW"} href={pageUrl} />}
        {post.arabicSlug && <link rel="alternate" hrefLang={isGlobalEditorialArticle ? "ar" : "ar-KW"} href={`${business.websiteUrl}${isNews ? '/news/' : '/blog/'}${post.arabicSlug}`} />}
        {post.arabicSlug && <link rel="alternate" hrefLang="x-default" href={pageUrl} />}
        {post.slug === 'why-is-my-laptop-so-slow' && <link rel="alternate" hrefLang="en" href={pageUrl} />}
        {post.slug === 'why-is-my-laptop-so-slow' && <link rel="alternate" hrefLang="x-default" href={pageUrl} />}
      <meta property="og:type" content="article" />
      <meta property="og:title" content={post.seoTitle || post.title} />
      <meta property="og:description" content={post.slug === 'why-is-my-laptop-so-slow' ? post.seoDescription || post.description || post.excerpt : post.description || post.excerpt} />
      <meta property="og:url" content={pageUrl} />
      {!isGlobalNewsArticle && <meta property="og:site_name" content={isGlobalEditorialArticle ? "KCROC Hardware Engineering Lab" : business.legalName} />}
      {!isGlobalEditorialArticle && <meta property="og:locale" content="en_KW" />}
      <meta property="og:image" content={socialImage} />
      {socialImageDimensions && <meta property="og:image:width" content={String(socialImageDimensions.width)} />}
      {socialImageDimensions && <meta property="og:image:height" content={String(socialImageDimensions.height)} />}
      <meta property="og:image:alt" content={post.title} />
      <meta property="og:image:type" content="image/webp" />
      <meta property="article:published_time" content={post.date} />
      <meta property="article:modified_time" content={getModifiedDate(post)} />
      <meta property="article:section" content={isNews ? `News — ${post.category}` : isGuide ? "Guides" : post.category} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={post.seoTitle || post.title} />
      <meta name="twitter:description" content={post.slug === 'why-is-my-laptop-so-slow' ? post.seoDescription || post.description || post.excerpt : post.description || post.excerpt} />
      <meta name="twitter:image" content={socialImage} />
      <meta name="twitter:image:alt" content={post.title} />
      </Head>

      <SchemaMarkup schema={SCHEMA_DATA} />

      {/* Sticky reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-900 z-50" aria-hidden="true">
        <div
          className="h-full bg-cyan-400 transition-[width] duration-150 motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <ol className="m-0 flex list-none items-center gap-2 p-0 text-sm text-slate-400 overflow-x-auto pb-2 scrollbar-hide">
          <li className="inline-flex shrink-0 items-center whitespace-nowrap after:ml-2 after:text-slate-600 after:content-['/']"><Link to={ROUTES.HOME} className="hover:text-cyan-400">Home</Link></li>
          <li className="inline-flex shrink-0 items-center whitespace-nowrap after:ml-2 after:text-slate-600 after:content-['/']"><Link to={isNews ? ROUTES.NEWS : isGuide ? ROUTES.GUIDES : ROUTES.BLOG} className="hover:text-cyan-400">{isNews ? "News" : isGuide ? "Guides" : "Blog"}</Link></li>
          <li className="min-w-0 truncate text-cyan-400" aria-current="page">{post.title}</li>
        </ol>
      </nav>

      <div data-kcroc-contextual-editorial="true" data-kcroc-signature-version="4" className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
        {/* ═══ MAIN COLUMN ═══ */}
        <div className="min-w-0">
          <article className="min-w-0" ref={articleRef}>
            <header data-kcroc-editorial-hero="true" className="mb-10 w-full">
              <Link to={isNews ? ROUTES.NEWS : isGuide ? ROUTES.GUIDES : ROUTES.BLOG} className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-8 font-medium">
                <ArrowLeft size={16} aria-hidden="true" /> Back to {isNews ? "News" : isGuide ? "Guides" : "Blog"}
              </Link>

              <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-400 mb-6 uppercase tracking-wider">
                <span className="text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">{post.category}</span>
                {isGlobalEditorialArticle && <span data-kcroc-format-label="true" className="rounded-full border border-slate-600 px-3 py-1 text-slate-200">{EDITORIAL_FORMAT_LABEL[format]}</span>}
                {post.isPillar && (
                  <span className="text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full flex items-center gap-1">
                    <Network size={12} aria-hidden="true" /> Pillar Guide
                  </span>
                )}
                <span className="flex items-center gap-1.5 mt-1"><Calendar size={14} aria-hidden="true" /> {isWindows26H2Guide ? 'Published: ' : ''}{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
                {(isGlobalEditorialArticle || isWindows26H2Guide || isMicrosoftSurfaceEventNews) && post.technicalReviewDate && (
                  <span className="flex items-center gap-1.5 mt-1"><Calendar size={14} aria-hidden="true" /> Updated: {getTechnicalReviewDateLabel(post, 'November 14, 2026')}</span>
                )}
                <span className="flex items-center gap-1.5 mt-1"><Clock size={14} aria-hidden="true" /> {post.readTime}</span>
                <span className="flex items-center gap-1.5 mt-1">
                  <User size={14} aria-hidden="true" />
                  {post.author === 'Imran Natiq' && !isGlobalEditorialArticle ? (
                    <Link to="/author/imran" className="hover:text-cyan-400 transition-colors">
                      {post.author}
                    </Link>
                  ) : (
                    (isNews && post.author === "KCROC Editorial Desk" ? "Editorial Desk" : post.author)
                  )}
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-8">{post.title}</h1>

              {isWindows26H2Guide && (
                <div data-kcroc-news-brief="true" className="mb-8 max-w-4xl space-y-4">
                  <p className="text-lg md:text-xl leading-relaxed text-slate-300">{post.excerpt}</p>
                  <nav aria-label="Windows 11 26H2 official download and release information" className="flex flex-wrap gap-3">
                    <a href="https://www.microsoft.com/en-us/software-download/windows11" className="inline-flex min-h-11 items-center rounded-xl border border-cyan-500/50 bg-cyan-500/10 px-4 py-2 font-bold text-cyan-300 hover:bg-cyan-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400">Official x64 ISO &amp; media tools</a>
                    <a href="https://www.microsoft.com/en-us/software-download/windows11arm64" className="inline-flex min-h-11 items-center rounded-xl border border-slate-600 px-4 py-2 font-semibold text-slate-200 hover:border-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400">Official Arm64 ISO</a>
                    <a href="#november-known-issues" className="inline-flex min-h-11 items-center rounded-xl border border-slate-600 px-4 py-2 font-semibold text-slate-200 hover:border-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400">Known issues</a>
                  </nav>
                  <p className="text-sm text-slate-400">Microsoft download pages, not third-party mirrors. Confirm your architecture and back up files before installation.</p>
                </div>
              )}

              {post.image && (
                <figure className="mb-6">
                  <div data-kcroc-editorial-hero-image="true" className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
                    <img src={post.image} alt={post.imageAlt || post.title} {...(post.imageDimensions ?? imageDimensions(post.image))} style={!post.imageDimensions && post.image.startsWith('https://') ? { aspectRatio: 'auto 16 / 9' } : undefined} className="block w-full h-auto object-cover" loading="eager" decoding="async" fetchPriority="high" />
                  </div>
                  {post.imageCaption && (
                    <figcaption className="mt-2 text-center text-xs leading-5 text-slate-500">
                      {post.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Share / copy link row */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 border border-slate-800 hover:border-cyan-500/40 rounded-full px-4 py-2 transition-colors"
                  aria-label="Share this article"
                >
                  <Share2 size={14} aria-hidden="true" /> Share
                </button>
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 border border-slate-800 hover:border-cyan-500/40 rounded-full px-4 py-2 transition-colors"
                  aria-label="Copy link to this article"
                >
                  {linkCopied ? <Check size={14} className="text-emerald-400" aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
                  {linkCopied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>
            </header>

            {/* Shown only to visitors browsing from Kuwait; see KuwaitLocalCTA. */}
            {!isGlobalEditorialArticle && <KuwaitLocalCTA topic={post.title} placement={isNews ? 'news_post' : isGuide ? 'guide_post' : 'blog_post'} />}

            <section className="prose prose-invert prose-lg max-w-none prose-p:text-slate-300 prose-headings:text-white prose-a:text-cyan-400 mb-16" data-kcroc-editorial-panel="article-body">
              {!isWindows26H2Guide && (
              <p className="text-xl md:text-2xl text-slate-300 font-medium leading-relaxed border-l-4 border-cyan-500 pl-6 mb-10">
                {post.excerpt}
              </p>
              )}

              {post.author === 'Imran Natiq' && (
                <aside data-kcroc-editorial-author="true" className="mb-10 rounded-2xl border p-5 sm:p-6" aria-label="Author and technical review">
                  <div className="flex items-start gap-4">
                    {!isGlobalNewsArticle && (
                      <img width={144} height={144}
                        src={AUTHOR_IMAGE_URL}
                        alt={isGlobalEditorialArticle ? 'Imran Natiq — Hardware Repair Engineer' : 'Imran Natiq — Hardware Repair Engineer at KCROC'}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-stone-300 shrink-0"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-black uppercase tracking-wider text-cyan-400 mb-1">
                        {isWindows26H2Guide || (isGlobalEditorialArticle && !post.technicalReviewDate) ? 'Article author' : 'Written & technically reviewed by'}
                      </p>
                      {isGlobalEditorialArticle ? (
                        <p className="text-lg font-bold text-white">Imran Natiq</p>
                      ) : (
                        <Link to="/author/imran" className="text-lg font-bold text-white hover:text-cyan-400 transition-colors">
                          Imran Natiq
                        </Link>
                      )}
                      <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                        {isGlobalNewsArticle
                          ? 'Technology writer and technical reviewer covering computer architecture, processors, computing platforms and consumer hardware.'
                          : post.slug === 'nvidia-dlss-5-neural-rendering-explained'
                              ? 'Hardware Repair Engineer at KCROC — focused on laptop thermal diagnostics, GPU load testing, and component-level motherboard repair at our ESD-safe laboratory in Hawalli, Kuwait.'
                              : isGlobalEditorialArticle
                                ? 'Hardware Repair Engineer and technical reviewer focused on computer hardware, software troubleshooting, performance, firmware and diagnostics.'
                                : 'Hardware Repair Engineer at KCROC, focused on laptop thermal troubleshooting, hardware testing and component-level repair in Kuwait.'}
                      </p>
                      {(!isGlobalEditorialArticle || post.technicalReviewDate) && <p className="text-xs text-slate-400 mt-2">
                        {isWindows26H2Guide ? 'Editorial update: ' : 'Technical review: '}{isGlobalEditorialArticle
                          ? getTechnicalReviewDateLabel(post, isGlobalNewsArticle ? 'November 14, 2026' : 'November 7, 2026')
                          : `${getTechnicalReviewDateLabel(post, 'September 1, 2026')} · Hawalli, Kuwait`}
                      </p>}
                    </div>
                  </div>
                </aside>
              )}

              {isGlobalEditorialArticle && !isNews && (
                <p data-kcroc-editorial-disclosure="true" className="mb-6 text-sm leading-relaxed text-slate-400">Published by KCROC, a computer repair business. This article is intended as informational technology coverage, not a repair-service offer. Source-based analysis and practical advice are distinguished from original testing where applicable.</p>
              )}

              {isMicrosoftSurfaceEventNews && (
                <div className="grid gap-5 md:grid-cols-2 mb-10" aria-label="October 7 event outcome and buying limitations">
                  <aside className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-6" role="note">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-cyan-400 mb-2">Confirmed · Updated November 24, 2026</p>
                    <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
                      <li>Surface Laptop Ultra became available starting October 16, with a US$2,599 launch MSRP.</li>
                      <li>Microsoft lists November 24 as the Surface RTX Spark Dev Box release date; regional stock and fulfillment still require verification.</li>
                      <li>NVIDIA announced RTX Spark laptops on October 16 and partner compact desktops on November 18.</li>
                      <li>Microsoft announced hybrid intelligence and general availability of Execution Containers for Windows 11.</li>
                      <li>Windows 12 was not announced at the event.</li>
                    </ul>
                  </aside>
                  <aside className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6" role="note">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-amber-400 mb-2">Verify before purchase</p>
                    <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
                      <li>Country-specific stock, prices, warranty and after-sales service</li>
                      <li>The exact RAM, storage, software and power configuration</li>
                      <li>Independent battery, fan-noise and application benchmarks</li>
                      <li>Staged Windows AI feature rollout and agent permissions</li>
                      <li>Whether US direct-order products are sold in your market</li>
                    </ul>
                  </aside>
                </div>
              )}

              {headings.length > 0 && (
                <details ref={tocRef} data-kcroc-article-toc="true" data-kcroc-intelligent-sticky="true" className="mb-10 border rounded-2xl" onKeyDown={event => { if (event.key === "Escape" && event.currentTarget.open) { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
                  <summary className="flex items-center gap-3 p-4 font-bold text-white cursor-pointer list-none">
                    <List size={18} className="shrink-0" aria-hidden="true" />
                    <span className="shrink-0 font-semibold">On This Page</span>
                    <span data-kcroc-current-section="true" aria-hidden="true">{headings.find(h => h.id === activeHeadingId)?.tocLabel ?? 'Article navigation'}</span>
                    <span data-kcroc-reading-percent="true" aria-hidden="true">{progress}%</span>
                    <ChevronDown size={18} className="shrink-0" aria-hidden="true" />
                  </summary>
                  <ol className="m-0 list-decimal pl-8 pr-4 pb-4 space-y-2">
                    {headings.map(h => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} aria-current={activeHeadingId === h.id ? "location" : undefined} onClick={event => { if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && tocRef.current) { tocRef.current.open = false; } }} className="text-sm text-slate-400 hover:text-cyan-400">{h.tocLabel}</a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              {post.richContent && post.richContent.length > 0 ? (
                <div>
                  {contextualSections(post).map((section, index) => {
                    const inlineVisual = section.blocks.some(block => block.type === 'comparisonTable' || block.type === 'code' || block.type === 'benchmarkExplorer' || block.type === 'debugLedSelector' || block.type === 'ssdGuideVisual' || block.type === 'kuwaitLocalCTA') || section.blocks.length >= 7 || JSON.stringify(section.blocks).length > 2400;
                    const renderBlock = (block: ContentBlock, key: number) => (
                      <RichBlock
                        plainText={isNews}
                        key={key}
                        block={block}
                        headingRef={block.type === 'h2' ? setHeadingRef(block.id) : undefined}
                        currentEntityId={currentGraphEntityId}
                        excludeEntityIds={isGlobalEditorialArticle ? GLOBAL_EDITORIAL_AUTOLINK_EXCLUSIONS : undefined}
                        articleTitle={post.title}
                      />
                    );
                    return (
                      <div key={index} data-kcroc-editorial-section={section.headingId || 'intro'} data-kcroc-contextual-pair={section.visual ? 'true' : undefined} data-kcroc-visual-layout={section.visual ? (inlineVisual ? 'inline' : 'rail') : undefined}>
                        <div data-kcroc-section-copy="true">
                          {section.blocks.map(renderBlock)}
                        </div>
                        {section.visual && (
                          <figure data-kcroc-contextual-visual="true">
                            <img {...imageDimensions(section.visual.src)} src={section.visual.src} alt={section.visual.alt} loading="lazy" decoding="async" />
                            {section.visual.caption && <figcaption>{section.visual.caption}</figcaption>}
                          </figure>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : post.content?.length > 0 ? (
                <div className="space-y-6">
                  {post.content.map((paragraph, index) => (
                    <p key={index}>{isNews ? paragraph : <AutoLink text={paragraph} currentEntityId={currentGraphEntityId} excludeEntityIds={isGlobalEditorialArticle ? GLOBAL_EDITORIAL_AUTOLINK_EXCLUSIONS : undefined} />}</p>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 italic">Content is currently being updated by our technicians. Please check back shortly.</p>
              )}

              {post.slug === 'why-is-my-laptop-so-slow' && <GlobalLaptopDiagnosticScorecard />}
              {isNoPowerGuide && <NoPowerQuickTriage />}

              {!isWindows26H2Guide && !isGlobalEditorialArticle && (
              <div className="bg-slate-900/50 backdrop-blur-md border border-slate-700/50 p-8 rounded-2xl my-12 text-center">
                <h3 className="text-2xl text-white font-black mb-4 flex items-center justify-center gap-2">
                  <Share2 size={24} className="text-cyan-400" aria-hidden="true" /> {isGamingNoDisplayGuide ? 'Gaming PC powers on but shows No Signal?' : isGamingPerformanceGuide ? 'Gaming PC or Laptop Stuttering?' : isWindowsTroubleshootingGuide ? 'Windows, Network or Storage Problem?' : 'Is Your Laptop Running Slow?'}
                </h3>
                <p className="text-slate-400 mb-8 text-base max-w-lg mx-auto">
                  {isGamingNoDisplayGuide
                    ? 'A black screen does not prove the graphics card is dead. KCROC can assess the monitor path, POST indicators, GPU power, memory, firmware and motherboard, then explain the findings before any paid repair. Initial diagnostic assessment is listed as free.'
                    : isGamingPerformanceGuide
                      ? 'Persistent stutter, overheating, crashes, frame-time spikes or performance drops can come from software, drivers, cooling or hardware. KCROC can diagnose the actual cause before repair.'
                      : isWindowsTroubleshootingGuide
                      ? 'Persistent Windows, Wi-Fi, SSD or update problems can come from software, drivers, configuration or hardware. KCROC can diagnose the actual cause before repair.'
                      : "If your laptop freezes, slows down during multitasking, or struggles with everyday apps, our technicians can diagnose whether it's RAM, storage, overheating, or a hardware fault — for free."}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                  <Link to={ROUTES.BOOKING} onClick={() => trackLead('Blog_CTA_BookRepair')} className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 transition-colors text-black px-6 py-3 rounded-xl font-black shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                    {isGamingNoDisplayGuide ? 'Book Free Gaming PC Pickup' : 'Book Repair'}
                  </Link>
                  <a
                    href={waLink}
                    onClick={() => trackLead('Blog_CTA_Click')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition-colors text-white px-6 py-3 rounded-xl font-black border border-slate-700"
                  >
                    <MessageCircle size={18} aria-hidden="true" /> {isGamingNoDisplayGuide ? 'WhatsApp Gaming PC Diagnosis' : 'Free Diagnosis'}
                  </a>
                  
                  {/* Fixed syntax error & missing a-tag */}
                  {business.telephone && (
                    <a
                      href={`tel:+${business.telephone}`}
                      onClick={() => trackLead('Blog_CTA_Call')}
                      className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition-colors text-white px-6 py-3 rounded-xl font-black border border-slate-700"
                    >
                      <Phone size={18} aria-hidden="true" /> Call Now
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 font-bold uppercase tracking-wide">
                  <span>30-Day Warranty</span>
                  <span>No Fix, No Fee</span>
                  <span>Free Pick &amp; Drop</span>
                  <span>Certified Technicians</span>
                </div>
              </div>
              )}
            </section>
          </article>

          {!isGlobalEditorialArticle && post.slug === 'pc-gaming-graphics-settings-better-visuals-fps' && (
            <KuwaitLocalCTA
              topic={post.title}
              placement="pc_graphics_settings_diagnostic"
              showWorkshopAddress
            />
          )}

          {!isNews && !isGlobalEditorialArticle && (
            isGamingNoDisplayGuide
              ? <HeadTermCallout variant="gamingPc" placement="gaming_pc_no_display_guide" />
              : <HeadTermCallout placement={isGuide ? 'guide_post_headterm' : 'blog_post_headterm'} />
          )}

          {!isGlobalEditorialArticle && STANDALONE_REPAIR_PATHS[post.slug] && (
            <StandaloneRelatedLinks
              {...STANDALONE_REPAIR_PATHS[post.slug]}
            />
          )}

          {!isGlobalEditorialArticle && (graphRelatedServices.length > 0 || graphArabicEquivalent) && (
            <section className="max-w-4xl mt-10 border-t border-slate-800/50 pt-10" aria-labelledby="graph-related-services">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-400">KCROC repair paths</p>
                  <h3 id="graph-related-services" className="mt-2 text-2xl font-black text-white">Where this problem or guide leads</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                    {isWindows26H2Guide
                      ? 'If the 26H2 update exposed a deeper hardware fault on your machine, select the matching repair service below. Free pickup and delivery are available across Kuwait.'
                      : 'Choose the repair destination that matches the symptoms or hardware fault you identified.'}
                  </p>
                </div>
                {graphArabicEquivalent && (
                  <Link
                    to={graphArabicEquivalent.seo.canonicalUrl.replace(/^https?:\/\/[^/]+/, '')}
                    lang="ar-KW"
                    dir="rtl"
                    className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/5 px-4 py-2 text-sm font-bold text-amber-200 hover:border-amber-400/40"
                  >
                    اقرأ بالعربية
                    <ArrowLeft size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
              {isWindows26H2Guide && (
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link to={ROUTES.BOOKING} onClick={() => trackLead('Blog_26H2_BookPickup')} className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 font-black text-slate-950 transition-colors hover:bg-cyan-400">Book Free Pickup</Link>
                  <a href={waLink} onClick={() => trackLead('Blog_26H2_WhatsApp')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 font-bold text-white transition-colors hover:border-cyan-500/40">WhatsApp KCROC</a>
                </div>
              )}
              {graphRelatedServices.length > 0 && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {graphRelatedServices.map((service) => (
                    <Link key={service.id} to={`/${service.slug}`} className="group rounded-2xl border border-slate-800 bg-slate-900/45 p-5 hover:border-cyan-500/40">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-bold text-white group-hover:text-cyan-300">{service.title}</h4>
                          <p className="mt-2 text-sm leading-6 text-slate-400">{service.shortDescription}</p>
                        </div>
                        <ArrowLeft className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}

          {relatedArticleCards.length > 0 && (
            <section className="max-w-4xl mt-16 border-t border-slate-800/50 pt-12">
              <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-2">
                <Network className="text-cyan-400" aria-hidden="true" /> Related Articles
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {relatedArticleCards.map(r => (
                  <Link key={r.slug} to={contentRoute(r)} className="bg-slate-900/30 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all hover:-translate-y-1 group flex flex-col h-full motion-reduce:hover:translate-y-0">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">{r.category}</span>
                      {r.isPillar && <span className="text-xs font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">Pillar</span>}
                    </div>
                    <h4 className="text-lg text-white font-bold mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">{r.title}</h4>
                    <p className="text-sm text-slate-400 line-clamp-2 mt-auto">{r.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Supplementary cards follow the article visually, not an empty fixed rail. */}
        <aside className="min-w-0" aria-label="More article information">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
              <p className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">Author</p>
              <p className="font-bold text-white">{isNews && post.author === "KCROC Editorial Desk" ? "Editorial Desk" : post.author}</p>
              <p className="text-xs text-slate-500 mt-1">{isGlobalNewsArticle ? 'Global technology coverage' : post.slug === 'why-is-my-laptop-so-slow' || post.slug === 'gaming-pc-not-turning-on-kuwait' ? 'KCROC Hardware Engineering Lab · Hawalli, Kuwait' : isGlobalEditorialArticle ? 'KCROC Technical Editorial' : 'Kuwait Computer Repair On Call'}</p>
            </div>

            {(isGlobalEditorialArticle ? relatedPosts : recentPosts).length > 0 && (
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                <p className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4">{isGlobalNewsArticle ? 'Related News' : isGlobalEditorialArticle ? 'Related Guides' : 'Recent Articles'}</p>
                <ul className="space-y-3">
                  {(isGlobalEditorialArticle ? relatedPosts : recentPosts).map(r => (
                    <li key={r.slug}>
                      <Link to={contentRoute(r)} className="text-sm text-slate-300 hover:text-cyan-400 leading-snug line-clamp-2">
                        {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
              <p className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">Categories</p>
              <ul className="flex flex-wrap gap-2">
                {categories.map(([cat, count]) => (
                  <li key={cat} className="text-xs bg-slate-800/60 text-slate-300 px-2.5 py-1 rounded-full">
                    {cat} <span className="text-slate-500">({count})</span>
                  </li>
                ))}
              </ul>
            </div>

            {!isWindows26H2Guide && !isGlobalEditorialArticle && (
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-5 text-center">
              <p className="font-black text-white mb-1">Free Diagnosis</p>
              <p className="text-xs text-slate-400 mb-4">Not sure what's wrong? We'll check for free.</p>
              <a
                href={waLink}
                onClick={() => trackLead('Blog_Sidebar_WhatsApp')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-black py-2.5 rounded-xl mb-2 transition-colors"
              >
                <MessageCircle size={16} aria-hidden="true" /> WhatsApp Us
              </a>
              {/* Added conditional handling for the phone number */}
              {business.telephone && (
                <a
                  href={`tel:+${business.telephone}`}
                  onClick={() => trackLead('Blog_Sidebar_Call')}
                  className="flex items-center justify-center gap-2 border border-slate-700 hover:border-cyan-500/40 text-white font-bold py-2.5 rounded-xl transition-colors"
                >
                  <Phone size={16} aria-hidden="true" /> Call Now
                </a>
              )}
            </div>
            )}
          </div>
        </aside>



      </div>

      {/* Back to top */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 bg-cyan-500 hover:bg-cyan-400 text-black rounded-full p-3 shadow-lg transition-colors motion-reduce:transition-none"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
