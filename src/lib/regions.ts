export type RegionOption = {
  code: string;
  label: string;
};
export type RegionCoords = [number, number];

const NUMERIC_REGION_DATA: ReadonlyArray<RegionOption> = [
  { code: "01", label: "Республика Адыгея (Адыгея)" },
  { code: "02", label: "Республика Башкортостан" },
  { code: "03", label: "Республика Бурятия" },
  { code: "04", label: "Республика Алтай" },
  { code: "05", label: "Республика Дагестан" },
  { code: "06", label: "Республика Ингушетия" },
  { code: "07", label: "Кабардино-Балкарская Республика" },
  { code: "08", label: "Республика Калмыкия" },
  { code: "09", label: "Карачаево-Черкесская Республика" },
  { code: "10", label: "Республика Карелия" },
  { code: "11", label: "Республика Коми" },
  { code: "12", label: "Республика Марий Эл" },
  { code: "13", label: "Республика Мордовия" },
  { code: "14", label: "Республика Саха (Якутия)" },
  { code: "15", label: "Республика Северная Осетия - Алания" },
  { code: "16", label: "Республика Татарстан (Татарстан)" },
  { code: "17", label: "Республика Тыва" },
  { code: "18", label: "Удмуртская Республика" },
  { code: "19", label: "Республика Хакасия" },
  { code: "20", label: "Чеченская Республика" },
  { code: "21", label: "Чувашская Республика - Чувашия" },
  { code: "22", label: "Алтайский край" },
  { code: "23", label: "Краснодарский край" },
  { code: "24", label: "Красноярский край" },
  { code: "25", label: "Приморский край" },
  { code: "26", label: "Ставропольский край" },
  { code: "27", label: "Хабаровский край" },
  { code: "28", label: "Амурская область" },
  { code: "29", label: "Архангельская область" },
  { code: "30", label: "Астраханская область" },
  { code: "31", label: "Белгородская область" },
  { code: "32", label: "Брянская область" },
  { code: "33", label: "Владимирская область" },
  { code: "34", label: "Волгоградская область" },
  { code: "35", label: "Вологодская область" },
  { code: "36", label: "Воронежская область" },
  { code: "37", label: "Ивановская область" },
  { code: "38", label: "Иркутская область" },
  { code: "39", label: "Калининградская область" },
  { code: "40", label: "Калужская область" },
  { code: "41", label: "Камчатский край" },
  { code: "42", label: "Кемеровская область" },
  { code: "43", label: "Кировская область" },
  { code: "44", label: "Костромская область" },
  { code: "45", label: "Курганская область" },
  { code: "46", label: "Курская область" },
  { code: "47", label: "Ленинградская область" },
  { code: "48", label: "Липецкая область" },
  { code: "49", label: "Магаданская область" },
  { code: "50", label: "Московская область" },
  { code: "51", label: "Мурманская область" },
  { code: "52", label: "Нижегородская область" },
  { code: "53", label: "Новгородская область" },
  { code: "54", label: "Новосибирская область" },
  { code: "55", label: "Омская область" },
  { code: "56", label: "Оренбургская область" },
  { code: "57", label: "Орловская область" },
  { code: "58", label: "Пензенская область" },
  { code: "59", label: "Пермский край" },
  { code: "60", label: "Псковская область" },
  { code: "61", label: "Ростовская область" },
  { code: "62", label: "Рязанская область" },
  { code: "63", label: "Самарская область" },
  { code: "64", label: "Саратовская область" },
  { code: "65", label: "Сахалинская область" },
  { code: "66", label: "Свердловская область" },
  { code: "67", label: "Смоленская область" },
  { code: "68", label: "Тамбовская область" },
  { code: "69", label: "Тверская область" },
  { code: "70", label: "Томская область" },
  { code: "71", label: "Тульская область" },
  { code: "72", label: "Тюменская область" },
  { code: "73", label: "Ульяновская область" },
  { code: "74", label: "Челябинская область" },
  { code: "75", label: "Забайкальский край" },
  { code: "76", label: "Ярославская область" },
  { code: "77", label: "г. Москва" },
  { code: "78", label: "Санкт-Петербург" },
  { code: "79", label: "Еврейская автономная область" },
  { code: "83", label: "Ненецкий автономный округ" },
  { code: "86", label: "Ханты-Мансийский автономный округ - Югра" },
  { code: "87", label: "Чукотский автономный округ" },
  { code: "89", label: "Ямало-Ненецкий автономный округ" },
  { code: "99", label: "Иные территории, включая город и космодром Байконур" }
] as const;

const REGION_MAP = new Map(NUMERIC_REGION_DATA.map((item) => [item.code, item]));
const REGION_LABELS_EN_BY_CODE = new Map<string, string>([
  ["01", "Republic of Adygea"],
  ["02", "Republic of Bashkortostan"],
  ["03", "Republic of Buryatia"],
  ["04", "Altai Republic"],
  ["05", "Republic of Dagestan"],
  ["06", "Republic of Ingushetia"],
  ["07", "Kabardino-Balkarian Republic"],
  ["08", "Republic of Kalmykia"],
  ["09", "Karachay-Cherkess Republic"],
  ["10", "Republic of Karelia"],
  ["11", "Komi Republic"],
  ["12", "Mari El Republic"],
  ["13", "Republic of Mordovia"],
  ["14", "Sakha Republic (Yakutia)"],
  ["15", "Republic of North Ossetia - Alania"],
  ["16", "Republic of Tatarstan"],
  ["17", "Tuva Republic"],
  ["18", "Udmurt Republic"],
  ["19", "Republic of Khakassia"],
  ["20", "Chechen Republic"],
  ["21", "Chuvash Republic"],
  ["22", "Altai Krai"],
  ["23", "Krasnodar Krai"],
  ["24", "Krasnoyarsk Krai"],
  ["25", "Primorsky Krai"],
  ["26", "Stavropol Krai"],
  ["27", "Khabarovsk Krai"],
  ["28", "Amur Oblast"],
  ["29", "Arkhangelsk Oblast"],
  ["30", "Astrakhan Oblast"],
  ["31", "Belgorod Oblast"],
  ["32", "Bryansk Oblast"],
  ["33", "Vladimir Oblast"],
  ["34", "Volgograd Oblast"],
  ["35", "Vologda Oblast"],
  ["36", "Voronezh Oblast"],
  ["37", "Ivanovo Oblast"],
  ["38", "Irkutsk Oblast"],
  ["39", "Kaliningrad Oblast"],
  ["40", "Kaluga Oblast"],
  ["41", "Kamchatka Krai"],
  ["42", "Kemerovo Oblast"],
  ["43", "Kirov Oblast"],
  ["44", "Kostroma Oblast"],
  ["45", "Kurgan Oblast"],
  ["46", "Kursk Oblast"],
  ["47", "Leningrad Oblast"],
  ["48", "Lipetsk Oblast"],
  ["49", "Magadan Oblast"],
  ["50", "Moscow Oblast"],
  ["51", "Murmansk Oblast"],
  ["52", "Nizhny Novgorod Oblast"],
  ["53", "Novgorod Oblast"],
  ["54", "Novosibirsk Oblast"],
  ["55", "Omsk Oblast"],
  ["56", "Orenburg Oblast"],
  ["57", "Oryol Oblast"],
  ["58", "Penza Oblast"],
  ["59", "Perm Krai"],
  ["60", "Pskov Oblast"],
  ["61", "Rostov Oblast"],
  ["62", "Ryazan Oblast"],
  ["63", "Samara Oblast"],
  ["64", "Saratov Oblast"],
  ["65", "Sakhalin Oblast"],
  ["66", "Sverdlovsk Oblast"],
  ["67", "Smolensk Oblast"],
  ["68", "Tambov Oblast"],
  ["69", "Tver Oblast"],
  ["70", "Tomsk Oblast"],
  ["71", "Tula Oblast"],
  ["72", "Tyumen Oblast"],
  ["73", "Ulyanovsk Oblast"],
  ["74", "Chelyabinsk Oblast"],
  ["75", "Zabaykalsky Krai"],
  ["76", "Yaroslavl Oblast"],
  ["77", "Moscow"],
  ["78", "Saint Petersburg"],
  ["79", "Jewish Autonomous Oblast"],
  ["83", "Nenets Autonomous Okrug"],
  ["86", "Khanty-Mansi Autonomous Okrug - Yugra"],
  ["87", "Chukotka Autonomous Okrug"],
  ["89", "Yamalo-Nenets Autonomous Okrug"],
  ["99", "Other territories, including Baikonur"]
]);
const REGION_COORDS_BY_CODE = new Map<string, RegionCoords>([
  ["01", [44.6098, 40.1006]], // Майкоп
  ["02", [54.7388, 55.9721]], // Уфа
  ["03", [51.8335, 107.5841]], // Улан-Удэ
  ["04", [51.9581, 85.9603]], // Горно-Алтайск
  ["05", [42.9849, 47.5047]], // Махачкала
  ["06", [43.1667, 44.8167]], // Магас
  ["07", [43.4853, 43.6071]], // Нальчик
  ["08", [46.3083, 44.2708]], // Элиста
  ["09", [44.2269, 42.0467]], // Черкесск
  ["10", [61.7849, 34.3469]], // Петрозаводск
  ["11", [61.6688, 50.8364]], // Сыктывкар
  ["12", [56.6344, 47.8998]], // Йошкар-Ола
  ["13", [54.1838, 45.1749]], // Саранск
  ["14", [62.0355, 129.6755]], // Якутск
  ["15", [43.0246, 44.6819]], // Владикавказ
  ["16", [55.7961, 49.1064]], // Казань
  ["17", [51.7191, 94.4378]], // Кызыл
  ["18", [56.8527, 53.2045]], // Ижевск
  ["19", [53.7209, 91.4424]], // Абакан
  ["20", [43.3178, 45.6986]], // Грозный
  ["21", [56.1439, 47.2489]], // Чебоксары
  ["22", [53.3474, 83.7784]], // Барнаул
  ["23", [45.0355, 38.9753]], // Краснодар
  ["24", [56.0184, 92.8672]], // Красноярск
  ["25", [43.1155, 131.8855]], // Владивосток
  ["26", [45.0428, 41.9734]], // Ставрополь
  ["27", [48.4827, 135.0840]], // Хабаровск
  ["28", [50.2907, 127.5272]], // Благовещенск
  ["29", [64.5399, 40.5158]], // Архангельск
  ["30", [46.3497, 48.0408]], // Астрахань
  ["31", [50.5954, 36.5873]], // Белгород
  ["32", [53.2436, 34.3634]], // Брянск
  ["33", [56.1290, 40.4070]], // Владимир
  ["34", [48.7071, 44.5169]], // Волгоград
  ["35", [59.2205, 39.8915]], // Вологда
  ["36", [51.6593, 39.1969]], // Воронеж
  ["37", [56.9995, 40.9739]], // Иваново
  ["38", [52.2869, 104.3050]], // Иркутск
  ["39", [54.7104, 20.4522]], // Калининград
  ["40", [54.5101, 36.2598]], // Калуга
  ["41", [53.0370, 158.6559]], // Петропавловск-Камчатский
  ["42", [55.3552, 86.0873]], // Кемерово
  ["43", [58.6035, 49.6679]], // Киров
  ["44", [57.7679, 40.9269]], // Кострома
  ["45", [55.4444, 65.3161]], // Курган
  ["46", [51.7304, 36.1926]], // Курск
  ["47", [59.5652, 30.1282]], // Гатчина
  ["48", [52.6102, 39.5947]], // Липецк
  ["49", [59.5682, 150.8085]], // Магадан
  ["50", [55.8319, 37.3294]], // Красногорск (МО)
  ["51", [68.9707, 33.0749]], // Мурманск
  ["52", [56.2965, 43.9361]], // Нижний Новгород
  ["53", [58.5215, 31.2755]], // Великий Новгород
  ["54", [55.0084, 82.9357]], // Новосибирск
  ["55", [54.9893, 73.3682]], // Омск
  ["56", [51.7682, 55.0969]], // Оренбург
  ["57", [52.9651, 36.0785]], // Орёл
  ["58", [53.2007, 45.0046]], // Пенза
  ["59", [58.0105, 56.2502]], // Пермь
  ["60", [57.8193, 28.3318]], // Псков
  ["61", [47.2357, 39.7015]], // Ростов-на-Дону
  ["62", [54.6269, 39.6916]], // Рязань
  ["63", [53.1959, 50.1008]], // Самара
  ["64", [51.5336, 46.0343]], // Саратов
  ["65", [46.9591, 142.7380]], // Южно-Сахалинск
  ["66", [56.8389, 60.6057]], // Екатеринбург
  ["67", [54.7826, 32.0453]], // Смоленск
  ["68", [52.7212, 41.4523]], // Тамбов
  ["69", [56.8587, 35.9176]], // Тверь
  ["70", [56.4846, 84.9476]], // Томск
  ["71", [54.1961, 37.6182]], // Тула
  ["72", [57.1522, 65.5272]], // Тюмень
  ["73", [54.3142, 48.4031]], // Ульяновск
  ["74", [55.1644, 61.4368]], // Челябинск
  ["75", [52.0340, 113.4994]], // Чита
  ["76", [57.6261, 39.8845]], // Ярославль
  ["77", [55.7558, 37.6176]], // Москва
  ["78", [59.9343, 30.3351]], // Санкт-Петербург
  ["79", [48.7946, 132.9218]], // Биробиджан
  ["83", [67.6380, 53.0037]], // Нарьян-Мар
  ["86", [61.0032, 69.0189]], // Ханты-Мансийск
  ["87", [64.7337, 177.5089]], // Анадырь
  ["89", [66.5300, 66.6019]], // Салехард
  ["99", [45.6167, 63.3167]] // Байконур
]);

export const normalizeRegionCode = (value: unknown): string | null => {
  if (typeof value === "number") {
    if (!Number.isFinite(value) || value < 0) return null;
    const normalizedNumber = Math.trunc(value).toString();
    return normalizedNumber.slice(-2).padStart(2, "0");
  }

  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return null;

  const digitsOnly = /^\d+$/.test(raw)
    ? raw
    : /^\d+\.0+$/.test(raw)
      ? raw.split(".")[0]
      : null;
  if (!digitsOnly) return null;

  return digitsOnly.slice(-2).padStart(2, "0");
};

export const getRegionLabelByCode = (code: unknown): string | null => {
  const normalized = normalizeRegionCode(code);
  if (!normalized) return null;
  return REGION_MAP.get(normalized)?.label ?? null;
};

export const getRegionLabelEnByCode = (code: unknown): string | null => {
  const normalized = normalizeRegionCode(code);
  if (!normalized) return null;
  return REGION_LABELS_EN_BY_CODE.get(normalized) ?? null;
};

export const getRegionCoordsByCode = (code: unknown): RegionCoords | null => {
  const normalized = normalizeRegionCode(code);
  if (!normalized) return null;
  return REGION_COORDS_BY_CODE.get(normalized) ?? null;
};
