/** Shared Tailwind utility presets. Literal classes keep production scanning reliable. */
export const styles = {
  container:
    "mx-auto w-[calc(100%-40px)] max-w-[1160px] md:w-[calc(100%-80px)]",
  section: "py-10 md:py-16",
  button:
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-[15px] font-semibold transition-colors duration-200 disabled:opacity-60",
  "button-green": "bg-gold text-[#0a150e]! hover:bg-[#f1cb8c]",
  "text-link":
    "inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-[#f5efe0] transition-colors hover:text-gold [&_svg]:text-gold",
  "skip-link":
    "fixed -top-24 left-5 z-50 bg-[#0a150e] p-4 text-[#f5efe0] focus:top-2.5",
  "page-backdrop":
    'pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] overflow-hidden md:h-[760px] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:object-[center_30%] after:absolute after:inset-0 after:bg-linear-to-b after:from-[#08120b]/70 after:via-[#08120b]/65 after:to-[#08120b] after:content-[""]',
  "page-backdrop-short": "h-[320px]! md:h-[380px]!",
  header:
    "sticky top-0 z-20 border-b border-white/10 bg-[#0a150e]/90 backdrop-blur-xl",
  "nav-wrap": "flex h-[68px] items-center justify-between gap-4",
  brand:
    "inline-flex items-center gap-2.5 text-[22px] font-bold tracking-[-.6px] text-[#f5efe0]",
  "brand-logo": "size-[42px] rounded-full",
  navigation:
    "absolute inset-x-0 top-[68px] hidden flex-col gap-1 border-b border-white/10 bg-[#0a150e] px-5 pb-6 pt-3 text-base font-medium text-[#e8e0cc] md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:text-[15px] max-md:[&>a:not(.button)]:py-3 max-md:[&>.button]:mt-3 md:[&>.button]:min-h-10 md:[&>.button]:px-5 md:[&>.button]:py-2 [&>a:not(.button)]:transition-colors [&>a:not(.button)]:hover:text-gold [&>a[aria-current]]:text-gold",
  "is-open": "max-md:flex!",
  "menu-button":
    "-mr-2.5 grid size-11 shrink-0 place-items-center text-[#e8e0cc] md:hidden",
  "hero-layout":
    "grid items-center gap-10 pb-10 pt-12 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pb-16 md:pt-20",
  "hero-copy":
    "[&>h1]:text-[44px] lg:[&>h1]:text-[68px] [&>p]:mt-5 [&>p]:max-w-[440px] [&>p]:text-base [&>p]:leading-relaxed [&>p]:text-[#d3d9c8] md:[&>p]:text-lg",
  "hero-actions": "mt-8 flex flex-wrap items-center gap-x-7 gap-y-3",
  "hero-collage": "relative hidden pb-10 pl-12 md:block",
  "hero-photo":
    "h-[400px] w-full rounded-2xl object-cover object-[50%_25%] shadow-2xl lg:h-[440px]",
  "hero-photo-small":
    "absolute bottom-0 left-0 h-[190px] w-[42%] rounded-2xl border-4 border-[#08120b] object-cover",
  "section-heading":
    "mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-end md:justify-between md:gap-8 [&>p]:text-[15px] [&>p]:text-[#b4c2a5]",
  filters:
    "-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:mb-8 md:flex-wrap md:px-0",
  filter:
    "inline-flex min-h-11 shrink-0 items-center rounded-full border border-white/15 px-4.5 text-sm font-medium text-[#d5dec6] transition-colors hover:border-gold hover:text-gold aria-[current]:border-gold aria-[current]:bg-gold aria-[current]:text-[#0a150e]",
  "list-toolbar":
    "mb-5 flex items-center justify-between gap-4 text-sm text-[#b4c2a5] [&>label]:flex [&>label]:items-center [&>label]:gap-2 [&_select]:min-h-11 [&_select]:rounded-lg [&_select]:border [&_select]:border-white/15 [&_select]:bg-[#0d1c14] [&_select]:px-3 [&_select]:text-[#f5efe0]",
  "packages-grid": "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",
  "home-grid": "max-sm:[&>article:nth-child(n+5)]:hidden",
  "package-card":
    "group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1c14] transition-colors duration-200 hover:border-gold/60 has-[a:focus-visible]:border-gold",
  "package-cover":
    "h-[200px] overflow-hidden bg-[#16271c] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:transition-transform [&>img]:duration-500 group-hover:[&>img]:scale-[1.03]",
  "package-content":
    "flex flex-1 flex-col p-5 [&_h3]:mt-2 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:leading-snug [&_h3]:text-[#f5efe0] [&_h3_a]:after:absolute [&_h3_a]:after:inset-0 [&_h3_a]:after:content-['']",
  "package-meta":
    "flex justify-between gap-3 text-sm text-[#b4c2a5] [&>span:first-child]:font-semibold [&>span:first-child]:text-gold",
  "package-route": "mb-5 mt-1 text-sm text-[#b4c2a5]",
  "package-price":
    "mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-[#b4c2a5] [&_strong]:mr-1.5 [&_strong]:text-xl [&_strong]:font-semibold [&_strong]:text-[#f5efe0] [&_span]:text-sm [&_small]:mt-0.5 [&_small]:block [&_small]:text-[13px] [&>svg]:text-gold [&>svg]:transition-transform group-hover:[&>svg]:translate-x-1",
  "list-footer":
    "mt-8 flex flex-col items-center gap-x-8 gap-y-3 md:flex-row md:justify-center",
  steps:
    "grid gap-7 md:grid-cols-3 md:gap-10 [&>li]:relative [&>li]:pl-14 [&>li>span]:absolute [&>li>span]:left-0 [&>li>span]:top-0 [&>li>span]:grid [&>li>span]:size-10 [&>li>span]:place-items-center [&>li>span]:rounded-full [&>li>span]:border [&>li>span]:border-gold/50 [&>li>span]:font-semibold [&>li>span]:text-gold [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-1.5 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-[#b4c2a5]",
  services:
    "mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-[15px] text-[#d5dec6] max-md:grid max-md:grid-cols-2 max-md:gap-x-4 md:justify-between [&>li]:flex [&>li]:items-center [&>li]:gap-2 [&_svg]:text-gold",
  "social-gallery":
    "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:px-0 [&>figure]:relative [&>figure]:w-[78%] [&>figure]:shrink-0 [&>figure]:snap-center [&>figure]:overflow-hidden [&>figure]:rounded-2xl md:[&>figure]:w-auto [&_img]:h-[300px] [&_img]:w-full [&_img]:object-cover [&_figcaption]:absolute [&_figcaption]:inset-x-0 [&_figcaption]:bottom-0 [&_figcaption]:bg-linear-to-t [&_figcaption]:from-[#08120b] [&_figcaption]:to-transparent [&_figcaption]:px-5 [&_figcaption]:pb-4 [&_figcaption]:pt-14 [&_figcaption]:text-[15px] [&_figcaption]:font-medium",
  "faq-section": "grid gap-5 md:grid-cols-[1fr_1.6fr] md:gap-12",
  faqs: "[&_details]:border-b [&_details]:border-white/10 [&_summary]:flex [&_summary]:cursor-pointer [&_summary]:list-none [&_summary]:items-center [&_summary]:justify-between [&_summary]:gap-5 [&_summary]:py-4.5 [&_summary]:text-base [&_summary]:font-medium [&_summary]:transition-colors [&_summary::-webkit-details-marker]:hidden [&_summary]:hover:text-gold [&_p]:pb-5 [&_p]:pr-8 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-[#b4c2a5] [&_details[open]_p]:animate-detail-open [&_details[open]_.faq-plus]:rotate-45",
  "faq-plus": "text-2xl font-normal leading-none text-gold",
  "contact-panel":
    "relative isolate overflow-hidden rounded-2xl px-6 py-16 text-center after:absolute after:inset-0 after:-z-10 after:bg-[#08120b]/65 after:content-[''] md:py-24 [&>img]:absolute [&>img]:inset-0 [&>img]:-z-10 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>p]:mb-7 [&>p]:mt-3 [&>p]:text-base [&>p]:text-[#e8e0cc]",
  footer: "border-t border-white/10",
  "footer-top":
    "flex flex-col gap-6 pt-9 lg:flex-row lg:items-center lg:justify-between",
  "footer-links":
    "flex flex-col gap-x-7 text-sm text-[#d5dec6] sm:flex-row sm:flex-wrap [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:gap-2 [&_a]:transition-colors [&_a]:hover:text-gold [&_svg]:text-gold",
  "footer-bottom": "pb-8 pt-6 text-[13px] text-[#94a585]",
  "package-dialog":
    "h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-[#0b1710] p-0 text-[#f5efe0] backdrop:bg-black/75 open:animate-dialog-enter md:m-auto md:h-auto md:max-h-[90dvh] md:w-[calc(100%-48px)] md:max-w-[1000px] md:rounded-2xl md:border md:border-white/15",
  "dialog-close-row":
    "pointer-events-none sticky top-0 z-20 flex h-0 justify-end pr-4",
  "dialog-close":
    "pointer-events-auto mt-4 grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-[#0a150e]/90 text-[#f5efe0] hover:border-gold hover:text-gold",
  "dialog-cover": "h-[210px] w-full object-cover md:h-[200px]",
  "dialog-layout": "md:grid md:grid-cols-[1fr_330px] md:items-start",
  "dialog-details":
    "px-5 pb-8 pt-6 md:p-8 [&>h2]:mb-3 [&>h2]:mt-2 [&>h2]:text-[32px] md:[&>h2]:text-[38px] [&>h3]:mb-3 [&>h3]:mt-8 [&>h3]:text-lg [&>h3]:font-semibold [&>p]:text-[15px] [&>p]:leading-relaxed [&>p]:text-[#c2ceb4] [&>p+p]:mt-2",
  "dialog-facts":
    "flex flex-wrap gap-x-5 gap-y-1 [&>span]:flex [&>span]:items-center [&>span]:gap-1.5 [&_svg]:text-gold",
  "dialog-features":
    "mt-5 grid gap-2 text-[15px] text-[#e8e0cc] sm:grid-cols-2 [&>li]:flex [&>li]:items-center [&>li]:gap-2 [&_svg]:text-gold",
  "package-timeline":
    "ml-1 border-l border-white/15 [&>li]:relative [&>li]:pb-6 [&>li]:pl-6 [&>li:last-child]:pb-0 [&>li]:before:absolute [&>li]:before:-left-[5px] [&>li]:before:top-1.5 [&>li]:before:size-[9px] [&>li]:before:rounded-full [&>li]:before:bg-gold [&>li]:before:content-[''] [&_span]:text-[13px] [&_span]:font-semibold [&_span]:text-gold [&_h4]:text-base [&_h4]:font-semibold [&_p]:mt-1 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-[#b4c2a5]",
  "package-enquiry":
    "flex scroll-mt-0 flex-col gap-4 border-t border-white/10 bg-[#0f2017] px-5 pb-8 pt-7 [color-scheme:dark] md:sticky md:top-4 md:mb-8 md:mr-8 md:mt-8 md:rounded-2xl md:border md:p-5 [&>label]:text-sm [&>label]:font-medium [&>label>span]:font-normal [&>label>span]:text-[#b4c2a5] [&_input[type=date]]:mt-1.5 [&_input[type=date]]:block [&_input[type=date]]:min-h-12 [&_input[type=date]]:w-full [&_input[type=date]]:min-w-0 [&_input[type=date]]:rounded-lg [&_input[type=date]]:border [&_input[type=date]]:border-white/20 [&_input[type=date]]:bg-[#0b1710] [&_input[type=date]]:px-3 [&_input[type=date]]:text-base [&_select]:mt-1.5 [&_select]:block [&_select]:min-h-12 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-white/20 [&_select]:bg-[#0b1710] [&_select]:px-3 [&_select]:text-base [&_textarea]:mt-1.5 [&_textarea]:block [&_textarea]:w-full [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-white/20 [&_textarea]:bg-[#0b1710] [&_textarea]:p-3 [&_textarea]:text-base [&>small]:text-center [&>small]:text-[13px] [&>small]:leading-normal [&>small]:text-[#b4c2a5] [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center [&>a]:justify-center [&>a]:gap-2 [&>a]:text-sm [&>a]:text-[#e8e0cc] [&>a]:hover:text-gold",
  "enquiry-price":
    "text-[#b4c2a5] [&>small]:text-[13px] [&_strong]:mr-1.5 [&_strong]:text-[28px] [&_strong]:font-semibold [&_strong]:leading-tight [&_strong]:text-[#f5efe0] [&_span]:text-sm",
  "flight-options":
    "grid grid-cols-2 gap-1 rounded-lg border border-white/15 p-1 text-sm [&>button]:min-h-10 [&>button]:rounded-md [&>button]:px-2 [&>button]:text-[#d5dec6] [&>button]:aria-pressed:bg-gold [&>button]:aria-pressed:font-semibold [&>button]:aria-pressed:text-[#0a150e]",
  "customise-toggle":
    "flex min-h-11 cursor-pointer items-center gap-3 [&>input]:size-5 [&>input]:accent-gold",
  "enquiry-total":
    "flex items-baseline justify-between gap-3 border-t border-white/10 pt-4 text-sm text-[#b4c2a5] [&_strong]:text-lg [&_strong]:font-semibold [&_strong]:text-[#f5efe0]",
  "dialog-bar":
    "sticky bottom-0 z-10 flex items-center justify-between gap-4 border-t border-white/10 bg-[#0a150e] px-5 py-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden [&_strong]:mr-1.5 [&_strong]:text-lg [&_strong]:font-semibold [&_span]:text-[13px] [&_span]:text-[#b4c2a5]",
} satisfies Record<string, string>;

/** Retain semantic hooks for scroll reveals while composing scanned Tailwind utilities. */
export const cx = (...names: (keyof typeof styles | false)[]): string =>
  names
    .filter((name): name is keyof typeof styles => name !== false)
    .map((name) => `${name} ${styles[name]}`)
    .join(" ");
