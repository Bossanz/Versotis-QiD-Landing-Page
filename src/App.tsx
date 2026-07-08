import { useMemo, useState } from "react";
import {
  cta,
  foundations,
  hero,
  products,
  type Language,
  type Product,
} from "./content";

const assetBase = "https://www.versotis.com/assets/optimized";

const mascotAssets = {
  hero: "/assets/mascots/mascot1.png",
  connect: "/assets/mascots/mascot2.png",
  orbit: "/assets/mascots/mascot3.png",
  reason: "/assets/mascots/mascot4.png",
  vaulta: "/assets/mascots/mascot5.png",
  act: "/assets/mascots/mascot6.png",
} as const;

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
    >
      <path d="M5 12h13m-5-5 5 5-5 5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0 fill-none stroke-[#e6007a] stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]"
    >
      <path d="M12 2 20 6v6c0 5-4 9-8 10-4-1-8-5-8-10V6l8-4Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function Button({
  children,
  href,
  compact = false,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  compact?: boolean;
  variant?: "primary" | "ghost";
}) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-full border font-bold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#ff4fa3]",
        compact ? "min-h-[38px] px-4 text-[13px]" : "min-h-12 px-5",
        variant === "primary"
          ? "border-transparent bg-[linear-gradient(135deg,#ff2d9a_0%,#e6007a_44%,#4b1e8a_100%)] text-white shadow-[0_14px_36px_rgba(230,0,122,0.26)]"
          : "border-black/10 bg-white/80 text-[#160d22] backdrop-blur dark:border-white/15 dark:bg-white/10 dark:text-white",
      )}
      href={href}
    >
      {children}
    </a>
  );
}

function ProductMascot({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      aria-hidden="true"
      className={cn(
        "absolute -bottom-11 -right-12 z-20 w-[min(44%,220px)] drop-shadow-[0_20px_28px_rgba(0,0,0,0.22)]",
        className,
      )}
    />
  );
}

function ProductVisual({ product, isDark }: { product: Product; isDark: boolean }) {
  const panel = cn(
    "relative min-h-[420px] overflow-visible rounded-lg border p-7 shadow-[0_24px_70px_rgba(37,22,55,0.13)]",
    isDark ? "border-white/15 bg-[#150f20] text-white" : "border-black/10 bg-white text-[#14233e]",
  );
  const softPanel = cn(
    "rounded-lg border",
    isDark ? "border-white/15 bg-white/10" : "border-black/10 bg-white/80",
  );
  const muted = isDark ? "text-white/65" : "text-[#66738a]";

  if (product.visual === "connect") {
    return (
      <div
        className={cn(
          panel,
          "min-h-[590px] border-pink-500/20 bg-[radial-gradient(circle_at_88%_3%,rgba(230,0,122,0.2),transparent_15rem),linear-gradient(180deg,rgba(255,255,255,0.92),#fff)] shadow-[0_24px_70px_rgba(37,22,55,0.13),22px_28px_90px_rgba(255,45,154,0.2)] dark:bg-[radial-gradient(circle_at_88%_3%,rgba(230,0,122,0.2),transparent_15rem),linear-gradient(180deg,#1a1026,#120a1d)]",
        )}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(29,19,45,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(29,19,45,0.08)_1px,transparent_1px)] bg-[length:34px_34px] opacity-20 [mask-image:linear-gradient(135deg,black,transparent_68%)]" />
        <ProductMascot
          src={mascotAssets.connect}
          className="-right-5 -top-12 bottom-auto z-10 w-[min(24%,136px)]"
        />

        <div className="relative z-[1] mb-6 flex items-start justify-between gap-5 pr-24 max-sm:flex-col max-sm:pr-16">
          <div>
            <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#918797]">
              QID CONNECT · GOVERNED GATEWAY
            </p>
            <h3 className="mt-3.5 max-w-[560px] text-[clamp(34px,4.6vw,44px)] font-bold leading-[1.02] text-[#12213d] dark:text-white">
              Route once. Connect anywhere.
            </h3>
          </div>
          <span className="inline-flex min-h-8 shrink-0 items-center gap-2 rounded-full border border-green-500/35 bg-green-500/10 px-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-green-500">
            <i className="h-2.5 w-2.5 rounded-full bg-current shadow-[0_0_0_7px_rgba(34,197,94,0.14)]" />
            Controlled access
          </span>
        </div>

        <div className="relative z-[1] mb-7 rounded-lg border border-pink-500/25 bg-pink-500/5 p-4.5">
          <p className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#918797]">
            Model providers
          </p>
          <div className="grid grid-cols-4 gap-3 max-sm:grid-cols-1">
            {[
              ["OpenAI", "#22c55e"],
              ["Claude", "#f97316"],
              ["Gemini", "#3b82f6"],
              ["Local", "#a855f7"],
            ].map(([name, color]) => (
              <span className={cn(softPanel, "flex items-center gap-2.5 px-3.5 py-3")} key={name}>
                <i className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-[1] mb-6 grid grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)_36px_minmax(0,1fr)] items-center gap-2.5 max-sm:grid-cols-1">
          {[
            ["Project", "Loan onboarding", true],
            ["Mode", "Auto + tools", false],
            ["Run", "Audited", false],
          ].map(([label, value, active], index) => (
            <div className="contents" key={String(label)}>
              <div
                className={cn(
                  softPanel,
                  "min-h-24 p-4",
                  active && "border-pink-500 shadow-[0_0_0_1px_rgba(255,79,163,0.12)]",
                )}
              >
                <small className="mb-3 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff1493]">
                  {label}
                </small>
                <strong className="block text-[17px] leading-snug">{value}</strong>
              </div>
              {index < 2 ? (
                <span className="text-center text-3xl leading-none text-[#ff1493] max-sm:rotate-90">→</span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="relative z-[1] mb-7 flex flex-wrap gap-2.5">
          {["KB search", "Web read", "Code", "Artifacts", "API calls"].map((chip) => (
            <span className={cn(softPanel, muted, "rounded-full px-4 py-2 text-[15px]")} key={chip}>
              {chip}
            </span>
          ))}
        </div>

        <div className="relative z-[1] grid grid-cols-3 gap-5 border-t border-black/10 pt-5 dark:border-white/15">
          {[
            ["18", "Ready tools"],
            ["5", "Providers"],
            ["0", "Cross-leaks"],
          ].map(([value, label]) => (
            <div key={label}>
              <strong className="block text-[32px] leading-none text-[#12213d] dark:text-white">{value}</strong>
              <span className="mt-1 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#918797]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (product.visual === "orbit") {
    return (
      <div
        className={cn(
          panel,
          "min-h-[520px] p-0 shadow-[0_24px_70px_rgba(37,22,55,0.13),18px_28px_80px_rgba(255,45,154,0.16)]",
        )}
      >
        <ProductMascot
          src={mascotAssets.orbit}
          className="-left-12 -top-12 bottom-auto right-auto w-[min(28%,150px)] max-sm:-left-6"
        />
        <div className="relative z-[1] flex h-12 items-center justify-between border-b border-black/10 px-6 dark:border-white/15">
          <div className="flex gap-2">
            <i className="h-3 w-3 rounded-full bg-[#d9dee8]" />
            <i className="h-3 w-3 rounded-full bg-[#c6ccd8]" />
          </div>
          <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#918797]">
            QID ORBIT CONSOLE
          </p>
        </div>

        <div className="relative z-[1] grid gap-4 px-6 py-6">
          <div className="flex items-start gap-3 pl-6 max-sm:pl-0">
            <span className="mt-12 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-white/10">
              <img src={mascotAssets.orbit} alt="" className="h-7 w-7 object-contain" />
            </span>
            <p className={cn(softPanel, "m-0 max-w-[420px] rounded-[18px] px-5 py-4 leading-relaxed")}>
              สวัสดีครับ ผมคือบ้อง QiD จาก Versotis ต้องการให้ช่วยอะไรครับ?
            </p>
          </div>

          <p className="ml-auto m-0 max-w-[300px] rounded-[16px] bg-[linear-gradient(135deg,#ff2d9a,#9224c7)] px-5 py-4 font-bold text-white">
            Show me Q3 sales by region.
          </p>

          <div className="flex items-start gap-3 pl-6 max-sm:pl-0">
            <span className="mt-44 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-white/10 max-sm:hidden">
              <img src={mascotAssets.orbit} alt="" className="h-7 w-7 object-contain" />
            </span>
            <div className={cn(softPanel, "w-[min(72%,280px)] rounded-[16px] p-4 max-sm:w-full")}>
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#66738a]">
                Query · Q3 sales by region
              </p>
              {[
                ["BKK", "฿4.2B", "100%"],
                ["North", "฿2.9B", "70%"],
                ["East", "฿3.5B", "84%"],
                ["South", "฿2.3B", "54%"],
              ].map(([region, value, width]) => (
                <div className="mb-2 h-8 rounded-md bg-[#f2eef6] dark:bg-white/10" key={region}>
                  <div
                    className="flex h-full items-center justify-between rounded-md bg-[linear-gradient(90deg,#e6007a,#7d2bc7)] px-3 font-mono text-sm font-bold text-white"
                    style={{ width }}
                  >
                    <span>{region}</span>
                    <span>{value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pl-6 max-sm:pl-0">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-white/10">
              <img src={mascotAssets.orbit} alt="" className="h-7 w-7 object-contain" />
            </span>
            <div className={cn(softPanel, "flex h-14 w-20 items-center justify-center gap-1.5 rounded-[16px]")}>
              <i className="h-2 w-2 rounded-full bg-[#ff65b1]" />
              <i className="h-2 w-2 rounded-full bg-[#ff1493]" />
              <i className="h-2 w-2 rounded-full bg-[#ff1493]" />
            </div>
          </div>
        </div>

        <div className="relative z-[1] mt-auto flex gap-2 border-t border-black/10 px-5 py-4 dark:border-white/15">
          <div className={cn(softPanel, muted, "flex min-h-10 flex-1 items-center rounded-md px-4")}>
            Ask QiD anything...
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-md border-0 bg-[#c012a5] text-2xl font-bold text-white" type="button" aria-label="Send">
            ↑
          </button>
        </div>
      </div>
    );
  }

  if (product.visual === "reason") {
    return (
      <div className={cn(panel, "min-h-[590px] px-7 py-8")}>
        <ProductMascot
          src={mascotAssets.reason}
          className="-right-8 -top-10 bottom-auto w-[min(27%,150px)]"
        />
        <p className="relative z-[1] m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#918797]">
          Executive briefing · Q3'26
        </p>
        <h3 className="relative z-[1] mt-3 text-[clamp(34px,4.6vw,42px)] font-bold leading-none text-[#12213d] dark:text-white">
          Cost trend & risk signal
        </h3>

        <div className="relative z-[1] mt-10 h-[190px]">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 560 190" role="img" aria-label="Cost trend chart">
            <defs>
              <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#ff1493" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#ff1493" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 150 L55 140 L110 145 L165 122 L220 130 L275 112 L330 98 L385 106 L440 78 L495 70 L560 58 L560 190 L0 190 Z" fill="url(#trendFill)" />
            <path d="M0 150 L55 140 L110 145 L165 122 L220 130 L275 112 L330 98 L385 106 L440 78 L495 70 L560 58" fill="none" stroke="#ff007f" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          </svg>
        </div>

        <div className="relative z-[1] mt-5 grid grid-cols-3 border-y border-black/10 py-5 dark:border-white/15 max-sm:grid-cols-1 max-sm:gap-4">
          {[
            ["Cloud spend", "฿4.8M", "↓ 12% vs. Q2", "text-emerald-500"],
            ["Risk index", "2.4", "Moderate", "text-[#f6d94d]"],
            ["SLA", "99.96%", "On target", "text-emerald-500"],
          ].map(([label, value, note, color], index) => (
            <div className={cn("px-5 first:pl-0 max-sm:px-0", index > 0 && "border-l border-black/10 dark:border-white/15 max-sm:border-l-0")} key={label}>
              <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#918797]">{label}</p>
              <strong className={cn("block text-[34px] leading-none", color)}>{value}</strong>
              <span className={cn("text-sm", color)}>{note}</span>
            </div>
          ))}
        </div>

        <div className="relative z-[1] mt-5 rounded-lg border border-pink-500/25 bg-pink-500/5 p-5">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff1493]">Insight</p>
          <p className="m-0 text-[17px] leading-relaxed">
            South-region churn is up 4 pts. Root cause: pricing harmonization rolled out Aug 12.
            <span className="font-bold text-[#ff1493]"> → See evidence</span>
          </p>
        </div>
      </div>
    );
  }

  if (product.visual === "vaulta") {
    return (
      <div className={cn(panel, "min-h-[430px] px-8 py-8")}>
        <ProductMascot
          src={mascotAssets.vaulta}
          className="-right-7 -top-10 bottom-auto w-[min(24%,135px)]"
        />
        <p className="relative z-[1] m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#918797]">
          Document index · 12,438 docs
        </p>
        <div className={cn(softPanel, "relative z-[1] mt-5 flex h-12 items-center gap-3 rounded-lg px-4 text-[#5c6b86]")}>
          <span className="text-2xl leading-none">⌕</span>
          <span>credit risk policy 2026</span>
        </div>
        <div className="relative z-[1] mt-6 divide-y divide-black/10 dark:divide-white/15">
          {([
            ["Credit Risk Framework v4.2", "CONFIDENTIAL", "04/12", "bg-yellow-100 text-yellow-500", false],
            ["Credit Risk Policy 2026 - Approved", "RESTRICTED", "match 0.94", "bg-pink-200 text-[#ff1493]", false],
            ["Q2 Credit Audit Findings", "CONFIDENTIAL", "match 0.78", "bg-yellow-100 text-yellow-500", false],
            ["Credit Risk - Counterparty List", "REDACTED", "- ACL", "bg-red-100 text-red-500", true],
            ["Risk Appetite Statement 2026", "INTERNAL", "match 0.61", "bg-emerald-100 text-emerald-500", false],
          ] as const).map(([doc, tag, meta, tagClass, crossed]) => (
            <div className="grid min-h-13 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 py-3" key={String(doc)}>
              <span className={cn("truncate", crossed && "text-[#8c96a8] line-through")}>{doc}</span>
              <b className={cn("rounded px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]", tagClass)}>{tag}</b>
              <span className="font-mono text-sm text-[#14233e] dark:text-white/80">{meta}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const workflowDots = [
    ["KYC verified", "14:02 · auto", "complete"],
    ["Credit pull · CB", "14:02 · auto", "complete"],
    ["Risk decision - QiD Reason", "in-flight · 2.3s", "active"],
    ["Senior officer approval", "awaiting · ฿18M tier", "queued"],
    ["Disburse to T24", "queued", "queued"],
  ] as const;

  return (
    <div className={cn(panel, "min-h-[520px] px-8 py-8")}>
      <ProductMascot
        src={mascotAssets.act}
        className="-right-8 -top-10 bottom-auto w-[min(25%,145px)]"
      />
      <p className="relative z-[1] mb-9 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#918797]">
        Workflow · Loan onboarding
      </p>

      <div className="relative z-[1]">
        <span className="absolute left-4 top-5 h-[calc(100%-2.5rem)] w-px bg-black/10 dark:bg-white/15" />
        {workflowDots.map(([step, status, state]) => (
          <div className="relative mb-8 grid grid-cols-[2.2rem_minmax(0,1fr)_auto] items-center gap-4 max-sm:grid-cols-[2.2rem_minmax(0,1fr)]" key={step}>
            <i
              className={cn(
                "relative z-[1] grid h-9 w-9 place-items-center rounded-full border not-italic",
                state === "complete" && "border-emerald-400 bg-emerald-100",
                state === "active" && "border-[#ff1493] bg-pink-200",
                state === "queued" && "border-black/10 bg-white dark:border-white/15 dark:bg-[#150f20]",
              )}
              aria-hidden="true"
            >
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full",
                  state === "complete" && "bg-emerald-500",
                  state === "active" && "bg-[#ff1493]",
                  state === "queued" && "h-1.5 w-1.5 border border-[#8c96a8] bg-transparent",
                )}
              />
            </i>
            <span className="text-[18px]">{step}</span>
            <span className="font-mono text-sm font-semibold text-[#918797] max-sm:col-start-2">{status}</span>
          </div>
        ))}
      </div>

      <div className="relative z-[1] mt-12 grid grid-cols-3 gap-6 border-t border-black/10 pt-6 dark:border-white/15 max-sm:grid-cols-1">
        {[
          ["14m", "Avg. cycle"],
          ["87%", "Straight-through"],
          ["0", "Failed last 24h"],
        ].map(([stat, label]) => (
          <div key={label}>
            <b className="block text-[30px] leading-none text-[#12213d] dark:text-white">{stat}</b>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-[#918797]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "min-h-screen overflow-x-hidden text-[#160d22] antialiased",
        language === "en" ? "font-space" : "font-thai",
        isDark
          ? "bg-[radial-gradient(circle_at_14%_8%,rgba(255,45,154,0.2),transparent_32rem),radial-gradient(circle_at_88%_18%,rgba(22,182,255,0.14),transparent_30rem),linear-gradient(180deg,#0b0612_0%,#0d0814_42%,#120a1d_100%)] text-white"
          : "bg-[radial-gradient(circle_at_15%_5%,rgba(255,45,154,0.16),transparent_32rem),radial-gradient(circle_at_85%_22%,rgba(22,182,255,0.12),transparent_30rem),linear-gradient(180deg,#fff_0%,#fbfafc_38%,#f6f1fa_100%)]",
      )}
      data-theme={theme}
      lang={language}
    >
      <header className="sticky top-0 z-20 mx-auto grid w-[min(1180px,calc(100%_-_40px))] grid-cols-[auto_auto] items-center justify-between gap-7 py-4.5 backdrop-blur-lg max-md:w-[min(100%_-_28px,1180px)] max-sm:grid-cols-1">
        <a href="#top" className="inline-flex items-center focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#ff4fa3]" aria-label="Versotis home">
          <img
            className={cn("h-auto w-[126px] drop-shadow-[0_8px_18px_rgba(0,0,0,0.06)]", isDark && "invert brightness-[1.8]")}
            src={`${assetBase}/versotis-wordmark-dark-320.webp`}
            alt="Versotis"
            width="320"
            height="153"
          />
        </a>
        <div className="flex items-center gap-2.5 max-sm:flex-wrap max-sm:justify-between">
          <div className="inline-flex rounded-full border border-black/10 bg-white/80 p-1 dark:border-white/15 dark:bg-white/10" aria-label="Language">
            {(["en", "th"] as const).map((option) => (
              <button
                className={cn(
                  "min-h-7 min-w-8.5 rounded-full border-0 bg-transparent font-mono text-xs font-semibold text-[#6c6175] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#ff4fa3] dark:text-white/65",
                  language === option && "bg-[linear-gradient(135deg,#ff2d9a,#4b1e8a)] text-white",
                )}
                key={option}
                onClick={() => setLanguage(option)}
                type="button"
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="h-9.5 w-9.5 rounded-full border border-black/10 bg-white/80 text-base text-[#6c6175] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#ff4fa3] dark:border-white/15 dark:bg-white/10 dark:text-white/70"
            onClick={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
            type="button"
            aria-label="Toggle theme"
          >
            {theme === "light" ? "☾" : "☼"}
          </button>
          <span className="max-sm:hidden">
            <Button compact href="#contact">
              {language === "en" ? "Get In Touch" : "ติดต่อเรา"}
            </Button>
          </span>
        </div>
      </header>

      <main id="top" className="mx-auto w-[min(1180px,calc(100%_-_40px))] max-md:w-[min(100%_-_28px,1180px)]">
        <section className="grid min-h-[calc(100vh-86px)] grid-cols-[minmax(0,1.02fr)_minmax(330px,0.88fr)] items-center gap-13 py-16 max-lg:grid-cols-1 max-lg:py-10" aria-labelledby="hero-title">
          <div>
            <p className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#e6007a]">{hero.eyebrow[language]}</p>
            <h1 id="hero-title" className="mb-6 mt-6 max-w-[720px] text-[clamp(48px,8vw,94px)] font-bold leading-[0.95] tracking-normal max-sm:text-[clamp(42px,15vw,64px)]">
              {language === "en" ? (
                <>
                  An AI <span className="bg-[linear-gradient(135deg,#ff2d9a,#4b1e8a)] bg-clip-text text-transparent">ecosystem</span>
                  <br />
                  not a product.
                </>
              ) : (
                hero.title[language]
              )}
            </h1>
            <p className="max-w-[720px] text-[clamp(17px,1.5vw,21px)] leading-[1.75] text-[#6c6175] dark:text-white/70">{hero.lead[language]}</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button href="#contact">{language === "en" ? "Book a demo" : "นัดหมายเพื่อชมเดโม"}</Button>
              <Button href="#products" variant="ghost">
                {language === "en" ? "See the products" : "ดูผลิตภัณฑ์ทั้งหมด"}
                <ArrowIcon />
              </Button>
            </div>
          </div>

          <div className="relative isolate grid min-h-[520px] place-items-center max-sm:min-h-[360px]" aria-label="QiD digital assistant mascot">
            <div className="absolute inset-[8%] -z-[2] rounded-full border border-black/10 bg-white/70 shadow-[0_24px_70px_rgba(37,22,55,0.13)] dark:border-white/15 dark:bg-white/10" />
            <div className="absolute inset-[12%] rounded-full border border-pink-500/25 before:absolute before:inset-[11%] before:rounded-full before:border before:border-pink-500/25 after:absolute after:inset-[23%] after:rounded-full after:border after:border-pink-500/25 motion-safe:animate-[spin_18s_linear_infinite]" />
            <img
              className="h-auto w-[min(100%,520px)] drop-shadow-[0_34px_46px_rgba(78,29,112,0.24)]"
              src={mascotAssets.hero}
              alt="QiD digital assistant mascot"
              width="820"
              height="820"
            />
            <div className="absolute bottom-[2%] left-1/2 flex min-h-16 -translate-x-1/2 flex-col items-center justify-center rounded-lg border border-black/10 bg-white/85 px-4 py-3.5 text-center shadow-[0_24px_70px_rgba(37,22,55,0.13)] dark:border-white/15 dark:bg-white/10">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#918797] text-center">QiD</span>
              <b>Your AI co-pilot</b>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-3 gap-3.5 rounded-lg border border-black/10 bg-white/80 p-6 shadow-[0_24px_70px_rgba(37,22,55,0.13)] dark:border-white/15 dark:bg-white/10 max-lg:grid-cols-1" aria-label="QiD foundation">
          {foundations.map((item) => (
            <article className="flex items-start gap-4" key={item.label}>
              <ShieldIcon />
              <div>
                <h2 className="mb-1 text-[15px] font-bold">{item.label}</h2>
                <p className="m-0 text-sm leading-relaxed text-[#6c6175] dark:text-white/70">{item.text[language]}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="py-20" id="products" aria-label="QiD products">
          {products.map((product, index) => (
            <article className="grid grid-cols-[minmax(0,0.9fr)_minmax(360px,1fr)] items-center gap-[70px] py-16 max-lg:grid-cols-1 max-lg:gap-8 max-sm:py-11" id={product.id} key={product.id}>
              <div className={cn(index % 2 === 1 && "lg:order-2")}>
                <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#918797]">
                  <i className="h-2.5 w-2.5 rounded-full shadow-[0_0_0_8px_rgba(230,0,122,0.14)]" style={{ background: product.accent }} />
                  QID · {product.number}
                </p>
                <h2 className="mb-3 mt-5 bg-[linear-gradient(135deg,#ff2d9a,#4b1e8a)] bg-clip-text text-[clamp(38px,5vw,68px)] font-bold leading-none text-transparent max-sm:text-[42px]">
                  {product.name}
                </h2>
                <p className="text-xl font-bold" style={{ color: product.accent }}>
                  {product.subtitle[language]}
                </p>
                <p className="text-[17px] leading-[1.75] text-[#6c6175] dark:text-white/70">{product.description[language]}</p>
                <ul className="mt-6 grid gap-3 p-0">
                  {product.bullets[language].map((bullet) => (
                    <li className="list-none text-[#160d22] before:mr-3 before:font-bold before:text-[#e6007a] before:content-['•'] dark:text-white" key={bullet}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn(index % 2 === 1 && "lg:order-1")}>
                <ProductVisual product={product} isDark={isDark} />
              </div>
            </article>
          ))}
        </section>

        <section className="mb-22 mt-12 flex items-center justify-between gap-8 rounded-lg border border-black/10 bg-white p-9 shadow-[0_24px_70px_rgba(37,22,55,0.13)] dark:border-white/15 dark:bg-white/10 max-sm:grid max-sm:p-5" id="contact" aria-labelledby="cta-title">
          <div>
            <h2 id="cta-title" className="mb-3.5 bg-[linear-gradient(135deg,#ff2d9a,#4b1e8a)] bg-clip-text text-[clamp(30px,4vw,52px)] font-bold leading-none text-transparent">
              {cta.title[language]}
            </h2>
            <p className="m-0 max-w-[680px] text-[17px] leading-relaxed text-[#6c6175] dark:text-white/70">{cta.text[language]}</p>
          </div>
          <Button href="mailto:contact@versotis.com">
            {language === "en" ? "Book the PoV" : "เริ่มประเมินผล PoV"}
            <ArrowIcon />
          </Button>
        </section>
      </main>

      <footer className="mx-auto grid w-[min(1180px,calc(100%_-_40px))] grid-cols-[1fr_auto] gap-8 border-t border-black/10 py-10 dark:border-white/15 max-md:w-[min(100%_-_28px,1180px)] max-sm:grid-cols-1">
        <div>
          <a href="#top" className="inline-flex items-center" aria-label="Versotis home">
            <img
              className={cn("h-auto w-[150px]", isDark && "invert brightness-[1.8]")}
              src={`${assetBase}/versotis-wordmark-dark-320.webp`}
              alt="Versotis"
              width="320"
              height="153"
            />
          </a>
          <p className="max-w-[440px] leading-relaxed text-[#6c6175] dark:text-white/70">
            {language === "en"
              ? "Strategic technology firm bridging enterprise strategy and engineering execution."
              : "บริษัทที่ปรึกษาเชิงกลยุทธ์ด้านเทคโนโลยีที่เชื่อมการวางแผนกับการลงมือทำจริง"}
          </p>
        </div>
        <div className="grid content-start gap-2.5 text-[#6c6175] dark:text-white/70">
          <a href="mailto:contact@versotis.com">contact@versotis.com</a>
          <a href="tel:+6621182378">+66 2 118 2378</a>
          <a href="https://linkedin.com/company/versotis">LinkedIn</a>
        </div>
        <div className="col-span-full text-[13px] text-[#918797]">© {currentYear} Versotis Co., Ltd. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;
