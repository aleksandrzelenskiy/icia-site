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

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  getRegionCoordsByCode,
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
    title: "Для организаций и подрядчиков",
    description:
      "WS ICIA помогает управлять проектами и исполнителями от постановки задачи до приемки результата. В одном контуре остаются объекты, сроки, ответственные, документы, фотоотчеты, замечания и история согласований.",
    bullets: [
      "Проекты, объекты, задачи, роли и доступы команды",
      "Назначение исполнителей, отклики и контроль статусов",
      "Фотоотчеты, документы, замечания и приемка результата",
      "Аудит оборудования и материалов, привязка к объектам",
      "Прозрачность по срокам, качеству, оплате и истории работ"
    ]
  },
  specialist: {
    title: "Для исполнителей, проектировщиков и монтажников",
    description:
      "Исполнители получают понятный рабочий процесс: задача, объект, материалы, сроки, комментарии, отчетность и сдача результата в одном месте. Выполненные работы формируют подтвержденную историю профессионального опыта.",
    bullets: [
      "Назначенные задачи, доступные публикации и отклики",
      "Адреса, координаты, вложения, требования и сроки",
      "Фотоотчеты, документы, версии и исправление замечаний",
      "Комментарии и уведомления без потери контекста задачи",
      "Рабочий процесс для проектировщиков, инженеров и монтажников",
      "Профиль, специализации, выплаты и подтвержденный опыт"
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
      "Цифровая среда для участников ассоциации",
    subtitle: "WS ICIA помогает вести проекты, задачи, документы и общение в одном месте",
    layout: "hero",
    note:
      "WS ICIA поддерживает ежедневную работу участников ассоциации: проекты, история задач, документы, фотоотчеты и подтвержденный опыт."
  },
  {
    id: 2,
    title: "Зачем участникам нужна общая рабочая среда",
    subtitle: "Типичные сложности, когда проектная работа разбросана по чатам, таблицам и папкам",
    bullets: [
      "История работ и замечаний теряется между почтой, чатами и папками",
      "Специалистам и подрядчикам трудно показать подтвержденный опыт по проектам",
      "Документы, фотоотчеты и согласования живут в разных местах",
      "Заказчику и подрядчику сложнее видеть единый статус результата",
      "Надежные связи между участниками рынка формируются медленнее"
    ],
    layout: "list",
    note:
      "Когда рабочий процесс разорван, страдают прозрачность, доверие и накопление подтвержденного опыта."
  },
  {
    id: 3,
    title: "Что дает WS ICIA участникам ассоциации",
    subtitle: "Основные возможности рабочей среды",
    bullets: [
      "Проекты, роли участников и рабочие пространства организаций",
      "Задачи по объектам и базовым станциям со сроками и статусами",
      "Фотоотчеты, документы и приемка без потери контекста",
      "Профили специалистов, команд и организаций",
      "Комментарии, события и уведомления внутри проекта",
      "Учет оборудования и материалов по задачам",
      "История выполненных работ и взаимодействий",
      "Единая цифровая среда вместо набора разрозненных инструментов"
    ],
    layout: "feature-list",
    note:
      "WS ICIA делает проектную среду понятнее и помогает участникам ассоциации работать прозрачнее."
  },
  {
    id: 4,
    title: "Как выглядит работа внутри WS ICIA",
    subtitle: "Простой сквозной сценарий для организации, подрядчика и исполнителя",
    layout: "stepper",
    steps: [
      "Организация или команда создает проект и подключает участников",
      "По объектам формируются задачи, сроки и ответственные",
      "Исполнитель получает задачу и работает с материалами в системе",
      "Результат сдается через фотоотчет или документы",
      "Замечания и согласование ведутся внутри проекта",
      "После приемки работа остается в цифровой истории участника"
    ],
    note:
      "Так формируется не только удобный процесс, но и подтвержденная история выполненных работ."
  },
  {
    id: 5,
    title: "Работа с участниками и командами",
    subtitle: "Гибкая модель взаимодействия внутри ассоциации",
    bullets: [
      "Назначение специалистов и подрядчиков по ролям и задачам",
      "Подключение внутренних и внешних участников в одном проекте",
      "Учет специализаций, регионов, рейтинга и подтвержденного опыта",
      "История взаимодействий между командами и организациями",
      "Прозрачный выбор исполнителей по реальным результатам"
    ],
    layout: "feature-list",
    note:
      "Рабочая среда помогает участникам ассоциации быстрее находить друг друга и работать без лишних разрывов."
  },
  {
    id: 6,
    title: "Контроль результата и документов",
    subtitle: "Фотоотчеты, приемка и материалы проекта в одном контуре",
    bullets: [
      "Фотоотчеты с привязкой к задаче и объекту",
      "Замечания, исправления и повторная сдача без потери истории",
      "Документы с версиями и понятным статусом согласования",
      "Централизованное хранение материалов проекта",
      "Прозрачная история решений по приемке"
    ],
    layout: "feature-list",
    note:
      "Приемка становится понятнее для всех участников проекта и остается частью общей профессиональной истории."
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
  { regionCode: "38", label: "Иркутская область", count: 1 }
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
    .replace(/^Республика\s+/i, "")
    .replace(/^г\.\s*/i, "")
    .replace(/\s+/g, " ")
    .trim();

  const candidates = [
    `${normalized}, Россия`,
    normalized,
    compact ? `${compact}, Россия` : "",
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
    const label = getRegionLabelByCode(regionCode);
    if (!label) continue;
    const count = toPositiveInt(record.count) ?? toPositiveInt(record.users) ?? 1;
    byCode.set(regionCode, (byCode.get(regionCode) ?? 0) + count);
  }

  return Array.from(byCode.entries())
    .map(([regionCode, count]) => {
      const label = getRegionLabelByCode(regionCode);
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
      const geocodeResult = await ymaps.geocode("Россия", { results: 1 });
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
              const label = getRegionLabelByCode(region.regionCode) ?? region.label;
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
                balloonContent: `${marker.label}: ${marker.count} пользователей`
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
        `https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey=${yandexMapsApiKey ?? ""}`;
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
        {isFullscreen || isPseudoFullscreen ? "Обычный режим" : "На весь экран"}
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

    if (!formState.name.trim()) nextErrors.name = "Введите имя";
    if (!formState.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      nextErrors.email = "Введите корректный email";
    }
    if (!formState.message.trim()) nextErrors.message = "Добавьте сообщение";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formState, company, locale: "ru" })
      });

      if (!response.ok) {
        let errorMessage = "Не удалось отправить сообщение. Попробуйте позже.";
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
      setErrors({ form: "Не удалось отправить сообщение. Попробуйте позже." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Head>
        <title>ICIA — ассоциация инсталляторов связи</title>
        <meta
          name="description"
          content="ICIA объединяет специалистов, подрядчиков и организации рынка связи. Ассоциация помогает развивать стандарты, подтверждать опыт, находить партнеров и работать в цифровой среде WS ICIA."
        />
        <meta property="og:title" content="ICIA — ассоциация инсталляторов связи" />
        <meta
          property="og:description"
          content="Профессиональное сообщество для специалистов, подрядчиков и организаций, участвующих в строительстве, модернизации и обслуживании сетей связи."
        />
      </Head>

      <header ref={headerRef} className="fixed inset-x-0 top-0 z-40 border-b border-[var(--appbar-border)] bg-[var(--appbar-bg)] shadow-[var(--appbar-shadow)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <a href="/#hero" className="flex items-center" aria-label="На главный экран">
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
            <a href="/#about" className="transition hover:text-foreground">О ICIA</a>
            <a href="/#mission" className="transition hover:text-foreground">МАНИФЕСТ</a>
            <a href="/#platform" className="transition hover:text-foreground">WS ICIA</a>
            <a href="/#geography" className="transition hover:text-foreground">ГЕОГРАФИЯ</a>
            <a
              href="https://ws.icia.pro/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-foreground"
            >
              ВОЙТИ
            </a>
            <a href="/en" className="rounded-full border border-current/20 px-3 py-1 text-xs transition hover:text-foreground">
              EN
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={toggleTheme} aria-label="Сменить тему">
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button asChild size="default" className="hidden min-[900px]:inline-flex">
              <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                Войти
              </a>
            </Button>
            <Button
              variant="ghost"
              className="min-[900px]:hidden"
              aria-label="Открыть меню"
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
              aria-label="Закрыть меню"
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
                  Меню
                </p>
                <Button
                  variant="ghost"
                  size="default"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Закрыть меню"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-6 flex flex-col gap-4 text-base font-semibold text-foreground">
                <a href="/#about" onClick={() => setMenuOpen(false)}>О ICIA</a>
                <a href="/#mission" onClick={() => setMenuOpen(false)}>Манифест</a>
                <a href="/#platform" onClick={() => setMenuOpen(false)}>WS ICIA</a>
                <a href="/#geography" onClick={() => setMenuOpen(false)}>ГЕОГРАФИЯ</a>
                <a href="/en" onClick={() => setMenuOpen(false)}>English version</a>
                <a
                  href="https://ws.icia.pro/"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  Войти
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
                    Войти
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
                Ассоциация специалистов связи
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
                International Cellular Installers Association объединяет специалистов,
                подрядчиков и организации, которые строят и обслуживают сети связи.
              </motion.p>
              <motion.div variants={fadeUp}>
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <Button asChild size="xl">
                    <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                      Присоединиться к ICIA<ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="xl"
                    variant="ghost"
                    className="text-white hover:bg-white/12 hover:text-white"
                  >
                    <a href="/#about">Узнать больше</a>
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
            О проекте
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            ICIA объединяет специалистов, которые строят и обслуживают сети связи.
          </h2>
          <div className="space-y-4 text-base sm:text-lg lg:text-xl text-mutedForeground">
            <p>
              Мы объединены вниманием к качеству работ, профессиональному росту,
              честной репутации и понятным правилам взаимодействия на проектах.
            </p>
            <p>
              Для ICIA важны не только сроки и документы, но и безопасность работ:
              на объектах связи профессионализм начинается с ответственности за людей,
              оборудование и результат.
            </p>
            <p>
              Ассоциация помогает участникам развивать квалификацию,
              работать по общим стандартам и находить надежных партнеров в отрасли.
            </p>
          </div>
          <Button asChild size="lg">
            <a href="/#mission">
              Манифест ICIA
            </a>
          </Button>
        </motion.div>
        <motion.div className="space-y-4" variants={fadeUp}>
          {[
            {
              title: "Сообщество",
              text: "Специалисты, подрядчики, проектировщики, инженеры и заказчики в одном профессиональном круге."
            },
            {
              title: "Стандарты",
              text: "Единые подходы к качеству, отчетности, документации и приемке работ."
            },
            {
              title: "Обучение",
              text: "Профессиональные образовательные программы и поддержка начинающих и развивающихся специалистов."
            },
            {
              title: "Репутация",
              text: "Профиль, специализации и история выполненных задач помогают рынку видеть реальный опыт."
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
            Манифест ICIA
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Связь строят профессионалы. ICIA — ассоциация специалистов связи.
          </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-mutedForeground">
            Мы объединяем специалистов, подрядчиков и телеком-компании, которые хотят работать качественно и безопасно,
            по понятным правилам, подтверждать опыт делом, развивать рынок связи и расти профессионально вместе с единомышленниками.
          </p>
          <ul className="mt-6 grid gap-3 text-left text-sm text-slate-700 dark:text-white/85 sm:grid-cols-3">
            {[
              "Больше доверия между участниками отрасли.",
              "Больше порядка в работах и приемке.",
              "Больше возможностей для сильных специалистов."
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
                Присоединиться к ICIA
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="/#platform">Что такое WS ICIA</a>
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
            География участников ICIA
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            ICIA объединяет специалистов связи из разных регионов.
          </h2>
          <p className="text-mutedForeground">
            Участники ассоциации могут находить партнеров, формировать команды, обмениваться опытом и вести проекты независимо от региона работы.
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
            WS ICIA — рабочая платформа для проектов, задач и приемки
          </h2>
          <p className="max-w-4xl text-mutedForeground">
            Платформа объединяет проекты, задачи, объекты, документы, фотоотчеты,
            исполнителей, общение и приемку результата в одном контуре.
            Меньше хаоса в чатах, таблицах и папках — больше прозрачности по статусам,
            ответственности, качеству и истории выполненных работ.
          </p>
        </motion.div>
        <motion.div className="mt-8 grid gap-3 md:grid-cols-3" variants={stagger}>
          {[
            {
              title: "Единый процесс",
              text: "Проект, задача, объект, материалы, комментарии и результат связаны между собой."
            },
            {
              title: "Контроль результата",
              text: "Статусы, замечания, исправления и согласования фиксируются в рабочей истории."
            },
            {
              title: "Подтвержденный опыт",
              text: "Выполненные задачи помогают специалистам и командам показывать реальную практику."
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
              Для организаций
            </Button>
            <Button
              variant={audience === "specialist" ? "default" : "ghost"}
              onClick={() => setAudience("specialist")}
              className="h-auto min-w-0 flex-1 basis-0 whitespace-normal rounded-[1.5rem] px-4 py-3 text-center text-base leading-tight sm:text-lg"
            >
              Для исполнителей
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
                    Начать<ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg">
                  <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                    Войти<ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              )}
              <Button asChild size="lg" variant="ghost">
                <a href="/#contact">Задать вопрос</a>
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
                          alt="Скриншот интерфейса подрядчика"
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
                      alt="Дополнительный скриншот подрядчика 1"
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
                      alt="Дополнительный скриншот подрядчика 2"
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
                          alt="Скриншот интерфейса исполнителя"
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
                      alt="Дополнительный скриншот исполнителя 1"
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
                      alt="Дополнительный скриншот исполнителя 2"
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
            Регистрация в WS ICIA
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Начните работу на платформе
          </h2>
          <p className="mt-3 text-mutedForeground">
            Зарегистрируйтесь в WS ICIA, чтобы создавать профиль, подключать команду,
            вести проекты и работать с задачами в единой цифровой среде.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                Присоединиться к ассоциации
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="/#contact-form">Задать вопрос</a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-mutedForeground">
            Для специалистов, подрядчиков, проектировщиков и организаций связи.
          </p>
        </motion.div>

        <motion.form
          id="contact-form"
          onSubmit={handleSubmit}
          className="glass mt-10 grid gap-6 rounded-2xl p-8"
          variants={fadeUp}
        >
          <div className="sr-only" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
            <Label htmlFor="company">Компания</Label>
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
              <Label htmlFor="name">Имя</Label>
              <Input
                id="name"
                value={formState.name}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="Иван Петров"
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
            <Label htmlFor="message">Сообщение</Label>
            <Textarea
              id="message"
              value={formState.message}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, message: event.target.value }))
              }
              placeholder="Коротко опишите запрос"
            />
            {errors.message && (
              <p className="text-xs text-red-300">{errors.message}</p>
            )}
          </div>
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Отправка..." : "Отправить"}
          </Button>
          {errors.form && (
            <p className="text-sm text-red-300">{errors.form}</p>
          )}
          {submitted && (
            <Alert className="border-primary/40">
              <AlertTitle>Спасибо!</AlertTitle>
              <AlertDescription>
                Сообщение отправлено. Мы свяжемся с вами в ближайшее время.
              </AlertDescription>
            </Alert>
          )}
        </motion.form>
      </motion.section>

      <footer className="border-t border-black/5 bg-white/70 dark:border-white/10 dark:bg-[#0b1224]">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-3">
            <a href="/#hero" className="inline-flex items-center" aria-label="На главный экран">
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
              Политика конфиденциальности / 152-ФЗ
            </p>
          </div>
          <div className="space-y-2 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Меню</p>
            <a href="/#about" className="block hover:text-foreground">О ICIA</a>
            <a href="/#mission" className="block hover:text-foreground">Манифест</a>
            <a href="/#platform" className="block hover:text-foreground">WS ICIA</a>
            <a href="/en" className="block hover:text-foreground">English version</a>
            <a
              href="https://ws.icia.pro/"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-foreground"
            >
              Войти
            </a>
          </div>
          <div className="space-y-3 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Присоединяйтесь</p>
            <div className="flex items-center gap-3">
              <Tooltip title="Телеграм" arrow placement="top">
                <a
                  href="https://t.me/+VbQDQSt8HJFkYjE6"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:text-foreground"
                  aria-label="Телеграм"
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
