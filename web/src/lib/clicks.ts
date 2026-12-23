// Telt kliks op links voor de dienst uit Site Settings → Analytics: waarop, en waar naartoe.
// Zonder cookies. Naam: data-click op de link, anders de linktekst. E-mailadressen gaan niet mee.
type Data = Record<string, string>;
interface Trackers {
  umami?: { track: (name: string, data: Data) => void };
  plausible?: (name: string, options: { props: Data }) => void;
  /** Bestaat pas na toestemming, zie consent.ts */
  gtag?: (command: "event", name: string, data: Data) => void;
}

/** Umami kapt namen af na 50 tekens */
const MAX_NAME = 50;

function describe(link: HTMLAnchorElement): { name: string; data: Data } {
  const url = new URL(link.href, location.href);
  const place = link.closest("footer") ? "footer" : link.closest("header") ? "header" : "content";
  const isWeb = /^https?:$/.test(url.protocol);
  // Bij mailto: en tel: is de linktekst vaak het adres of nummer zelf: dan alleen het soort link
  const text = (link.dataset.click || (isWeb && link.textContent) || "").replace(/\s+/g, " ").trim();
  const to = isWeb
    ? url.origin === location.origin
      ? url.pathname
      : url.hostname.replace(/^www\./, "") + url.pathname
    : url.protocol.replace(":", "");
  return { name: (text || to).slice(0, MAX_NAME), data: { to, place, page: location.pathname } };
}

function onClick(event: MouseEvent) {
  // auxclick: alleen de middelste muisknop (nieuw tabblad)
  if (event.type === "auxclick" && event.button !== 1) return;
  const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return;

  const { name, data } = describe(link);
  const { umami, plausible, gtag } = window as unknown as Trackers;
  umami?.track(name, data);
  plausible?.(name, { props: data });
  gtag?.("event", "link_click", { link_name: name, link_to: data.to, link_place: data.place });
}

export function initClicks() {
  document.addEventListener("click", onClick, { capture: true });
  document.addEventListener("auxclick", onClick, { capture: true });
}
