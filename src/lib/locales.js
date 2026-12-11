// Locale display metadata shared between the root locale-picker page and the
// header's language picker. The set of *available* locales always comes from
// the vendored content (`#lib/server/content.js` locales()) — this module
// only supplies how to label/order codes that content already declared.

/** Human-readable name for each locale code, in its own language where possible. */
export const LOCALE_LABELS = {
	'en-us': 'English - United States',
	'en-gb': 'English - Great Britain',
	'en-gb-oxendict': 'English - Great Britain - Oxford',
	'en-001': 'English',
	'en-150': 'English - Europe',
	'eu-001': 'Euskara',
	'eu-es': 'Euskara - Espainia',
	'fa-001': 'فارسی',
	'fa-ir': 'فارسی - ایران',
	'ga-001': 'Gaeilge',
	'ga-ie': 'Gaeilge - Éire',
	'gd-001': 'Gàidhlig',
	'gd-gb': 'Gàidhlig - Rìoghachd Aonaichte',
	'gu-001': 'ગુજરાતી',
	'gu-in': 'ગુજરાતી - ભારત',
	'ha-001': 'Hausa',
	'ha-ng': 'Hausa - Najeriya',
	'he-001': 'עברית',
	'hr-001': 'Hrvatski',
	'hr-hr': 'Hrvatski - Hrvatska',
	'hu-001': 'Magyar',
	'hu-hu': 'Magyar - Magyarország',
	'jv-001': 'Basa Jawa',
	'km-001': 'ខ្មែរ',
	'km-kh': 'ខ្មែរ - កម្ពុជា',
	'kn-001': 'ಕನ್ನಡ',
	'kn-in': 'ಕನ್ನಡ - ಭಾರತ',
	'kw-001': 'Kernewek',
	'kw-gb': 'Kernewek - Rywvaneth Unys',
	'lb-001': 'Lëtzebuergesch',
	'lb-lu': 'Lëtzebuergesch - Lëtzebuerg',
	'lo-001': 'ລາວ',
	'lo-la': 'ລາວ - ລາວ',
	'lt-001': 'Lietuvių',
	'lt-lt': 'Lietuvių - Lietuva',
	'mr-001': 'मराठी',
	'mr-in': 'मराठी - भारत',
	'ms-001': 'Bahasa Melayu',
	'bg-001': 'Български',
	'bg-bg': 'Български - България',
	'cs-001': 'Čeština',
	'cs-cz': 'Čeština - Česko',
	'el-001': 'Ελληνικά',
	'el-gr': 'Ελληνικά - Ελλάδα',
	'el-cy': 'Ελληνικά - Κύπρος',
	'en-ie': 'English - Ireland',
	'et-ee': 'Eesti - Eesti',
	'fr-be': 'Français - Belgique',
	'fr-lu': 'Français - Luxembourg',
	'nl-be': 'Nederlands - België',
	'nb-001': 'Norsk bokmål',
	'nb-no': 'Norsk bokmål - Norge',
	'da-001': 'Dansk',
	'da-dk': 'Dansk - Danmark',
	'de-001': 'Deutsch',
	'de-de': 'Deutsch - Deutschland',
	'de-at': 'Deutsch - Österreich',
	'it-001': 'Italiano',
	'it-it': 'Italiano - Italia',
	'ja-001': '日本語',
	'ja-jp': '日本語 - 日本',
	'ko-001': '한국어',
	'ko-kr': '한국어 - 대한민국',
	'nl-001': 'Nederlands',
	'nl-nl': 'Nederlands - Nederland',
	'no-001': 'Norsk',
	'no-no': 'Norsk - Norge',
	'et-001': 'Eesti',
	'et-et': 'Eesti - Eesti',
	'pl-001': 'Polski',
	'pl-pl': 'Polski - Polska',
	'es-es': 'Español - España',
	'es-001': 'Español',
	'es-mx': 'Español - México',
	'fr-fr': 'Français - France',
	'fr-001': 'Français',
	'fr-ca': 'Français - Canada',
	'ru-ru': 'Русский - Россия',
	'ru-by': 'Русский - Беларусь',
	'ru-001': 'Русский',
	'uk-001': 'Українська',
	'uk-ua': 'Українська - Україна',
	'sv-001': 'Svenska',
	'sv-se': 'Svenska - Sverige',
	'fi-001': 'Suomi',
	'fi-fi': 'Suomi - Suomi',
	'zh-cn': '中文 - 中国大陆',
	'zh-th': '中文 - 泰国',
	'zh-001': '中文',
	'zh-tw': '中文 - 台灣',
	'ar-eg': 'العربية - مصر',
	'ar-dz': 'العربية - الجزائر',
	'ar-001': 'العربية',
	'cy-gb': 'Cymraeg - Prydain Fawr',
	'cy-ar': 'Cymraeg - Ariannin',
	'cy-001': 'Cymraeg',
	'hi-001': 'हिन्दी',
	'hi-in': 'हिन्दी - भारत',
	'hi-np': 'हिन्दी - नेपाल',
	'bn-001': 'বাংলা',
	'bn-bd': 'বাংলা - বাংলাদেশ',
	'bn-in': 'বাংলা - ভারত',
	'pt-001': 'Português',
	'pt-br': 'Português - Brasil',
	'pt-pt': 'Português - Portugal',
	'id-001': 'Bahasa Indonesia',
	'id-id': 'Bahasa Indonesia - Indonesia',
	'id-my': 'Bahasa Indonesia - Malaysia',
	'ur-001': 'اردو',
	'ur-pk': 'اردو - پاکستان',
	'vi-001': 'Tiếng Việt',
	'vi-vn': 'Tiếng Việt - Việt Nam',
	'th-001': 'ไทย',
	'th-th': 'ไทย - ประเทศไทย',
	'is-001': 'Íslenska',
	'is-is': 'Íslenska - Ísland',
	'tr-001': 'Türkçe',
	'tr-tr': 'Türkçe - Türkiye',
	'sw-001': 'Kiswahili',
	'bho-in': 'भोजपुरी - भारत',
	'bho-001': 'भोजपुरी',
	'lv-lv': 'latviešu - Latvija',
	'lv-001': 'latviešu',
	'mt-mt': 'Malti - Malta',
	'mt-001': 'Malti',
	'pa-001': 'ਪੰਜਾਬੀ',
	'pcm-ng': 'Naijá - Naijiria',
	'pcm-001': 'Naijá',
	'ro-ro': 'Română - România',
	'ro-001': 'Română',
	'sk-sk': 'Slovenčina - Slovensko',
	'sk-001': 'Slovenčina',
	'sl-si': 'Slovenščina - Slovenija',
	'sl-001': 'Slovenščina',
	'ta-in': 'தமிழ் - இந்தியா',
	'ta-001': 'தமிழ்',
	'te-in': 'తెలుగు - భారతదేశం',
	'te-001': 'తెలుగు',
	'tl-ph': 'Tagalog - Pilipinas',
	'tl-001': 'Tagalog',
	'wuu-cn': '吴语 - 中国大陆',
	'wuu-001': '吴语',
	'yue-hk': '粵語 - 香港',
	'yue-001': '粵語',
	'sw-tz': 'Kiswahili - Tanzania'
};

export const DEFAULT_LOCALE = 'en-gb-oxendict';

export function localeLabel(code) {
	return LOCALE_LABELS[code] ?? code;
}

// Browser language tags that name a locale family under a different code.
const LANGUAGE_ALIASES = { nb: 'no', nn: 'no' };

/**
 * The available locale code that best matches the browser's language tags
 * (navigator.languages / navigator.language), or null. A tag is normalised
 * ('cy_GB' → 'cy-gb'), then tried as an exact locale ('cy-gb'), then by its
 * language alone: the language's international '<lang>-001' locale (so en-AU
 * → 'en-001'), then '<lang>-<lang>' (e.g. 'cy-cy'), then any '<lang>-*' locale. Earlier tags win over later ones.
 */
export function matchLocale(tags, codes) {
	const available = new Set(codes);
	for (const tag of tags) {
		const normalised = String(tag ?? '').toLowerCase().replace(/_/g, '-');
		if (!normalised) continue;
		if (available.has(normalised)) return normalised;
		const language = normalised.split('-')[0];
		const family = LANGUAGE_ALIASES[language] ?? language;
		if (available.has(`${family}-001`)) return `${family}-001`;
		if (available.has(`${family}-${family}`)) return `${family}-${family}`;
		const any = [...available].find((code) => code.startsWith(`${family}-`));
		if (any) return any;
	}
	return null;
}
