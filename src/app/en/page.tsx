"use client";

import Head from "next/head";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  X,
} from "lucide-react";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import AssignmentAddIcon from "@mui/icons-material/AssignmentAdd";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import BallotOutlinedIcon from "@mui/icons-material/BallotOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import ChecklistRtlRoundedIcon from "@mui/icons-material/ChecklistRtlRounded";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import DevicesIcon from "@mui/icons-material/Devices";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import FolderCopyOutlinedIcon from "@mui/icons-material/FolderCopyOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import Groups2OutlinedIcon from "@mui/icons-material/Groups2Outlined";
import HandshakeIcon from "@mui/icons-material/Handshake";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import LooksOneOutlinedIcon from "@mui/icons-material/LooksOneOutlined";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import RateReviewIcon from "@mui/icons-material/RateReview";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import SyncProblemIcon from "@mui/icons-material/SyncProblem";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SettingsSuggestOutlinedIcon from "@mui/icons-material/SettingsSuggestOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import TipsAndUpdatesOutlinedIcon from "@mui/icons-material/TipsAndUpdatesOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import Tooltip from "@mui/material/Tooltip";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";

import HtmlLang from "@/components/layout/HtmlLang";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  getRegionCoordsByCode,
  getRegionLabelEnByCode,
  getRegionLabelByCode,
  normalizeRegionCode
} from "@/lib/regions";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
};

const mockupContainer = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: "easeOut", when: "beforeChildren", staggerChildren: 0.12, delayChildren: 0.08 }
  }
};

const mockupItem = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } }
};

const mockupScreens = {
  contractor: {
    main: "/mockups/contractor-desktop-main.png",
    overlays: [
      "/mockups/contractor-desktop-side-1.png",
      "/mockups/contractor-desktop-side-2.png"
    ]
  },
  specialist: {
    main: "/mockups/specialist-mobile-main.png",
    overlays: [
      "/mockups/specialist-mobile-side-1.png",
      "/mockups/specialist-mobile-side-2.png"
    ]
  }
};

const preventImageContextMenu = (event: React.MouseEvent) => {
  event.preventDefault();
};

const preventImageDragStart = (event: React.DragEvent) => {
  event.preventDefault();
};

const audienceContent = {
  contractor: {
    title: "For organizations and contractors",
    description:
      "WS ICIA helps manage projects and field teams from task assignment to final acceptance. Sites, deadlines, owners, documents, photo reports, comments and approval history stay in one workspace.",
    bullets: [
      "Projects, sites, tasks, roles and team access",
      "Assignee selection, responses and status control",
      "Photo reports, documents, comments and acceptance",
      "Equipment and materials audit linked to sites",
      "Transparency across timelines, quality, payment and work history"
    ]
  },
  specialist: {
    title: "For technicians, designers and installers",
    description:
      "Field specialists get a clear workflow: task, site, materials, deadlines, comments, reporting and result handover in one place. Completed work builds a verified professional track record.",
    bullets: [
      "Assigned tasks, available postings and responses",
      "Addresses, coordinates, attachments, requirements and deadlines",
      "Photo reports, documents, versions and issue resolution",
      "Comments and notifications without losing task context",
      "Workflows for designers, engineers and installers",
      "Profile, specializations, payouts and verified experience"
    ]
  }
};

type PresentationSlide = {
  id: number;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  steps?: string[];
  note: string;
  layout?:
    | "hero"
    | "list"
    | "split-list"
    | "stepper"
    | "pill-list"
    | "feature-list"
    | "compact-list";
};

const platformPresentationSlides: PresentationSlide[] = [
  {
    id: 1,
    eyebrow: "WS ICIA",
    title:
      "A digital workspace for association members",
    subtitle: "WS ICIA helps manage projects, tasks, documents and communication in one place",
    layout: "hero",
    note:
      "WS ICIA supports the daily work of association members: projects, task history, documents, photo reports and verified experience."
  },
  {
    id: 2,
    title: "Why members need a shared work environment",
    subtitle: "Common issues when project work is split across chats, spreadsheets and folders",
    bullets: [
      "Work and issue history gets lost across email, chats and folders",
      "Specialists and contractors struggle to show verified project experience",
      "Documents, photo reports and approvals live in different places",
      "Customers and contractors lack one clear view of result status",
      "Trusted relationships between market participants develop more slowly"
    ],
    layout: "list",
    note:
      "When the workflow is fragmented, transparency, trust and verified experience all suffer."
  },
  {
    id: 3,
    title: "What WS ICIA gives association members",
    subtitle: "Core capabilities of the work environment",
    bullets: [
      "Projects, member roles and organization workspaces",
      "Tasks for sites and base stations with deadlines and statuses",
      "Photo reports, documents and acceptance without losing context",
      "Profiles for specialists, teams and organizations",
      "Comments, events and notifications inside the project",
      "Equipment and materials tracking by task",
      "History of completed work and interactions",
      "One digital workspace instead of disconnected tools"
    ],
    layout: "feature-list",
    note:
      "WS ICIA makes the project environment clearer and helps association members work more transparently."
  },
  {
    id: 4,
    title: "How work looks inside WS ICIA",
    subtitle: "A simple end-to-end flow for an organization, contractor and specialist",
    layout: "stepper",
    steps: [
      "An organization or team creates a project and adds participants",
      "Tasks, deadlines and owners are created for each site",
      "The specialist receives the task and works with materials in the system",
      "The result is submitted through a photo report or documents",
      "Issues and approvals are handled inside the project",
      "After acceptance, the work remains in the member's digital history"
    ],
    note:
      "This creates both a convenient workflow and a verified history of completed work."
  },
  {
    id: 5,
    title: "Working with members and teams",
    subtitle: "A flexible collaboration model inside the association",
    bullets: [
      "Assign specialists and contractors by role and task",
      "Add internal and external participants to one project",
      "Track specializations, regions, ratings and verified experience",
      "Keep interaction history between teams and organizations",
      "Choose performers transparently based on real results"
    ],
    layout: "feature-list",
    note:
      "The workspace helps association members find each other faster and work without unnecessary gaps."
  },
  {
    id: 6,
    title: "Result and document control",
    subtitle: "Photo reports, acceptance and project materials in one workflow",
    bullets: [
      "Photo reports linked to a task and site",
      "Issues, fixes and resubmission without losing history",
      "Documents with versions and clear approval status",
      "Centralized storage for project materials",
      "Transparent history of acceptance decisions"
    ],
    layout: "feature-list",
    note:
      "Acceptance becomes clearer for every project participant and remains part of the shared professional history."
  }
];

const slideIconMap = {
  1: DevicesIcon,
  2: SyncProblemIcon,
  3: TipsAndUpdatesOutlinedIcon,
  4: Groups2OutlinedIcon,
  5: Diversity3OutlinedIcon,
  6: FactCheckOutlinedIcon,
  7: TrendingUpOutlinedIcon,
  8: RocketLaunchOutlinedIcon,
  10: ApartmentOutlinedIcon,
  11: ChatBubbleOutlineRoundedIcon,
  12: VerifiedOutlinedIcon,
  13: AutorenewRoundedIcon,
  14: Inventory2OutlinedIcon,
  15: SupportAgentOutlinedIcon,
  16: ChecklistRtlRoundedIcon,
  17: AssignmentTurnedInOutlinedIcon
} as const;

type RegionStat = { regionCode: string; label: string; count: number };
type MapMarker = {
  coords: [number, number];
  label: string;
  count: number;
  regionCode: string;
};
type RegionStatInput = {
  regionCode?: unknown;
  code?: unknown;
  count?: unknown;
  users?: unknown;
};

const fallbackRegions: RegionStat[] = [
  { regionCode: "38", label: "Irkutsk Oblast", count: 1 }
];
const contractorOverlayImageClass = "w-full rounded-lg object-cover";
const regionGeocodeCache = new Map<string, [number, number]>();
let russiaBoundsCache: [[number, number], [number, number]] | null = null;
const RUSSIA_BOUNDS_FALLBACK: [[number, number], [number, number]] = [
  [41.185353, 19.6389],
  [81.857361, 180]
];
const RUSSIA_MAP_CENTER: [number, number] = [61.524, 99.5];
const RUSSIA_OVERVIEW_MIN_ZOOM_MOBILE = 1.7;
const RUSSIA_OVERVIEW_MIN_ZOOM_DESKTOP = 3.15;
const RUSSIA_OVERVIEW_MAX_ZOOM = 4.1;
const RED_LOCATION_MARKER_ICON =
  "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27%23ef4444%27%3E%3Cpath%20d%3D%27M12%202.25a7.75%207.75%200%2000-7.75%207.75c0%205.63%206.47%2011.22%207.05%2011.7a1.1%201.1%200%20001.4%200c.58-.48%207.05-6.07%207.05-11.7A7.75%207.75%200%200012%202.25zm0%2010.5a2.75%202.75%200%20110-5.5%202.75%202.75%200%20010%205.5z%27/%3E%3C/svg%3E";

const buildGeocodeQueries = (label: string): string[] => {
  const normalized = label.trim();
  if (!normalized) return [];

  const compact = normalized
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/^Republic of\s+/i, "")
    .replace(/^City of\s+/i, "")
    .replace(/\s+/g, " ")
    .trim();

  const candidates = [
    `${normalized}, Russia`,
    normalized,
    compact ? `${compact}, Russia` : "",
    compact
  ].filter(Boolean);

  return Array.from(new Set(candidates));
};

const fallbackCoordsByRegionCode = (regionCode: string): [number, number] => {
  const numeric = Number.parseInt(regionCode, 10);
  const seed = Number.isFinite(numeric) ? numeric : 0;
  const lat = 43 + ((seed * 17) % 26); // 43..68
  const lon = 30 + ((seed * 29) % 125); // 30..154
  return [lat, lon];
};

const toPositiveInt = (value: unknown): number | null => {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return Math.floor(value);
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed > 0) {
      return Math.floor(parsed);
    }
  }
  return null;
};

const normalizeRegionStats = (input: unknown): RegionStat[] => {
  if (!Array.isArray(input)) return [];
  const byCode = new Map<string, number>();

  for (const item of input) {
    if (!item || typeof item !== "object") continue;
    const record = item as RegionStatInput;
    const regionCode = normalizeRegionCode(record.regionCode ?? record.code);
    if (!regionCode) continue;
    const label = getRegionLabelEnByCode(regionCode) ?? getRegionLabelByCode(regionCode);
    if (!label) continue;
    const count = toPositiveInt(record.count) ?? toPositiveInt(record.users) ?? 1;
    byCode.set(regionCode, (byCode.get(regionCode) ?? 0) + count);
  }

  return Array.from(byCode.entries())
    .map(([regionCode, count]) => {
      const label = getRegionLabelEnByCode(regionCode) ?? getRegionLabelByCode(regionCode);
      if (!label) return null;
      return { regionCode, label, count };
    })
    .filter((item): item is RegionStat => item !== null)
    .sort((a, b) => b.count - a.count);
};

async function fitMapToRussia(mapInstance: any, ymaps: any) {
  if (!mapInstance || !ymaps) return;

  if (!russiaBoundsCache) {
    try {
      const geocodeResult = await ymaps.geocode("Russia", { results: 1 });
      const first = geocodeResult.geoObjects.get(0);
      const bounds = first?.properties?.get("boundedBy");
      if (Array.isArray(bounds) && bounds.length === 2) {
        russiaBoundsCache = bounds as [[number, number], [number, number]];
      }
    } catch {
      // Fall through to fallback bounds.
    }
  }

  const setBoundsResult = mapInstance.setBounds(russiaBoundsCache ?? RUSSIA_BOUNDS_FALLBACK, {
    checkZoomRange: true,
    zoomMargin: typeof window !== "undefined" && window.innerWidth < 640 ? [10, 4, 10, 4] : [28, 10, 8, 10],
    duration: 200
  });
  if (setBoundsResult && typeof setBoundsResult.then === "function") {
    await setBoundsResult;
  }

  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const currentZoom = mapInstance.getZoom?.();
  if (typeof currentZoom === "number") {
    const minZoom = isMobile ? RUSSIA_OVERVIEW_MIN_ZOOM_MOBILE : RUSSIA_OVERVIEW_MIN_ZOOM_DESKTOP;
    const targetZoom = Math.min(Math.max(currentZoom, minZoom), RUSSIA_OVERVIEW_MAX_ZOOM);
    mapInstance.setCenter(RUSSIA_MAP_CENTER, targetZoom, { duration: 200 });
  }
}

function YandexMap() {
  const [regions, setRegions] = useState<RegionStat[]>([]);
  const mapInstanceRef = useRef<any>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPseudoFullscreen, setIsPseudoFullscreen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchRegions = async () => {
      try {
        const response = await fetch("/api/geography/markers", {
          cache: "no-store"
        });
        if (!response.ok) {
          if (!cancelled) setRegions(fallbackRegions);
          return;
        }

        const payload = await response.json();
        const nextRegions = normalizeRegionStats(payload?.regions);

        if (!cancelled) {
          setRegions(nextRegions.length > 0 ? nextRegions : fallbackRegions);
        }
      } catch {
        if (!cancelled) setRegions(fallbackRegions);
      }
    };

    fetchRegions();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (regions.length === 0) return;

    const initMap = () => {
      const ymaps = (window as any).ymaps;
      if (!ymaps) return;

      ymaps.ready(async () => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.destroy();
          mapInstanceRef.current = null;
        }

        const mapInstance = new ymaps.Map("icia-map", {
          center: RUSSIA_MAP_CENTER,
          zoom: 3,
          controls: []
        });

        const resolvedMarkers = (
          await Promise.all(
            regions.map(async (region): Promise<MapMarker | null> => {
              const label = getRegionLabelEnByCode(region.regionCode) ?? getRegionLabelByCode(region.regionCode) ?? region.label;
              const predefinedCoords = getRegionCoordsByCode(region.regionCode);
              if (predefinedCoords) {
                regionGeocodeCache.set(region.regionCode, predefinedCoords);
                return {
                  coords: predefinedCoords,
                  label,
                  count: region.count,
                  regionCode: region.regionCode
                };
              }

              const cachedCoords = regionGeocodeCache.get(region.regionCode);
              if (cachedCoords) {
                return {
                  coords: cachedCoords,
                  label,
                  count: region.count,
                  regionCode: region.regionCode
                };
              }

              try {
                for (const query of buildGeocodeQueries(label)) {
                  const geocodeResult = await ymaps.geocode(query, {
                    results: 1
                  });
                  const first = geocodeResult.geoObjects.get(0);
                  const coords = first?.geometry?.getCoordinates?.();
                  if (!Array.isArray(coords) || coords.length !== 2) {
                    continue;
                  }

                  const normalized: [number, number] = [coords[0], coords[1]];
                  regionGeocodeCache.set(region.regionCode, normalized);
                  return {
                    coords: normalized,
                    label,
                    count: region.count,
                    regionCode: region.regionCode
                  };
                }
              } catch {
                // Fall through to deterministic fallback coordinates.
              }

              const fallbackCoords = fallbackCoordsByRegionCode(region.regionCode);
              regionGeocodeCache.set(region.regionCode, fallbackCoords);
              return {
                coords: fallbackCoords,
                label,
                count: region.count,
                regionCode: region.regionCode
              };
            })
          )
        ).filter((marker): marker is MapMarker => marker !== null);

        const placemarks = resolvedMarkers.map(
          (marker) =>
            new ymaps.Placemark(
              marker.coords,
              {
                balloonContent: `${marker.label}: ${marker.count} members`
              },
              {
                iconLayout: "default#image",
                iconImageHref: RED_LOCATION_MARKER_ICON,
                iconImageSize: [30, 42],
                iconImageOffset: [-15, -42]
              }
            )
        );
        placemarks.forEach((placemark) => mapInstance.geoObjects.add(placemark));
        console.info("[icia-map] regions:", regions.length, "placemarks:", placemarks.length, resolvedMarkers);

        await fitMapToRussia(mapInstance, ymaps);

        mapInstanceRef.current = mapInstance;
      });
    };

    const existingScript = document.getElementById("yandex-maps-script") as HTMLScriptElement | null;
    if (!(window as any).ymaps && !existingScript) {
      const yandexMapsApiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_APIKEY;
      const script = document.createElement("script");
      script.id = "yandex-maps-script";
      script.src =
        `https://api-maps.yandex.ru/2.1/?lang=en_US&apikey=${yandexMapsApiKey ?? ""}`;
      script.async = true;
      script.onload = initMap;
      document.body.appendChild(script);
    } else if (existingScript && !(window as any).ymaps) {
      existingScript.addEventListener("load", initMap, { once: true });
    } else {
      initMap();
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.destroy();
        mapInstanceRef.current = null;
      }
    };
  }, [regions]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (active) {
        setIsPseudoFullscreen(false);
      }

      setTimeout(async () => {
        const mapInstance = mapInstanceRef.current;
        const ymaps = (window as any).ymaps;
        if (!mapInstance) return;

        if (mapInstance.container?.fitToViewport) {
          mapInstance.container.fitToViewport();
        }

        await fitMapToRussia(mapInstance, ymaps);
      }, 100);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isPseudoFullscreen) {
      document.body.style.overflow = "hidden";
    }

    const timer = window.setTimeout(async () => {
      const mapInstance = mapInstanceRef.current;
      const ymaps = (window as any).ymaps;
      if (!mapInstance) return;

      if (mapInstance.container?.fitToViewport) {
        mapInstance.container.fitToViewport();
      }

      await fitMapToRussia(mapInstance, ymaps);
    }, 100);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
    };
  }, [isPseudoFullscreen]);

  const toggleFullscreen = async () => {
    const container = mapContainerRef.current as any;
    if (!container) return;

    if (isPseudoFullscreen) {
      setIsPseudoFullscreen(false);
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    let enteredNativeFullscreen = false;
    if (container.requestFullscreen) {
      try {
        await container.requestFullscreen();
        enteredNativeFullscreen = true;
      } catch {
        enteredNativeFullscreen = false;
      }
    } else if (container.webkitRequestFullscreen) {
      try {
        container.webkitRequestFullscreen();
        enteredNativeFullscreen = true;
      } catch {
        enteredNativeFullscreen = false;
      }
    }

    if (!enteredNativeFullscreen) {
      setIsPseudoFullscreen(true);
    }
  };

  return (
    <div
      ref={mapContainerRef}
      className={cn(
        "glass relative h-[360px] w-full max-w-full min-w-0 overflow-hidden rounded-none sm:h-[440px] sm:rounded-2xl lg:h-[500px]",
        isPseudoFullscreen && "fixed inset-0 z-[70] h-[100dvh] rounded-none"
      )}
    >
      <div id="icia-map" className="h-full w-full" />
      <button
        type="button"
        onClick={toggleFullscreen}
        className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-white"
      >
        {isFullscreen || isPseudoFullscreen ? "Exit fullscreen" : "Fullscreen"}
      </button>
    </div>
  );
}

export default function Home() {
  const headerRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const missionRef = useRef<HTMLDivElement | null>(null);
  const platformRef = useRef<HTMLElement | null>(null);
  const presentationContentRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"]
  });
  const heroBgYRaw = useTransform(heroProgress, [0, 1], ["-24%", "24%"]);
  const heroBgY = useSpring(heroBgYRaw, {
    stiffness: 90,
    damping: 24,
    mass: 0.55
  });
  const { scrollYProgress: missionProgress } = useScroll({
    target: missionRef,
    offset: ["start end", "end start"]
  });
  const missionBgYRaw = useTransform(missionProgress, [0, 1], ["-60%", "60%"]);
  const missionBgY = useSpring(missionBgYRaw, {
    stiffness: 90,
    damping: 26,
    mass: 0.6
  });
  const { scrollYProgress: platformProgress } = useScroll({
    target: platformRef,
    offset: ["start end", "end start"]
  });
  const platformMainYRaw = useTransform(platformProgress, [0, 1], [68, -68]);
  const platformOverlayTopYRaw = useTransform(platformProgress, [0, 1], [96, -96]);
  const platformOverlayTopXRaw = useTransform(platformProgress, [0, 1], [40, -40]);
  const platformOverlayBottomYRaw = useTransform(platformProgress, [0, 1], [-76, 76]);
  const platformOverlayBottomXRaw = useTransform(platformProgress, [0, 1], [-32, 32]);
  const springParallax = { stiffness: 90, damping: 26, mass: 0.45 };
  const platformMainY = useSpring(platformMainYRaw, springParallax);
  const platformOverlayTopY = useSpring(platformOverlayTopYRaw, springParallax);
  const platformOverlayTopX = useSpring(platformOverlayTopXRaw, springParallax);
  const platformOverlayBottomY = useSpring(platformOverlayBottomYRaw, springParallax);
  const platformOverlayBottomX = useSpring(platformOverlayBottomXRaw, springParallax);

  const [audience, setAudience] = useState<"contractor" | "specialist">(
    "contractor"
  );
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    role: "contractor",
    message: ""
  });
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [presentationContentHeight, setPresentationContentHeight] = useState(0);

  const preview = useMemo(() => audienceContent[audience], [audience]);
  const activeSlide = platformPresentationSlides[activeSlideIndex];
  const isFirstSlide = activeSlideIndex === 0;
  const isLastSlide = activeSlideIndex === platformPresentationSlides.length - 1;
  const ActiveSlideIcon = slideIconMap[activeSlide.id as keyof typeof slideIconMap];
  const bulletColumnsClass =
    activeSlide.layout === "split-list"
      ? "mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2"
      : activeSlide.layout === "compact-list"
        ? "mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2"
        : "mt-8 space-y-4";

  const setDocumentTheme = (nextTheme: "dark" | "light") => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(nextTheme);
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    setDocumentTheme(nextTheme);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("icia-theme", nextTheme);
    }
  };

  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.tagName === "IMG" || target?.closest("img")) {
        event.preventDefault();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.tagName === "IMG" || target?.closest("img")) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", handleDragStart);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  useEffect(() => {
    const savedTheme =
      typeof window !== "undefined"
        ? window.localStorage.getItem("icia-theme")
        : null;
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      setDocumentTheme(savedTheme);
    } else {
      setDocumentTheme(theme);
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = menuOpen || isPresentationOpen ? "hidden" : "";
  }, [isPresentationOpen, menuOpen]);

  useEffect(() => {
    if (typeof window === "undefined" || !isPresentationOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPresentationOpen(false);
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveSlideIndex((prev) =>
          Math.min(prev + 1, platformPresentationSlides.length - 1)
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveSlideIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPresentationOpen]);

  useEffect(() => {
    if (typeof window === "undefined" || !isPresentationOpen) return;

    const updatePresentationContentHeight = () => {
      const nextHeight = presentationContentRef.current?.offsetHeight ?? 0;
      setPresentationContentHeight(nextHeight);
    };

    updatePresentationContentHeight();

    const animationFrame = window.requestAnimationFrame(updatePresentationContentHeight);
    window.addEventListener("resize", updatePresentationContentHeight);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", updatePresentationContentHeight);
    };
  }, [activeSlideIndex, isPresentationOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncAnchorOffset = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      const rootStyles = window.getComputedStyle(document.documentElement);
      const anchorGap = Number.parseFloat(
        rootStyles.getPropertyValue("--anchor-gap")
      );
      const topGap = Number.isFinite(anchorGap) ? anchorGap : 10;
      document.documentElement.style.setProperty(
        "--appbar-height",
        `${headerHeight}px`
      );
      document.documentElement.style.setProperty(
        "--anchor-offset",
        `${topGap}px`
      );
    };

    syncAnchorOffset();
    window.addEventListener("resize", syncAnchorOffset);
    return () => window.removeEventListener("resize", syncAnchorOffset);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      const isHashOnly = href.startsWith("#");
      const isSamePageHash = href.startsWith("/#");
      if (!isHashOnly && !isSamePageHash) return;

      const hash = isHashOnly ? href : href.slice(1);
      const id = hash.replace(/^#/, "");
      const destination = document.getElementById(id);
      if (!destination) return;

      event.preventDefault();

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rootStyles = window.getComputedStyle(document.documentElement);
      const offset = Number.parseFloat(rootStyles.getPropertyValue("--anchor-offset")) || 0;
      const targetTop = destination.getBoundingClientRect().top + window.scrollY - offset;

      if (prefersReduced) {
        window.scrollTo(0, targetTop);
        return;
      }

      const startTop = window.scrollY;
      const distance = targetTop - startTop;
      const duration = 700;
      const startTime = performance.now();

      const easeInOutCubic = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);
        window.scrollTo(0, startTop + distance * eased);
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const nextErrors: Record<string, string> = {};

    if (!formState.name.trim()) nextErrors.name = "Enter your name";
    if (!formState.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      nextErrors.email = "Enter a valid email";
    }
    if (!formState.message.trim()) nextErrors.message = "Add a message";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formState, company, locale: "en" })
      });

      if (!response.ok) {
        let errorMessage = "Could not send the message. Please try again later.";
        try {
          const payload = await response.json();
          if (payload?.error) errorMessage = payload.error;
        } catch {
          // ignore invalid JSON
        }
        setErrors({ form: errorMessage });
        return;
      }

      setSubmitted(true);
      setFormState({ name: "", email: "", role: "contractor", message: "" });
      setCompany("");
    } catch {
      setErrors({ form: "Could not send the message. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <HtmlLang lang="en" />
      <Head>
        <title>ICIA - International Cellular Installers Association</title>
        <meta
          name="description"
          content="ICIA brings together telecom specialists, contractors and organizations. The association helps develop standards, verify experience, find partners and work in the WS ICIA digital environment."
        />
        <meta property="og:title" content="ICIA - International Cellular Installers Association" />
        <meta
          property="og:description"
          content="A professional community for specialists, contractors and organizations involved in building, upgrading and maintaining cellular networks."
        />
      </Head>

      <header ref={headerRef} className="fixed inset-x-0 top-0 z-40 border-b border-[var(--appbar-border)] bg-[var(--appbar-bg)] shadow-[var(--appbar-shadow)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <a href="/en#hero" className="flex items-center" aria-label="Go to hero section">
            <Image
              src={theme === "dark" ? "/logo/logo-light.png" : "/logo/logo-dark.png"}
              alt="ICIA"
              width={132}
              height={36}
              className="h-9 w-auto"
              draggable={false}
              onContextMenu={preventImageContextMenu}
              onDragStart={preventImageDragStart}
              priority
            />
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-[var(--appbar-text)]/80 min-[900px]:flex">
            <a href="/en#about" className="transition hover:text-foreground">ABOUT</a>
            <a href="/en#mission" className="transition hover:text-foreground">MANIFESTO</a>
            <a href="/en#platform" className="transition hover:text-foreground">WS ICIA</a>
            <a href="/en#geography" className="transition hover:text-foreground">GEOGRAPHY</a>
            <a
              href="https://ws.icia.pro/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-foreground"
            >
              SIGN IN
            </a>
            <a href="/" className="rounded-full border border-current/20 px-3 py-1 text-xs transition hover:text-foreground">
              RU
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={toggleTheme} aria-label="Switch theme">
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button asChild size="default" className="hidden min-[900px]:inline-flex">
              <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                Sign in
              </a>
            </Button>
            <Button
              variant="ghost"
              className="min-[900px]:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="flex h-5 w-6 flex-col items-center justify-between">
                <span className="h-[2px] w-full rounded-full bg-current" />
                <span className="h-[2px] w-full rounded-full bg-current" />
                <span className="h-[2px] w-full rounded-full bg-current" />
              </span>
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button
              className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="glass relative w-full max-w-sm rounded-2xl p-6"
              initial={{ y: -20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -10, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">
                  Menu
                </p>
                <Button
                  variant="ghost"
                  size="default"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-6 flex flex-col gap-4 text-base font-semibold text-foreground">
                <a href="/en#about" onClick={() => setMenuOpen(false)}>About</a>
                <a href="/en#mission" onClick={() => setMenuOpen(false)}>Manifesto</a>
                <a href="/en#platform" onClick={() => setMenuOpen(false)}>WS ICIA</a>
                <a href="/en#geography" onClick={() => setMenuOpen(false)}>Geography</a>
                <a href="/" onClick={() => setMenuOpen(false)}>Русская версия</a>
                <a
                  href="https://ws.icia.pro/"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign in
                </a>
              </div>
              <div className="mt-6">
                <Button asChild size="lg" className="w-full">
                  <a
                    href="https://ws.icia.pro/"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                  >
                    Sign in
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="hero"
        ref={heroRef}
        className="relative isolate flex min-h-screen items-center overflow-hidden pt-28"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <motion.div
            className="absolute inset-x-0 -top-[16%] -bottom-[16%]"
            style={{ y: heroBgY, willChange: "transform" }}
          >
            <div className="absolute inset-0">
              <Image
                src="/hero-parallax.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-center opacity-100"
                draggable={false}
                onContextMenu={preventImageContextMenu}
                onDragStart={preventImageDragStart}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.62),rgba(2,6,23,0.32)_42%,rgba(2,6,23,0.72)),radial-gradient(circle_at_center,rgba(2,6,23,0.06),rgba(2,6,23,0.58)_72%),linear-gradient(90deg,rgba(2,6,23,0.38),transparent_28%,transparent_72%,rgba(2,6,23,0.38))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18),transparent_46%)] dark:bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.16),transparent_46%)]" />
              <div className="absolute inset-0 bg-hero-radial opacity-36 dark:opacity-48" />
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 flex min-h-[calc(100vh-7rem)] w-full items-center">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-10 px-6 text-center">
            <motion.div
              className="flex flex-col items-center gap-7 text-white"
              initial="hidden"
              animate="show"
              variants={stagger}
            >
              <motion.p
                className="text-sm font-bold uppercase tracking-[0.36em] text-white/90 drop-shadow-[0_8px_22px_rgba(0,0,0,0.38)] sm:text-base md:text-lg"
                variants={fadeUp}
              >
                Cellular installation professionals association
              </motion.p>
              <motion.h1
                className="hero-wordmark text-center text-[clamp(6.25rem,20vw,16rem)] font-bold uppercase leading-[0.76] text-white drop-shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
                variants={fadeUp}
              ><span className="inline-block tracking-[0.12em] [margin-right:-0.12em]">ICIA</span>
              </motion.h1>
              <motion.p
                className="max-w-2xl text-base font-medium leading-relaxed text-white/88 drop-shadow-[0_8px_24px_rgba(0,0,0,0.42)] sm:text-xl"
                variants={fadeUp}
              >
                International Cellular Installers Association brings together specialists,
                contractors and organizations that build and maintain cellular networks.
              </motion.p>
              <motion.div variants={fadeUp}>
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <Button asChild size="xl">
                    <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                      Join ICIA<ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="xl"
                    variant="ghost"
                    className="text-white hover:bg-white/12 hover:text-white"
                  >
                    <a href="/en#about">Learn more</a>
                  </Button>
                </div>
                <p className="mt-4 text-sm font-medium uppercase tracking-[0.22em] text-white/65">
                  Standards. Safety. Experience.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      <motion.section
        id="about"
        className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.1fr_0.9fr]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={stagger}
      >
        <motion.div className="space-y-6" variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-600 dark:text-mutedForeground">
            About
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            ICIA brings together professionals who build and maintain cellular networks.
          </h2>
          <div className="space-y-4 text-base sm:text-lg lg:text-xl text-mutedForeground">
            <p>
              We are united by attention to work quality, professional growth,
              honest reputation and clear rules for collaboration on projects.
            </p>
            <p>
              ICIA cares not only about timelines and documents, but also about work safety:
              on telecom sites, professionalism starts with responsibility for people,
              equipment and results.
            </p>
            <p>
              The association helps members develop qualifications,
              work by shared standards and find reliable partners in the industry.
            </p>
          </div>
          <Button asChild size="lg">
            <a href="/en#mission">
              ICIA Manifesto
            </a>
          </Button>
        </motion.div>
        <motion.div className="space-y-4" variants={fadeUp}>
          {[
            {
              title: "Community",
              text: "Specialists, contractors, designers, engineers and customers in one professional circle."
            },
            {
              title: "Standards",
              text: "Shared approaches to quality, reporting, documentation and work acceptance."
            },
            {
              title: "Education",
              text: "Professional training programs and support for new and developing specialists."
            },
            {
              title: "Reputation",
              text: "Profiles, specializations and completed task history help the market see real experience."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="glass rounded-2xl p-5"
            >
              <p className="text-lg font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-mutedForeground">{item.text}</p>
            </div>
          ))}
        </motion.div>
      </motion.section>
      <motion.section
        id="mission"
        ref={missionRef}
        className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden py-24"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            y: missionBgY,
            backgroundImage: "url(/mission-bg.jpg)"
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <motion.div
            className="relative mx-auto w-full max-w-3xl rounded-2xl px-8 py-12 text-center glass bg-white/72 text-slate-950 dark:bg-white/3 dark:text-foreground"
          style={{
            backdropFilter: "blur(3px) saturate(165%)",
            WebkitBackdropFilter: "blur(3px) saturate(165%)"
          }}
          variants={fadeUp}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_65%)]" />
          <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">
            ICIA Manifesto
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Connectivity is built by professionals. ICIA is an association for cellular specialists.
          </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-mutedForeground">
            We unite specialists, contractors and telecom companies that want to work with quality and safety,
            follow clear rules, prove experience through real work, develop the telecom market and grow professionally with like-minded peers.
          </p>
          <ul className="mt-6 grid gap-3 text-left text-sm text-slate-700 dark:text-white/85 sm:grid-cols-3">
            {[
              "More trust between industry participants.",
              "More order in field work and acceptance.",
              "More opportunities for strong specialists."
            ].map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-slate-900/10 bg-white/45 px-4 py-3 shadow-sm dark:border-white/10 dark:bg-white/5"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                Join ICIA
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="/en#platform">What is WS ICIA</a>
            </Button>
          </div>
        </motion.div>
      </motion.section>
      <motion.section
        id="geography"
        className="mx-auto w-full max-w-6xl px-6 py-24"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div className="space-y-6" variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">
            ICIA member geography
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            ICIA brings together telecom specialists from different regions.
          </h2>
          <p className="text-mutedForeground">
            Association members can find partners, build teams, share experience and manage projects regardless of their work region.
          </p>
        </motion.div>
        <motion.div className="relative mt-10 -mx-6 sm:mx-0" variants={fadeUp}>
          <YandexMap />
        </motion.div>
      </motion.section>
      <motion.section
        id="platform"
        ref={platformRef}
        className="mx-auto w-full max-w-6xl px-6 py-24"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div className="flex flex-col gap-4" variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">
            WS ICIA
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            WS ICIA is a work platform for projects, tasks and acceptance
          </h2>
          <p className="max-w-4xl text-mutedForeground">
            The platform brings projects, tasks, sites, documents, photo reports,
            specialists, communication and result acceptance into one workflow.
            Less chaos in chats, spreadsheets and folders; more transparency around statuses,
            responsibility, quality and completed work history.
          </p>
        </motion.div>
        <motion.div className="mt-8 grid gap-3 md:grid-cols-3" variants={stagger}>
          {[
            {
              title: "Unified process",
              text: "Project, task, site, materials, comments and result are connected."
            },
            {
              title: "Result control",
              text: "Statuses, issues, fixes and approvals are recorded in the work history."
            },
            {
              title: "Verified experience",
              text: "Completed tasks help specialists and teams demonstrate real practice."
            }
          ].map((item) => (
            <motion.div
              key={item.title}
              className="rounded-2xl border border-black/5 bg-white/65 p-5 dark:border-white/10 dark:bg-white/5"
              variants={fadeUp}
            >
              <p className="font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-mutedForeground">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div className="mt-8 flex justify-center" variants={fadeUp}>
          <div className="flex w-full max-w-2xl items-stretch gap-2 rounded-[2rem] border border-black/5 bg-white/80 p-2 shadow-sm sm:items-center sm:gap-3 dark:border-white/10 dark:bg-white/5">
            <Button
              variant={audience === "contractor" ? "default" : "ghost"}
              onClick={() => setAudience("contractor")}
              className="h-auto min-w-0 flex-1 basis-0 whitespace-normal rounded-[1.5rem] px-4 py-3 text-center text-base leading-tight sm:text-lg"
            >
              For organizations
            </Button>
            <Button
              variant={audience === "specialist" ? "default" : "ghost"}
              onClick={() => setAudience("specialist")}
              className="h-auto min-w-0 flex-1 basis-0 whitespace-normal rounded-[1.5rem] px-4 py-3 text-center text-base leading-tight sm:text-lg"
            >
              For specialists
            </Button>
          </div>
        </motion.div>
        <motion.div
          className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]"
          variants={stagger}
        >
          <motion.div
            className="glass rounded-2xl p-6"
            variants={fadeUp}
          >
            <p className="text-lg font-semibold">{preview.title}</p>
            <p className="mt-3 text-sm text-mutedForeground">
              {preview.description}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-mutedForeground">
              {preview.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2">
                  <ChevronRight className="h-4 w-4 text-primary" />
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {audience === "contractor" ? (
                <Button asChild size="lg">
                  <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                    Start<ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg">
                  <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                    Sign in<ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              )}
              <Button asChild size="lg" variant="ghost">
                <a href="/en#contact">Ask a question</a>
              </Button>
            </div>

          </motion.div>
          <motion.div
            className="relative flex items-center justify-center"
            variants={fadeUp}
          >
            <AnimatePresence mode="wait">
              {audience === "contractor" ? (
                <motion.div
                  key="contractor-mockup"
                  className="w-full max-w-[560px]"
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
                  variants={mockupContainer}
                  style={{ y: platformMainY }}
                >
                  <div className="rounded-[1.6rem] border border-slate-900/60 bg-slate-950 p-3 shadow-[0_20px_50px_rgba(15,23,42,0.3)]">
                    <div className="rounded-[0.95rem] bg-slate-800 px-4 pb-3 pt-2">
                      <div className="mb-2 flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                      </div>
                      <div className="relative overflow-hidden rounded-[0.8rem] border border-slate-700/80">
                        <img
                          src={mockupScreens.contractor.main}
                          alt="Contractor interface screenshot"
                          className="h-full w-full object-cover"
                          draggable={false}
                          onContextMenu={preventImageContextMenu}
                          onDragStart={preventImageDragStart}
                        />
                      </div>
                    </div>
                  </div>
                  <motion.div
                    className="absolute -right-10 top-4 w-56 overflow-hidden rounded-xl border border-slate-300/60 bg-white/95 p-1.5 shadow-lg md:w-60 lg:w-64 dark:border-slate-700/80 dark:bg-slate-900/90"
                    variants={mockupItem}
                    style={{ y: platformOverlayTopY, x: platformOverlayTopX }}
                  >
                    <img
                      src={mockupScreens.contractor.overlays[0]}
                      alt="Additional contractor screenshot 1"
                      className={contractorOverlayImageClass}
                      draggable={false}
                      onContextMenu={preventImageContextMenu}
                      onDragStart={preventImageDragStart}
                    />
                  </motion.div>
                  <motion.div
                    className="absolute -bottom-10 right-6 w-60 overflow-hidden rounded-xl border border-slate-300/60 bg-white/95 p-1.5 shadow-lg md:w-64 lg:w-72 dark:border-slate-700/80 dark:bg-slate-900/90"
                    variants={mockupItem}
                    style={{ y: platformOverlayBottomY, x: platformOverlayBottomX }}
                  >
                    <img
                      src={mockupScreens.contractor.overlays[1]}
                      alt="Additional contractor screenshot 2"
                      className={contractorOverlayImageClass}
                      draggable={false}
                      onContextMenu={preventImageContextMenu}
                      onDragStart={preventImageDragStart}
                    />
                  </motion.div>
                  <motion.div
                    className="mx-auto h-3 w-[86%] rounded-b-[2rem] bg-slate-300/80 shadow-inner dark:bg-slate-700/90"
                    variants={mockupItem}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="specialist-mockup"
                  className="w-full max-w-[340px]"
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
                  variants={mockupContainer}
                  style={{ y: platformMainY }}
                >
                  <div className="rounded-[2.2rem] border border-slate-900/60 bg-slate-900 p-2 shadow-[0_24px_50px_rgba(15,23,42,0.35)]">
                    <div className="overflow-hidden rounded-[1.8rem] bg-slate-950 p-2">
                      <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-slate-700" />
                      <div className="overflow-hidden rounded-[1.45rem] border border-slate-800/80">
                        <img
                          src={mockupScreens.specialist.main}
                          alt="Specialist interface screenshot"
                          className="h-full w-full object-cover"
                          draggable={false}
                          onContextMenu={preventImageContextMenu}
                          onDragStart={preventImageDragStart}
                        />
                      </div>
                    </div>
                  </div>
                  <motion.div
                    className="absolute -right-12 top-12 w-44 overflow-hidden rounded-xl border border-slate-300/60 bg-white/95 p-1.5 shadow-lg dark:border-slate-700/80 dark:bg-slate-900/90"
                    variants={mockupItem}
                    style={{ y: platformOverlayTopY, x: platformOverlayTopX }}
                  >
                    <img
                      src={mockupScreens.specialist.overlays[0]}
                      alt="Additional specialist screenshot 1"
                      className="w-full rounded-lg object-cover"
                      draggable={false}
                      onContextMenu={preventImageContextMenu}
                      onDragStart={preventImageDragStart}
                    />
                  </motion.div>
                  <motion.div
                    className="absolute -bottom-9 -left-12 w-48 overflow-hidden rounded-xl border border-slate-300/60 bg-white/95 p-1.5 shadow-lg dark:border-slate-700/80 dark:bg-slate-900/90"
                    variants={mockupItem}
                    style={{ y: platformOverlayBottomY, x: platformOverlayBottomX }}
                  >
                    <img
                      src={mockupScreens.specialist.overlays[1]}
                      alt="Additional specialist screenshot 2"
                      className="w-full rounded-lg object-cover"
                      draggable={false}
                      onContextMenu={preventImageContextMenu}
                      onDragStart={preventImageDragStart}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        id="contact"
        className="mx-auto w-full max-w-5xl px-6 py-24"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div className="text-center" variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">
            WS ICIA registration
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Start working on the platform
          </h2>
          <p className="mt-3 text-mutedForeground">
            Register in WS ICIA to create a profile, connect your team,
            manage projects and work with tasks in one digital environment.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                Join the association
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="/en#contact-form">Ask a question</a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-mutedForeground">
            For specialists, contractors, designers and telecom organizations.
          </p>
        </motion.div>

        <motion.form
          id="contact-form"
          onSubmit={handleSubmit}
          className="glass mt-10 grid gap-6 rounded-2xl p-8"
          variants={fadeUp}
        >
          <div className="sr-only" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              name="company"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formState.name}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="John Smith"
              />
              {errors.name && (
                <p className="text-xs text-red-300">{errors.name}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formState.email}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, email: event.target.value }))
                }
                placeholder="name@company.ru"
              />
              {errors.email && (
                <p className="text-xs text-red-300">{errors.email}</p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={formState.message}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, message: event.target.value }))
              }
              placeholder="Briefly describe your request"
            />
            {errors.message && (
              <p className="text-xs text-red-300">{errors.message}</p>
            )}
          </div>
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send"}
          </Button>
          {errors.form && (
            <p className="text-sm text-red-300">{errors.form}</p>
          )}
          {submitted && (
            <Alert className="border-primary/40">
              <AlertTitle>Thank you!</AlertTitle>
              <AlertDescription>
                Your message has been sent. We will contact you soon.
              </AlertDescription>
            </Alert>
          )}
        </motion.form>
      </motion.section>

      <footer className="border-t border-black/5 bg-white/70 dark:border-white/10 dark:bg-[#0b1224]">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-3">
            <a href="/en#hero" className="inline-flex items-center" aria-label="Go to hero section">
              <Image
                src={theme === "dark" ? "/logo/logo-light.png" : "/logo/logo-dark.png"}
                alt="ICIA"
                width={132}
                height={36}
                className="h-9 w-auto"
                draggable={false}
                onContextMenu={preventImageContextMenu}
                onDragStart={preventImageDragStart}
              />
            </a>
            <p className="text-mutedForeground">
              ICIA — International Cellular Installers Association
            </p>
            <p className="text-xs text-mutedForeground">
              Privacy policy
            </p>
          </div>
          <div className="space-y-2 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Menu</p>
            <a href="/en#about" className="block hover:text-foreground">About ICIA</a>
            <a href="/en#mission" className="block hover:text-foreground">Manifesto</a>
            <a href="/en#platform" className="block hover:text-foreground">WS ICIA</a>
            <a href="/" className="block hover:text-foreground">Русская версия</a>
            <a
              href="https://ws.icia.pro/"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-foreground"
            >
              Sign in
            </a>
          </div>
          <div className="space-y-3 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Join us</p>
            <div className="flex items-center gap-3">
              <Tooltip title="Telegram" arrow placement="top">
                <a
                  href="https://t.me/+VbQDQSt8HJFkYjE6"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:text-foreground"
                  aria-label="Telegram"
                >
                  <TelegramIcon sx={{ fontSize: 35 }} />
                </a>
              </Tooltip>
              <Tooltip title="YouTube" arrow placement="top">
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:text-foreground"
                  aria-label="YouTube"
                >
                  <YouTubeIcon sx={{ fontSize: 35 }} />
                </a>
              </Tooltip>
              <Tooltip title="LinkedIn" arrow placement="top">
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:text-foreground"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon sx={{ fontSize: 35 }} />
                </a>
              </Tooltip>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
