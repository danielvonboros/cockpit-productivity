// Kennzeichnet das Ziehen einer Kachel, damit es nie mit einem hereingezogenen Link verwechselt wird
export const TILE_DRAG_TYPE = 'application/x-cockpit-tile';

// Nimmt "example.com" genauso wie ganze Adressen; undefined, wenn es keine Web-Adresse sein kann
export function normalizeUrl(input: string): string | undefined {
  const value = input.trim();
  if (!value || /\s/.test(value)) return undefined;
  const withScheme = /^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    if (!['http:', 'https:'].includes(url.protocol)) return undefined;
    if (!url.hostname.includes('.') && url.hostname !== 'localhost') return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

// "https://www.notion.so/…" → "Notion"
export function titleFromUrl(url: string): string {
  const labels = new URL(url).hostname.replace(/^www\./, '').split('.');
  const name = labels.length > 1 ? labels[labels.length - 2] : labels[0];
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');

const LOCAL_HOST = /^\d+(\.\d+){3}$|\.(local|localhost|internal|lan|test|home\.arpa)$/;

export interface FaviconSource {
  src: string;
  // Schmalere Bilder gelten als „kein Icon“: Zählpixel der Seite, Platzhalter des Dienstes
  minWidth: number;
}

// Wo das Icon einer Seite gesucht wird, in dieser Reihenfolge: bei der Seite selbst, dann beim
// Icon-Dienst von Google (gstatic.com). Der Dienst erfährt nur Protokoll und Hostnamen; lokale
// Adressen nennt ihm niemand. Für unbekannte Seiten schickt er eine 16 px breite Weltkugel.
export function faviconSources(url: string): FaviconSource[] {
  const { origin, hostname } = new URL(url);
  const own = { src: `${origin}/favicon.ico`, minWidth: 2 };
  const isPublic = hostname.includes('.') && !hostname.includes(':') && !LOCAL_HOST.test(hostname);
  if (!isPublic) return [own];
  const service = `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&size=64&url=${encodeURIComponent(origin)}`;
  return [own, { src: service, minWidth: 17 }];
}

// Ob ein Ziehvorgang einen Link enthalten kann (lesen lässt er sich erst beim Loslassen)
export function mayCarryLink(types: readonly string[]): boolean {
  if (types.includes(TILE_DRAG_TYPE)) return false;
  return types.includes('text/uri-list') || types.includes('text/x-moz-url') || types.includes('text/plain');
}

export interface DroppedLink {
  url: string;
  title?: string;
}

// Liest einen Link beim Loslassen: Symbol der Adressleiste, Link einer anderen Seite oder
// Browser-Lesezeichen liefern alle text/uri-list, oft mit dem Seitentitel als HTML.
export function readDroppedLink(data: DataTransfer): DroppedLink | undefined {
  const candidates: string[] = [];
  let title: string | undefined;

  // Firefox liefert "Adresse\nTitel"
  const mozUrl = data.getData('text/x-moz-url');
  if (mozUrl) {
    const [url, name] = mozUrl.split(/\r?\n/);
    candidates.push(url);
    title = name?.trim() || undefined;
  }
  candidates.push(...data.getData('text/uri-list').split(/\r?\n/).filter((line) => line && !line.startsWith('#')));
  candidates.push(data.getData('text/plain'));

  const url = candidates.map((candidate) => normalizeUrl(candidate)).find(Boolean);
  if (!url) return undefined;

  if (!title) {
    const html = data.getData('text/html');
    // In ein inaktives Dokument geparst; davon wird nichts angezeigt oder ausgeführt
    const text = html ? new DOMParser().parseFromString(html, 'text/html').querySelector('a')?.textContent?.trim() : '';
    if (text && !normalizeUrl(text)) title = text;
  }
  return { url, title: title?.slice(0, 80) };
}
