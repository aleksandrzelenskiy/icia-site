"use client";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileCheck2,
  Hammer,
  MapPinned,
  Menu,
  Moon,
  Network,
  ShieldCheck,
  Sun,
  Users2,
  Workflow,
  X
} from "lucide-react";
import TelegramIcon from "@mui/icons-material/Telegram";
import Tooltip from "@mui/material/Tooltip";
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
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } }
};

const navLinks = [
  { href: "/#association", label: "Ассоциация" },
  { href: "/#standards", label: "Стандарты" },
  { href: "/#platform", label: "Платформа" },
  { href: "/#audiences", label: "Участникам" },
  { href: "/#pilot", label: "Пилот" },
  { href: "/#contact", label: "Контакты" }
];

const heroStats = [
  "Профессиональное сообщество участников рынка сотовой инфраструктуры",
  "Единые правила качества, безопасности, отчетности и приемки",
  "Рабочая цифровая среда WS ICIA для проектов и объектов связи"
];

const problems = [
  "Разрозненные коммуникации",
  "Непрозрачная приемка",
  "Потеря документов и фотоотчетов",
  "Сложность контроля качества",
  "Сложность контроля безопасности",
  "Отсутствие подтвержденной истории работ",
  "Разные требования от проекта к проекту"
];

const pillars = [
  {
    title: "Ассоциация участников рынка",
    text: "Профессиональное сообщество организаций и специалистов, работающих в сфере строительства, модернизации и обслуживания объектов сотовой связи.",
    icon: Users2
  },
  {
    title: "Стандарты качества и безопасности",
    text: "Единые правила постановки задач, фотоотчетности, приемки, работы с замечаниями и соблюдения базовых требований безопасности.",
    icon: ShieldCheck
  },
  {
    title: "Цифровая платформа WS ICIA",
    text: "Операционная среда для управления проектами, объектами, задачами, исполнителями, документами, оборудованием и отчетностью.",
    icon: Workflow
  },
  {
    title: "Репутация и подтвержденный опыт",
    text: "Профессиональные профили участников, история выполненных задач, результаты приемки и развитие квалификационных уровней внутри ассоциации.",
    icon: FileCheck2
  }
];

const orgBenefits = [
  "Единое рабочее пространство для проектов и задач",
  "Назначение исполнителей и контроль сроков",
  "Стандартизированная приемка",
  "История замечаний и доработок",
  "Учет оборудования и документов",
  "Понятная отчетность",
  "Снижение хаоса в чатах и таблицах",
  "Повышение доверия со стороны заказчиков",
  "Поддержка ассоциации и участие в профессиональном сообществе"
];

const specialistBenefits = [
  "Понятные задачи и требования до начала работ",
  "Прозрачная приемка",
  "Единые стандарты фотоотчетности",
  "Профессиональный профиль участника",
  "История выполненных задач",
  "Подтверждение опыта делом",
  "Развитие квалификационного уровня внутри ассоциации",
  "Поддержка сообщества",
  "Более понятное взаимодействие с организациями"
];

const standards = [
  "Стандарт карточки объекта и задачи",
  "Стандарт постановки задачи",
  "Стандарт фотоотчета",
  "Стандарт приемки работ",
  "Стандарт работы с замечаниями",
  "Стандарт документооборота",
  "Стандарт учета оборудования",
  "Базовый safety checklist",
  "Стандарт профиля участника",
  "Стандарт подтверждения опыта"
];

const platformModules = [
  "Организации и участники",
  "Проекты и объекты связи",
  "Базовые станции и адресные объекты",
  "Задачи и назначение исполнителей",
  "Фотоотчеты и документы",
  "Замечания и приемка",
  "Оборудование и логистика",
  "Роли и доступы",
  "История работ и коммуникаций",
  "Аналитика и контроль выполнения"
];

const safetyPoints = [
  "Базовые safety checklist перед выходом на объект",
  "Фиксация требований до начала работ",
  "Подтверждение инструктажей и документов там, где это применимо",
  "Фотофиксация критичных этапов",
  "История замечаний и повторной приемки",
  "Разбор типовых ошибок внутри сообщества"
];

const communityPoints = [
  "Обмен практическим опытом",
  "Обсуждение типовых ошибок",
  "Развитие стандартов вместе с участниками",
  "База знаний",
  "Профессиональная репутация",
  "Поддержка новых участников",
  "Формирование более зрелой отраслевой культуры"
];

const joinSteps = [
  "Подать заявку",
  "Указать роль: организация, исполнитель, проектировщик, монтажная бригада, партнер или заказчик",
  "Пройти первичную верификацию",
  "Создать профиль организации или специалиста",
  "Подключиться к платформе WS ICIA",
  "Работать по стандартам ICIA",
  "Развивать профессиональную репутацию и историю выполненных работ"
];

const pricingPlans = [
  {
    title: "Free",
    description: "Для знакомства с платформой и базового участия.",
    features: [
      "Подача заявки и стартовый профиль участника",
      "Базовое знакомство с рабочей средой",
      "Подходит для первого входа в пилотный контур"
    ]
  },
  {
    title: "Pro",
    description: "Для активных участников, специалистов и небольших команд.",
    features: [
      "Работа по задачам и объектам",
      "Фотоотчеты, документы и история приемки",
      "Развитие профиля и подтвержденного опыта"
    ]
  },
  {
    title: "Premium",
    description: "Для организаций, которые управляют проектами, исполнителями, документами, оборудованием и приемкой.",
    features: [
      "Управление проектами и региональными командами",
      "Назначение исполнителей и контроль замечаний",
      "Документы, оборудование и внутренняя отчетность"
    ]
  },
  {
    title: "Enterprise",
    description: "Для крупных организаций, операторов, инфраструктурных компаний и комплексных внедрений.",
    features: [
      "Расширенные роли и контроль доступа",
      "Пилот и внедрение под сложный контур",
      "Индивидуальные условия подключения"
    ]
  }
];

const roleOptions = [
  "Организация / региональный подрядчик",
  "Исполнитель / специалист",
  "Проектировщик",
  "Монтажная бригада",
  "Потенциальный заказчик",
  "Партнер",
  "Другое"
];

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

const preventImageContextMenu = (event: React.MouseEvent) => {
  event.preventDefault();
};

const preventImageDragStart = (event: React.DragEvent) => {
  event.preventDefault();
};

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
  const lat = 43 + ((seed * 17) % 26);
  const lon = 30 + ((seed * 29) % 125);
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
      // Fallback below.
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
                  const geocodeResult = await ymaps.geocode(query, { results: 1 });
                  const first = geocodeResult.geoObjects.get(0);
                  const coords = first?.geometry?.getCoordinates?.();
                  if (!Array.isArray(coords) || coords.length !== 2) continue;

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
                // Fallback below.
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
                balloonContent: `${marker.label}: ${marker.count} участников`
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
        await fitMapToRussia(mapInstance, ymaps);
        mapInstanceRef.current = mapInstance;
      });
    };

    const existingScript = document.getElementById("yandex-maps-script") as HTMLScriptElement | null;
    if (!(window as any).ymaps && !existingScript) {
      const yandexMapsApiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_APIKEY;
      const script = document.createElement("script");
      script.id = "yandex-maps-script";
      script.src = `https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey=${yandexMapsApiKey ?? ""}`;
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
      if (active) setIsPseudoFullscreen(false);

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

function SectionHeading({
  eyebrow,
  title,
  description,
  center = false
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mutedForeground">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-mutedForeground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function Home() {
  const headerRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const platformRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"]
  });
  const { scrollYProgress: platformProgress } = useScroll({
    target: platformRef,
    offset: ["start end", "end start"]
  });
  const heroBgY = useSpring(useTransform(heroProgress, [0, 1], ["-16%", "18%"]), {
    stiffness: 90,
    damping: 24,
    mass: 0.55
  });
  const platformMainY = useSpring(useTransform(platformProgress, [0, 1], [48, -48]), {
    stiffness: 90,
    damping: 26,
    mass: 0.45
  });
  const platformOverlayTopY = useSpring(useTransform(platformProgress, [0, 1], [72, -72]), {
    stiffness: 90,
    damping: 26,
    mass: 0.45
  });
  const platformOverlayBottomY = useSpring(useTransform(platformProgress, [0, 1], [-60, 60]), {
    stiffness: 90,
    damping: 26,
    mass: 0.45
  });
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    companyStatus: "",
    region: "",
    role: roleOptions[0],
    contact: "",
    message: "",
    consent: false
  });
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setDocumentTheme = (nextTheme: "dark" | "light") => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(nextTheme);
  };

  useEffect(() => {
    const savedTheme =
      typeof window !== "undefined" ? window.localStorage.getItem("icia-theme") : null;
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      setDocumentTheme(savedTheme);
    } else {
      setDocumentTheme("dark");
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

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
    if (typeof window === "undefined") return;

    const syncAnchorOffset = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      document.documentElement.style.setProperty("--appbar-height", `${headerHeight}px`);
      document.documentElement.style.setProperty("--anchor-offset", `${headerHeight + 12}px`);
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
      setMenuOpen(false);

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

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    setDocumentTheme(nextTheme);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("icia-theme", nextTheme);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors: Record<string, string> = {};
    if (!formState.name.trim()) nextErrors.name = "Введите имя";
    if (!formState.companyStatus.trim()) nextErrors.companyStatus = "Укажите компанию или статус";
    if (!formState.region.trim()) nextErrors.region = "Укажите регион";
    if (!formState.contact.trim()) nextErrors.contact = "Укажите телефон или email";
    if (!formState.message.trim()) nextErrors.message = "Добавьте комментарий";
    if (!formState.consent) nextErrors.consent = "Нужно согласие на обработку данных";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formState, company })
      });

      if (!response.ok) {
        let errorMessage = "Не удалось отправить сообщение. Попробуйте позже.";
        try {
          const payload = await response.json();
          if (payload?.error) errorMessage = payload.error;
        } catch {
          // Ignore invalid JSON.
        }
        setErrors({ form: errorMessage });
        return;
      }

      setSubmitted(true);
      setFormState({
        name: "",
        companyStatus: "",
        region: "",
        role: roleOptions[0],
        contact: "",
        message: "",
        consent: false
      });
      setCompany("");
      setErrors({});
    } catch {
      setErrors({ form: "Не удалось отправить сообщение. Попробуйте позже." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Head>
        <title>
          ICIA — ассоциация инсталляторов сотовой связи и операционная платформа для телеком-проектов
        </title>
        <meta
          name="description"
          content="Профессиональная ассоциация организаций, проектировщиков, монтажников и инженеров в сфере строительства, модернизации и обслуживания объектов сотовой связи. Единые стандарты качества и безопасности, прозрачная приемка, поддержка сообщества и цифровая платформа WS ICIA для управления проектами, задачами, документами, оборудованием и фотоотчетами."
        />
        <meta
          property="og:title"
          content="ICIA — ассоциация инсталляторов сотовой связи и операционная платформа для телеком-проектов"
        />
        <meta
          property="og:description"
          content="Профессиональная ассоциация организаций, проектировщиков, монтажников и инженеров. Единые стандарты качества и безопасности, прозрачная приемка и цифровая платформа WS ICIA."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/hero-parallax.jpg" />
      </Head>

      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-40 border-b border-[var(--appbar-border)] bg-[var(--appbar-bg)] shadow-[var(--appbar-shadow)] backdrop-blur"
      >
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

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[var(--appbar-text)]/80 min-[980px]:flex">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-foreground">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={toggleTheme} aria-label="Сменить тему">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button asChild variant="outline" className="hidden min-[980px]:inline-flex">
              <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer">
                Войти в WS ICIA
              </a>
            </Button>
            <Button
              variant="ghost"
              className="min-[980px]:hidden"
              aria-label="Открыть меню"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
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
            />
            <motion.div
              className="glass relative z-10 w-full max-w-sm rounded-2xl p-6"
              initial={{ y: -20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -10, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">Меню</p>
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
                {navLinks.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
                <Link href="/manifesto" onClick={() => setMenuOpen(false)}>
                  Манифест
                </Link>
              </div>
              <div className="mt-6">
                <Button asChild size="lg" className="w-full">
                  <a href="/#contact" onClick={() => setMenuOpen(false)}>
                    Стать участником ICIA
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <motion.section
          id="hero"
          ref={heroRef}
          className="relative overflow-hidden px-6 pb-24 pt-32 sm:pb-28 sm:pt-36"
          initial="hidden"
          animate="show"
          variants={stagger}
        >
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{ y: heroBgY, willChange: "transform" }}
          >
            <Image
              src="/hero-parallax.jpg"
              alt=""
              fill
              className="object-cover"
              priority
              draggable={false}
              onContextMenu={preventImageContextMenu}
              onDragStart={preventImageDragStart}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_40%),linear-gradient(180deg,rgba(7,10,18,0.3),rgba(7,10,18,0.82))]" />
          </motion.div>

          <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <motion.div className="max-w-3xl" variants={fadeUp}>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-200/90">
                Ассоциация. Стандарты. Рабочая среда.
              </p>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                ICIA — ассоциация инсталляторов сотовой связи
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
                Профессиональное сообщество организаций, проектировщиков, монтажников и инженеров,
                работающих по единым стандартам качества, безопасности, отчетности и приемки.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                WS ICIA — цифровая операционная платформа ассоциации для управления проектами,
                объектами, задачами, исполнителями, документами, оборудованием, фотоотчетами и приемкой.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="xl">
                  <a href="/#contact">
                    Стать участником ICIA
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="xl" variant="outline">
                  <a href="/#pilot">Запросить пилот для организации</a>
                </Button>
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm font-semibold text-slate-200 sm:flex-row sm:items-center">
                <Link href="/manifesto" className="inline-flex items-center gap-2 hover:text-white">
                  Читать манифест
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <a href="/#platform" className="inline-flex items-center gap-2 hover:text-white">
                  Посмотреть возможности платформы
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <motion.div className="glass rounded-[28px] p-6 sm:p-8" variants={fadeUp}>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mutedForeground">
                В центре концепции
              </p>
              <div className="mt-6 space-y-4">
                {heroStats.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                    <p className="text-sm leading-7 text-foreground">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-sky-400/20 bg-sky-500/10 px-4 py-4 text-sm leading-7 text-slate-200">
                ICIA не выглядит как обычный сервис. Сначала идет ассоциация и профессиональные правила
                взаимодействия, затем рабочий инструмент WS ICIA, который помогает этим правилам следовать.
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="association"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Зачем нужна ICIA"
              title="Рынку нужна общая профессиональная среда, а не еще один набор чатов и таблиц"
              description="Работы на объектах сотовой связи часто распределены между региональными организациями, проектировщиками, монтажниками, инженерами, логистами и координаторами. Когда требования к отчетности и приемке меняются от проекта к проекту, а документы и фотоотчеты теряются в разрозненных каналах, страдают сроки, качество, безопасность и доверие между участниками."
            />
          </motion.div>

          <motion.div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4" variants={stagger}>
            {problems.map((item) => (
              <motion.div
                key={item}
                className="glass rounded-3xl p-6"
                variants={fadeUp}
              >
                <p className="text-lg font-semibold">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="about"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Что объединяет ICIA"
              title="Четыре опоры ассоциации"
              description="ICIA создается, чтобы объединить участников рынка вокруг единых стандартов, безопасных процессов и общей цифровой среды."
            />
          </motion.div>

          <motion.div className="mt-12 grid gap-6 lg:grid-cols-2" variants={stagger}>
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} className="glass rounded-[30px] p-7" variants={fadeUp}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-base leading-8 text-mutedForeground">{item.text}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.section>

        <motion.section
          id="audiences"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Для кого"
              title="ICIA помогает и организациям, и исполнителям работать в более зрелой системе"
            />
          </motion.div>

          <div className="mt-12 grid gap-8 xl:grid-cols-2">
            <motion.div className="glass rounded-[32px] p-8" variants={fadeUp}>
              <div className="flex items-center gap-3">
                <BriefcaseBusiness className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-semibold">Для региональных организаций</h3>
              </div>
              <p className="mt-5 text-base leading-8 text-mutedForeground">
                Компании, ИП и малые подрядчики получают более зрелый и прозрачный процесс
                управления проектами: от взаимодействия с заказчиками и логистики до назначения
                проектировщиков, монтажников, приемки и закрытия замечаний.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {orgBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-black/5 px-4 py-3 dark:bg-white/5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm leading-6">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild size="lg">
                  <a href="/#pilot">Запросить пилот для организации</a>
                </Button>
              </div>
            </motion.div>

            <motion.div className="glass rounded-[32px] p-8" variants={fadeUp}>
              <div className="flex items-center gap-3">
                <Hammer className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-semibold">Для исполнителей</h3>
              </div>
              <p className="mt-5 text-base leading-8 text-mutedForeground">
                Проектировщики, монтажники, инженеры, бригады, ИП и самозанятые специалисты получают
                понятные требования к задачам, прозрачную приемку и возможность накапливать
                подтвержденный опыт внутри профессиональной среды.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {specialistBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-black/5 px-4 py-3 dark:bg-white/5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm leading-6">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild size="lg">
                  <a href="/#contact">Стать участником ICIA</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="manifesto-preview"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div className="glass rounded-[34px] p-8 sm:p-10" variants={fadeUp}>
            <SectionHeading
              eyebrow="Манифест ICIA"
              title="Профессиональная среда для тех, кто работает на объектах сотовой связи"
              description="ICIA объединяет организации и специалистов, которые строят, модернизируют и обслуживают объекты сотовой связи. Мы создаем профессиональное сообщество с едиными стандартами качества, безопасности, отчетности и приемки. В центре этой среды — цифровая платформа WS ICIA, где проекты, задачи, исполнители, документы, оборудование и фотоотчеты собираются в единый управляемый процесс."
            />
            <p className="mt-6 max-w-4xl text-base leading-8 text-mutedForeground">
              ICIA — это не биржа случайных исполнителей и не инструмент демпинга. Это ассоциация
              для тех, кто хочет работать по понятным правилам, подтверждать опыт делом, развивать
              профессиональную репутацию и опираться на поддержку отраслевого сообщества.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/manifesto">Читать манифест</Link>
              </Button>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="standards"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Стандарты ICIA"
              title="Единые правила, которые делают работу понятнее, безопаснее и качественнее"
              description="Стандарты ICIA помогают организациям и исполнителям снижать количество ошибок, повышать безопасность и укреплять доверие между всеми участниками проекта."
            />
          </motion.div>

          <motion.div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3" variants={stagger}>
            {standards.map((item) => (
              <motion.div key={item} className="glass rounded-3xl p-6" variants={fadeUp}>
                <div className="flex items-start gap-3">
                  <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-base font-semibold leading-7">{item}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="mt-8 rounded-[28px] border border-amber-500/25 bg-amber-500/10 p-6 text-sm leading-7 text-mutedForeground" variants={fadeUp}>
            Стандарты ICIA не заменяют обязательные требования законодательства, охраны труда,
            договоров, государственных разрешений или СРО там, где они применимы. Они дополняют
            эти требования и помогают участникам работать по единым правилам внутри ассоциации.
          </motion.div>
        </motion.section>

        <motion.section
          id="platform"
          ref={platformRef}
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="WS ICIA"
              title="Цифровое ядро ассоциации"
              description="WS ICIA — это рабочая среда, где участники ассоциации управляют проектами, объектами, задачами, исполнителями, оборудованием, документами, фотоотчетами, замечаниями и приемкой."
            />
          </motion.div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <motion.div className="space-y-4" variants={fadeUp}>
              {platformModules.map((item) => (
                <div key={item} className="glass flex items-start gap-3 rounded-2xl px-5 py-4">
                  <Network className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-7">{item}</p>
                </div>
              ))}
              <p className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm leading-7 text-mutedForeground">
                Платформа не заменяет профессиональное управление, а делает его прозрачным,
                структурированным и масштабируемым.
              </p>
            </motion.div>

            <motion.div className="relative min-h-[420px]" variants={fadeUp}>
              <motion.div
                className="glass absolute inset-x-8 top-8 overflow-hidden rounded-[30px] p-3 shadow-2xl"
                style={{ y: platformMainY }}
              >
                <Image
                  src="/mockups/contractor-desktop-main.png"
                  alt="WS ICIA для организаций"
                  width={1600}
                  height={1000}
                  className="h-auto w-full rounded-[22px] object-cover"
                  draggable={false}
                  onContextMenu={preventImageContextMenu}
                  onDragStart={preventImageDragStart}
                />
              </motion.div>
              <motion.div
                className="glass absolute right-0 top-0 w-[42%] overflow-hidden rounded-[26px] p-2 shadow-2xl"
                style={{ y: platformOverlayTopY }}
              >
                <Image
                  src="/mockups/contractor-desktop-side-1.png"
                  alt="Фотоотчеты и приемка"
                  width={900}
                  height={1100}
                  className="h-auto w-full rounded-[18px] object-cover"
                  draggable={false}
                  onContextMenu={preventImageContextMenu}
                  onDragStart={preventImageDragStart}
                />
              </motion.div>
              <motion.div
                className="glass absolute bottom-0 left-0 w-[36%] overflow-hidden rounded-[26px] p-2 shadow-2xl"
                style={{ y: platformOverlayBottomY }}
              >
                <Image
                  src="/mockups/specialist-mobile-main.png"
                  alt="WS ICIA для исполнителей"
                  width={700}
                  height={1400}
                  className="h-auto w-full rounded-[18px] object-cover"
                  draggable={false}
                  onContextMenu={preventImageContextMenu}
                  onDragStart={preventImageDragStart}
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="safety"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Безопасность работ"
              title="Безопасность работ — не формальность, а часть профессионального процесса"
              description="Работы на объектах связи требуют внимательного отношения к безопасности. ICIA развивает культуру, в которой безопасность встроена в постановку задачи, подготовку к работам, выполнение, фотофиксацию и приемку."
            />
          </motion.div>

          <motion.div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3" variants={stagger}>
            {safetyPoints.map((item) => (
              <motion.div key={item} className="glass rounded-3xl p-6" variants={fadeUp}>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-7">{item}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="community"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Поддержка сообщества"
              title="ICIA — это не только платформа и стандарты"
              description="Это сообщество участников, которые могут обмениваться опытом, обсуждать типовые проблемы, формировать практические рекомендации, развивать квалификацию и поддерживать друг друга в сложных ситуациях."
            />
          </motion.div>

          <motion.div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3" variants={stagger}>
            {communityPoints.map((item) => (
              <motion.div key={item} className="glass rounded-3xl p-6" variants={fadeUp}>
                <div className="flex items-start gap-3">
                  <Users2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-7">{item}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="geography"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="География"
              title="Пилотное сообщество формируется в разных регионах"
              description="ICIA объединяет участников рынка сотовой инфраструктуры из разных регионов. Карта показывает текущую географию подключений и помогает наглядно показать, что ассоциация растет как распределенная профессиональная сеть."
            />
          </motion.div>
          <motion.div className="mt-10" variants={fadeUp}>
            <YandexMap />
          </motion.div>
        </motion.section>

        <motion.section
          id="join"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Как присоединиться"
              title="Понятный путь для организаций и специалистов"
            />
          </motion.div>

          <motion.div className="mt-12 grid gap-4 lg:grid-cols-2" variants={stagger}>
            {joinSteps.map((item, index) => (
              <motion.div key={item} className="glass rounded-3xl p-6" variants={fadeUp}>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-sm font-semibold text-primary">
                    {index + 1}
                  </div>
                  <p className="text-base leading-7">{item}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div className="mt-8" variants={fadeUp}>
            <Button asChild size="lg">
              <a href="/#contact">Стать участником ICIA</a>
            </Button>
          </motion.div>
        </motion.section>

        <motion.section
          id="pilot"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div className="glass rounded-[34px] p-8 sm:p-10" variants={fadeUp}>
            <SectionHeading
              eyebrow="Пилотная программа"
              title="Первые участники помогают собрать рабочие стандарты отрасли"
              description="Мы ищем организации и специалистов, которые хотят вместе сформировать практические правила работы и протестировать платформу WS ICIA на реальных проектах. Пилотный формат подходит тем, кто уже работает в сфере строительства, модернизации или обслуживания объектов сотовой связи и хочет упорядочить процессы, повысить прозрачность приемки и стать частью профессионального сообщества."
            />
            <div className="mt-8">
              <Button asChild size="lg">
                <a href="/#contact">Подать заявку на пилот</a>
              </Button>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="pricing"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="Тарифы"
              title="Доступ к инструментам WS ICIA подбирается под роль и масштаб работы"
              description="Участие в ассоциации и использование платформы могут отличаться для организаций, исполнителей и пилотных участников. Для первых участников пилотной программы могут действовать специальные условия."
            />
          </motion.div>

          <motion.div className="mt-12 grid gap-6 xl:grid-cols-4" variants={stagger}>
            {pricingPlans.map((plan) => (
              <motion.div key={plan.title} className="glass rounded-[30px] p-6" variants={fadeUp}>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mutedForeground">
                  {plan.title}
                </p>
                <h3 className="mt-4 text-2xl font-semibold">{plan.title}</h3>
                <p className="mt-3 min-h-[84px] text-sm leading-7 text-mutedForeground">
                  {plan.description}
                </p>
                <ul className="mt-5 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm leading-6">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="final-cta"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div className="glass rounded-[36px] p-8 sm:p-10" variants={fadeUp}>
            <SectionHeading
              eyebrow="Присоединение"
              title="Присоединяйтесь к формированию профессионального стандарта отрасли"
              description="ICIA открыта для организаций, проектировщиков, монтажников, инженеров и специалистов, которые хотят работать по понятным правилам, развивать качество и безопасность работ, подтверждать опыт и быть частью профессионального сообщества."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="/#contact">Стать участником ICIA</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="/#pilot">Запросить пилот</a>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/manifesto">Читать манифест</Link>
              </Button>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="contact"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]" variants={fadeUp}>
            <div>
              <SectionHeading
                eyebrow="Заявка"
                title="Стать участником ICIA или запросить пилотное подключение"
                description="Заполните форму, чтобы обсудить участие в ассоциации, подключение организации или пилотное использование WS ICIA."
              />
              <div className="mt-8 space-y-4">
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <MapPinned className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm leading-7">
                      Для организаций: разберем текущий процесс, состав работ, требования к приемке и
                      формат пилотного запуска.
                    </p>
                  </div>
                </div>
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <Users2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm leading-7">
                      Для специалистов: определим роль, формат участия, требования к профилю и шаги
                      первичной верификации.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <motion.form
              id="join-form"
              onSubmit={handleSubmit}
              className="glass grid gap-5 rounded-[32px] p-8"
              variants={fadeUp}
            >
              <div
                className="sr-only"
                style={{ position: "absolute", left: "-9999px" }}
                aria-hidden="true"
              >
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

              <div className="grid gap-5 md:grid-cols-2">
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
                  {errors.name ? <p className="text-xs text-red-300">{errors.name}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyStatus">Компания / статус</Label>
                  <Input
                    id="companyStatus"
                    value={formState.companyStatus}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, companyStatus: event.target.value }))
                    }
                    placeholder="ООО, ИП, самозанятый, бригада"
                  />
                  {errors.companyStatus ? (
                    <p className="text-xs text-red-300">{errors.companyStatus}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="region">Регион</Label>
                  <Input
                    id="region"
                    value={formState.region}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, region: event.target.value }))
                    }
                    placeholder="Иркутская область"
                  />
                  {errors.region ? <p className="text-xs text-red-300">{errors.region}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactValue">Телефон или email</Label>
                  <Input
                    id="contactValue"
                    value={formState.contact}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, contact: event.target.value }))
                    }
                    placeholder="+7 900 000-00-00 или name@company.ru"
                  />
                  {errors.contact ? <p className="text-xs text-red-300">{errors.contact}</p> : null}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Роль</Label>
                <select
                  id="role"
                  value={formState.role}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, role: event.target.value }))
                  }
                  className="flex h-11 w-full rounded-2xl border border-border bg-white/60 px-4 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring dark:bg-transparent"
                >
                  {roleOptions.map((role) => (
                    <option key={role} value={role} className="text-slate-900">
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Комментарий</Label>
                <Textarea
                  id="message"
                  value={formState.message}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, message: event.target.value }))
                  }
                  placeholder="Расскажите о вашей роли, задачах или интересе к пилоту"
                />
                {errors.message ? <p className="text-xs text-red-300">{errors.message}</p> : null}
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-mutedForeground">
                <input
                  type="checkbox"
                  checked={formState.consent}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, consent: event.target.checked }))
                  }
                  className="mt-1 h-4 w-4 rounded border border-border"
                />
                <span>Согласен на обработку данных для связи по заявке.</span>
              </label>
              {errors.consent ? <p className="text-xs text-red-300">{errors.consent}</p> : null}

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Отправка..." : "Стать участником ICIA"}
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() =>
                    setFormState((prev) => ({
                      ...prev,
                      message:
                        prev.message || "Интересует пилотное подключение организации к WS ICIA."
                    }))
                  }
                >
                  Запросить пилот для организации
                </Button>
              </div>

              {errors.form ? <p className="text-sm text-red-300">{errors.form}</p> : null}
              {submitted ? (
                <Alert className="border-primary/40">
                  <AlertTitle>Спасибо.</AlertTitle>
                  <AlertDescription>
                    Заявка получена. Команда ICIA свяжется с вами для обсуждения участия или
                    пилотного подключения.
                  </AlertDescription>
                </Alert>
              ) : null}
            </motion.form>
          </motion.div>
        </motion.section>
      </main>

      <footer className="border-t border-black/5 bg-white/70 dark:border-white/10 dark:bg-[#0b1224]">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">ICIA</p>
            <p className="text-sm leading-7 text-mutedForeground">
              Профессиональная ассоциация участников рынка строительства, модернизации и
              обслуживания объектов сотовой связи.
            </p>
            <p className="text-xs leading-6 text-mutedForeground">
              ICIA не заменяет обязательные требования законодательства, договорные обязательства,
              государственные разрешения, СРО-допуски, требования охраны труда или иные обязательные
              процедуры там, где они применимы. Ассоциация развивает профессиональные стандарты
              взаимодействия и цифровые инструменты для участников отрасли.
            </p>
          </div>

          <div className="space-y-2 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Навигация</p>
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="block hover:text-foreground">
                {item.label}
              </a>
            ))}
            <Link href="/manifesto" className="block hover:text-foreground">
              Манифест
            </Link>
            <a href="/#pricing" className="block hover:text-foreground">
              Тарифы
            </a>
          </div>

          <div className="space-y-4 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Контакты и ссылки</p>
            <a href="/#contact" className="block hover:text-foreground">
              Подать заявку
            </a>
            <a href="https://ws.icia.pro/" target="_blank" rel="noreferrer" className="block hover:text-foreground">
              Войти в WS ICIA
            </a>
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
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
