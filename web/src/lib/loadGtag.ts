// Language: typescript
export function loadGtag(gaId: string) {
  const script = document.createElement('script');
  script.setAttribute('async', '');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);
  
  (window as any).dataLayer = (window as any).dataLayer || [];
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(args);
  }
  gtag('js', new Date());
  gtag('config', gaId);
}