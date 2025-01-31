import { u as urlFor, b as $$PortableText, c as getEvents, a as getCompanies, d as getFAQs, e as getHomepage, f as getSiteSettings, $ as $$DefaultLayout } from '../chunks/DefaultLayout_BI77m4hh.mjs';
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as renderComponent, b as createAstro, F as Fragment, e as addAttribute, f as renderSlot, g as renderScript, d as renderTransition } from '../chunks/astro/server_BHbOEaSg.mjs';
import 'kleur/colors';
import '@astrojs/internal-helpers/path';
import { $ as $$Image } from '../chunks/_astro_assets_izDtndDS.mjs';
/* empty css                                 */
import 'clsx';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Astro$7 = createAstro();
const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$Hero;
  const { hero } = Astro2.props;
  const { tagline } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section class="hero md:min-h-svh grid grid-cols-1 md:grid-cols-2" data-astro-cid-bbe6dxrz> ${hero && renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-bbe6dxrz": true }, { "default": ($$result2) => renderTemplate` <div class="intro flex flex-col justify-center order-2 md:order-1 relative z-10" data-astro-cid-bbe6dxrz> <h1 class="title leading-none" data-astro-cid-bbe6dxrz>Amsterdam Design Collective</h1> <div class="description mt-4" data-astro-cid-bbe6dxrz>${tagline}</div> </div> <div class="media order-1 md:order-2" data-astro-cid-bbe6dxrz> ${hero.media.image && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-bbe6dxrz": true }, { "default": ($$result3) => renderTemplate` ${renderComponent($$result3, "Image", $$Image, { "src": urlFor(hero.media.image).url(), "inferSize": true, "widths": [480, 960, 1440, 1920, 2560], "sizes": "(max-width: 360px) 240px, (max-width: 720px) 540px, (max-width: 1080px) 720px, 1080px", "alt": typeof hero.media.image.alt === "string" ? hero.media.image.alt : "", "class": "feature__image w-full h-auto md:h-full md:aspect-auto aspect-video object-cover ", "data-astro-cid-bbe6dxrz": true })} ` })}`} ${hero.media.video && renderTemplate`<video${addAttribute(hero.media.video, "src")} controls class="w-full h-auto" data-astro-cid-bbe6dxrz></video>`} </div> ` })}`} </section> `;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/Hero.astro", undefined);

const $$Astro$6 = createAstro();
const $$CardEvent = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$CardEvent;
  const { event } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="event-card flex flex-col"> <p class="date font-semibold"> ${new Date(event.dateStart).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })} ${event.dateEnd && ` \u2014 ${new Date(event.dateEnd).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })}`} </p> <h2 class="title text-3xl mt-2 leading-none">${event.name}</h2> <div class="description text-sm"> ${event.description && renderTemplate`${renderComponent($$result, "PortableTextInternal", $$PortableText, { "value": event.description })}`} </div> <p class="address">${event.address}</p> ${event.routeLink && renderTemplate`<a${addAttribute(event.routeLink, "href")} target="_blank" class="route-link">
Get Directions
</a>`} ${event.cta && renderTemplate`<a${addAttribute(event.cta.link, "href")} target="_blank" class="btn"> ${event.cta.label} </a>`} </div>`;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/CardEvent.astro", undefined);

const $$Astro$5 = createAstro();
const $$ImageBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$ImageBlock;
  const { src, alt, caption, size } = Astro2.props;
  const widths = [240, 540, 720, 1920];
  const sizes = {
    full: `(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1920px`,
    large: `(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 1200px`,
    inline: `(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 600px`,
    page: `(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1920px`,
    popout: `(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1920px`,
    none: `(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 1200px`
  };
  return renderTemplate`${maybeRenderHead()}<figure${addAttribute(`image-block ${size}`, "class")} data-astro-cid-6zys2d2b> ${renderComponent($$result, "Image", $$Image, { "src": src, "alt": alt || "Image", "widths": widths, "sizes": sizes[size] || sizes.page, "format": "avif", "inferSize": true, "data-astro-cid-6zys2d2b": true })} ${caption && renderTemplate`<figcaption data-astro-cid-6zys2d2b> <p data-astro-cid-6zys2d2b>${caption}</p> </figcaption>`} </figure> `;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/content/ImageBlock.astro", undefined);

const $$Astro$4 = createAstro();
const $$VideoBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$VideoBlock;
  const {
    title,
    description,
    sources,
    subtitle,
    thumb,
    size,
    showCaption = true
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<figure${addAttribute(`video-block ${size}`, "class")} data-astro-cid-mo5ikh4c> <div class="video-container" data-astro-cid-mo5ikh4c> <video${addAttribute(thumb, "poster")}${addAttribute(title, "aria-label")} preload="metadata" autoplay muted loop playsinline${addAttribute(title, "aria-label")} data-astro-cid-mo5ikh4c> ${sources.map((source) => renderTemplate`<source${addAttribute(source, "src")} type="video/mp4" data-astro-cid-mo5ikh4c>`)}
Your browser does not support the video tag.
</video> </div> ${showCaption && renderTemplate`<figcaption data-astro-cid-mo5ikh4c> ${title && renderTemplate`<div class="title" data-astro-cid-mo5ikh4c> <h4 data-astro-cid-mo5ikh4c>${title}</h4> ${subtitle && renderTemplate`<h4 class="subtitle" data-astro-cid-mo5ikh4c>${subtitle}</h4>`} </div>`} ${description && renderTemplate`<p data-astro-cid-mo5ikh4c>${description}</p>`} </figcaption>`} </figure> `;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/content/VideoBlock.astro", undefined);

const $$Astro$3 = createAstro();
const $$EmbedBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$EmbedBlock;
  const {
    service,
    id,
    title,
    params,
    thumbnail,
    ratio,
    autoscale = true,
    widget = false,
    size = "inline"
  } = Astro2.props;
  function getSizeClass(size2) {
    switch (size2) {
      case "feature":
        return "feature";
      case "page":
        return "page";
      case "full":
        return "full";
      case "none":
        return "";
      default:
        return "inline";
    }
  }
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(`embed ${getSizeClass(size)}`, "class")}${addAttribute(service, "data-service")}${addAttribute(id, "data-id")}${addAttribute(title, "data-title")}${addAttribute(params, "data-params")}${addAttribute(thumbnail, "data-thumbnail")}${addAttribute(ratio, "data-ratio")}${addAttribute(autoscale ? "" : undefined, "data-autoscale")}${addAttribute(widget ? "" : undefined, "data-widget")} data-astro-cid-dnjiesak></div> `;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/content/EmbedBlock.astro", undefined);

const $$Astro$2 = createAstro();
const $$Carousel = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Carousel;
  const { items } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="swiper-outer" data-astro-cid-5chdnh5u> <div class="swiper-body" data-astro-cid-5chdnh5u> <div class="swiper" data-astro-cid-5chdnh5u> <div class="swiper-wrapper" data-astro-cid-5chdnh5u> ${items.map((item) => renderTemplate`<div class="swiper-slide" data-astro-cid-5chdnh5u> ${item.type === "image" && renderTemplate`${renderComponent($$result, "ImageBlock", $$ImageBlock, { "src": item.src, "alt": item.alt || "", "size": "none", "data-astro-cid-5chdnh5u": true })}`} ${item.type === "video" && renderTemplate`${renderComponent($$result, "VideoBlock", $$VideoBlock, { "sources": item.sources, "title": item.title, "description": item.description, "subtitle": item.subtitle, "thumb": item.thumb, "size": item.size || "inline", "showCaption": item.showCaption, "data-astro-cid-5chdnh5u": true })}`} ${item.type === "embed" && renderTemplate`${renderComponent($$result, "EmbedBlock", $$EmbedBlock, { "service": item.service, "id": item.id, "title": item.title, "params": item.params, "thumbnail": item.thumbnail, "ratio": item.ratio, "autoscale": item.autoscale, "widget": item.widget, "data-astro-cid-5chdnh5u": true })}`} </div>`)} ${renderSlot($$result, $$slots["default"])} </div> </div> <div class="swiper-button-next" data-astro-cid-5chdnh5u></div> <div class="swiper-button-prev" data-astro-cid-5chdnh5u></div> </div> </div>  ${renderScript($$result, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/content/Carousel.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/content/Carousel.astro", undefined);

const $$SectionIntro = createComponent(async ($$result, $$props, $$slots) => {
  const events = await getEvents();
  return renderTemplate`${maybeRenderHead()}<section class="intro grid grid-cols-1 md:grid-cols-2"> <div class="info flex content-center flex-wrap justify-center"> <p>
Welcome to Amsterdam Design Collective, the home of Meijken Vintage and
      Eaust Vintage Furniture. In our 400-square-meter warehouse, you’ll
      discover a thoughtfully curated collection of handpicked vintage design
      pieces and expertly restored furniture.
</p> </div> <div class="events"> ${renderComponent($$result, "Carousel", $$Carousel, { "items": [] }, { "default": ($$result2) => renderTemplate`${events.map((event) => renderTemplate`<div class="swiper-slide"> ${renderComponent($$result2, "CardEvent", $$CardEvent, { "event": event })} </div>`)}` })} </div> </section> `;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/SectionIntro.astro", undefined);

const $$Astro$1 = createAstro();
const $$CardCompany = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$CardCompany;
  const { post } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="card panel flex flex-col md:grid items-center grid-rows-2 md:grid-rows-1 md:grid-cols-2 grid-flow-col" data-astro-cid-sqtmlile> ${post.image ? renderTemplate`${renderComponent($$result, "Image", $$Image, { "class": "card__cover aspect-square w-4/5  order-2 md:aspect-auto md:w-full md:h-full object-cover rounded-full", "src": urlFor(post.image).width(1600).height(1600).url(), "widths": [240, 540, 720, post.image.width], "sizes": `(max-width: 360px) 240px, (max-width: 720px) 540px, (max-width: 1600px) 720px, ${post.image.width}px`, "inferSize": true, "alt": `${post.name} of ${post.title}`, "data-astro-cid-sqtmlile": true, "data-astro-transition-scope": renderTransition($$result, "ty5vnb6k", "", "company-image") })}` : renderTemplate`<div class="card__cover--none" data-astro-cid-sqtmlile></div>`} <div class="card__content w-full order-1 grid content-center justify-center md:h-full" data-astro-cid-sqtmlile> <div class="content" data-astro-cid-sqtmlile${addAttribute(renderTransition($$result, "irgwrysl", "", "company-info"), "data-astro-transition-scope")}> <div class="header flex flex-col items-start gap-2" data-astro-cid-sqtmlile> <h2 class="header__title text-4xl leading-none" data-astro-cid-sqtmlile>${post.title}</h2> <p class="header__name leading-none" data-astro-cid-sqtmlile>${post.name}</p> </div> <div class="description mt-4" data-astro-cid-sqtmlile> ${renderComponent($$result, "PortableTextInternal", $$PortableText, { "value": post.info, "data-astro-cid-sqtmlile": true })} </div> <div class="card__footer mt-6 flex flex-row gap-2 justify-stretch" data-astro-cid-sqtmlile> ${post.instagram && renderTemplate`<a${addAttribute(post.instagram, "href")} class="button " data-astro-cid-sqtmlile>
Instagram
</a>`} ${post.mail && renderTemplate`<a${addAttribute(`mailto:${post.mail}`, "href")} class="button" data-astro-cid-sqtmlile>
Email
</a>`} ${post.slug && renderTemplate`<a${addAttribute(`/company/${post.slug.current}`, "href")} class="button" data-astro-cid-sqtmlile>
Details
</a>`} </div> </div> </div>  </div>`;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/CardCompany.astro", "self");

const $$SectionCompanies = createComponent(async ($$result, $$props, $$slots) => {
  const companies = await getCompanies();
  return renderTemplate`<!-- <h2 class="my-4 mt-12 font-medium text-gray-500 text-sm">Companies</h2> --><!-- <div class="grid md:grid-cols-2 gap-8 md:gap-6 companies__wrapper horizontal"> -->${maybeRenderHead()}<div class="horizontal" data-astro-cid-ahp2erfp> ${companies.length ? companies.map((post) => renderTemplate`${renderComponent($$result, "CardCompany", $$CardCompany, { "post": post, "data-astro-cid-ahp2erfp": true })}`) : renderTemplate`<p data-astro-cid-ahp2erfp>No companies found</p>`} </div> `;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/SectionCompanies.astro", undefined);

const $$Astro = createAstro();
const $$CardFaq = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$CardFaq;
  const { faq } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="faq-card p-6 flex flex-col gap-2 bg-slate-100"> <h2 class="question text-lg font-semibold leading-none">${faq.question}</h2> <div class="answer text-sm">${renderComponent($$result, "PortableTextInternal", $$PortableText, { "value": faq.answer })}</div> <!-- <p class="category">{faq.category}</p> --> </div>`;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/CardFaq.astro", undefined);

const $$SectionFaq = createComponent(async ($$result, $$props, $$slots) => {
  const faqs = await getFAQs();
  return renderTemplate`${maybeRenderHead()}<section> <h2 class="my-4 mt-12 font-medium text-gray-500 text-sm">
Frequently Asked Questions
</h2> <div class="grid gap-4 md:grid-cols-3 faq__wrapper"> ${faqs.length ? faqs.map((faq) => renderTemplate`${renderComponent($$result, "FaqCard", $$CardFaq, { "faq": faq })}`) : renderTemplate`<p>No FAQs found</p>`} </div> </section>`;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/components/SectionFaq.astro", undefined);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const homepage = await getHomepage();
  const siteSettings = await getSiteSettings();
  return renderTemplate`${renderComponent($$result, "DefaultLayout", $$DefaultLayout, { "title": "Home" }, { "default": ($$result2) => renderTemplate`${homepage && renderTemplate`${renderComponent($$result2, "Hero", $$Hero, { "hero": homepage.hero, "tagline": siteSettings.tagline })}`}${renderComponent($$result2, "SectionIntro", $$SectionIntro, { "hero": homepage.hero })} ${renderComponent($$result2, "Carousel", $$Carousel, { "items": [
    {
      type: "video",
      sources: [
        "https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_2MB.mp4"
      ],
      title: "Video 1",
      description: "Description of Video 1",
      subtitle: "Subtitle of Video 1",
      thumb: "https://static.scientificamerican.com/sciam/cache/file/B7E980C5-B182-4A2E-80369F2AC535EB35_source.jpg",
      size: "inline",
      showCaption: false
    },
    {
      type: "image",
      src: "https://lab.pangrampangram.com/experiments/image-gallery/images/6.png",
      alt: "Image 1",
      title: "Image 1"
    },
    {
      type: "embed",
      service: "youtube",
      id: "oYxohKbeMZw",
      title: "YouTube Video",
      params: "autoplay=1&mute=1",
      thumbnail: "https://directorslibrary.com/wp-content/uploads/2024/02/HeadspaceBent-Benjamin-Earl-Turner-1.png",
      ratio: "16:9",
      autoscale: true,
      widget: false
    },
    {
      type: "embed",
      service: "vimeo",
      id: "857258584",
      title: "Vimeo Video",
      params: "autoplay=1&loop=1",
      thumbnail: "https://directorslibrary.com/wp-content/uploads/2024/02/HeadspaceBent-Benjamin-Earl-Turner-1.png",
      ratio: "16:9",
      autoscale: true,
      widget: false
    }
  ] }, { "default": ($$result3) => renderTemplate` ${maybeRenderHead()}<div class="swiper-slide"> <h2>Custom Content</h2> <p>This is a custom content slide.</p> </div> ` })} ${renderComponent($$result2, "SectionCompanies", $$SectionCompanies, {})} ${renderComponent($$result2, "SectionFaq", $$SectionFaq, {})} ${renderComponent($$result2, "VideoBlock", $$VideoBlock, { "title": "Sample Video", "description": "This is a sample video.", "sources": [
    "https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_2MB.mp4"
  ], "thumb": "https://static.scientificamerican.com/sciam/cache/file/B7E980C5-B182-4A2E-80369F2AC535EB35_source.jpg", "size": "inline", "showCaption": true })} ` })} ${renderScript($$result, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/pages/index.astro", undefined);

const $$file = "/Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/frontend/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
