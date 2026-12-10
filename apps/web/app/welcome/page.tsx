import { ArrowRightIcon, BarChart3Icon, PencilRulerIcon, SparklesIcon } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LabinatLogo from "@/images/labinat/logo-lockup-c.png";
import { getTranslate } from "@/lingodotdev/server";
import { Button } from "@/modules/ui/components/button";

export const metadata: Metadata = {
  title: "Labinat — Understand your customers",
};

const Page = async () => {
  const t = await getTranslate();

  const features = [
    {
      icon: PencilRulerIcon,
      title: t("marketing.landing.feature_no_code_editor_title"),
      description: t("marketing.landing.feature_no_code_editor_description"),
      variant: "light" as const,
    },
    {
      icon: SparklesIcon,
      title: t("marketing.landing.feature_ai_analysis_title"),
      description: t("marketing.landing.feature_ai_analysis_description"),
      variant: "dark" as const,
    },
    {
      icon: BarChart3Icon,
      title: t("marketing.landing.feature_realtime_dashboards_title"),
      description: t("marketing.landing.feature_realtime_dashboards_description"),
      variant: "light" as const,
    },
  ];

  const stats = [
    {
      value: t("marketing.landing.stats_satisfaction_value"),
      label: t("marketing.landing.stats_satisfaction"),
    },
    {
      value: t("marketing.landing.stats_monthly_responses_value"),
      label: t("marketing.landing.stats_monthly_responses"),
    },
    { value: t("marketing.landing.stats_teams_value"), label: t("marketing.landing.stats_teams") },
  ];

  return (
    <div className="bg-secondary text-ink">
      {/* NAV */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <div className="flex items-center gap-9">
          <Image src={LabinatLogo} alt="Labinat" width={130} height={26} />
          <nav className="hidden items-center gap-7 md:flex">
            <span className="text-sm font-semibold text-[#6B6456]">{t("marketing.landing.nav_product")}</span>
            <span className="text-sm font-semibold text-[#6B6456]">
              {t("marketing.landing.nav_solutions")}
            </span>
            <span className="text-sm font-semibold text-[#6B6456]">{t("marketing.landing.nav_pricing")}</span>
            <span className="text-sm font-semibold text-[#6B6456]">
              {t("marketing.landing.nav_resources")}
            </span>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth/login" className="text-sm font-semibold text-[#4A4358]">
            {t("marketing.landing.login")}
          </Link>
          <Button asChild size="default" className="rounded-xl">
            <Link href="/auth/signup">{t("marketing.landing.hero_cta_primary")}</Link>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-4xl px-8 pt-14 pb-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-brand-dark">
          <span className="size-1.5 rounded-full bg-primary" />
          {t("marketing.landing.hero_badge")}
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.15] font-extrabold tracking-tight text-ink md:text-6xl">
          {t("marketing.landing.hero_heading_line1")}
          <br />
          {t("marketing.landing.hero_heading_line2_prefix")}{" "}
          <span className="text-primary">{t("marketing.landing.hero_heading_line2_highlight")}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#5A5468]">
          {t("marketing.landing.hero_subheading")}
        </p>
        <div className="mt-8 flex justify-center gap-3.5">
          <Button asChild size="lg" className="rounded-2xl px-8 py-6 text-base">
            <Link href="/auth/signup">{t("marketing.landing.hero_cta_primary")}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-2xl border-[#E4DFD4] px-7 py-6 text-base">
            <Link href="#demo">{t("marketing.landing.hero_cta_secondary")}</Link>
          </Button>
        </div>
        <p className="mt-4 text-sm text-[#9A9384]">{t("marketing.landing.hero_no_credit_card")}</p>
      </section>

      {/* TRUSTED BY */}
      <div className="border-t border-[#EAE5DA] bg-white py-8 text-center">
        <div className="text-sm font-semibold text-[#9A9384]">{t("marketing.landing.trusted_by")}</div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-12 text-xl font-extrabold text-[#4A4358] opacity-55">
          <span>Nuqta</span>
          <span>Minassa</span>
          <span>Riwaq</span>
          <span>Suhub</span>
          <span>Baydar</span>
        </div>
      </div>

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-8 py-16">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <span className="text-sm font-bold text-primary">{t("marketing.landing.features_eyebrow")}</span>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">
            {t("marketing.landing.features_heading")}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#5A5468]">
            {t("marketing.landing.features_subheading")}
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={
                feature.variant === "dark"
                  ? "relative overflow-hidden rounded-3xl bg-ink p-8"
                  : "rounded-3xl border border-[#EAE5DA] bg-white p-8"
              }>
              <span
                className={
                  feature.variant === "dark"
                    ? "inline-flex size-[52px] items-center justify-center rounded-2xl bg-lime/15 text-lime"
                    : "inline-flex size-[52px] items-center justify-center rounded-2xl bg-accent text-primary"
                }>
                <feature.icon className="size-[26px]" strokeWidth={1.8} />
              </span>
              <h3
                className={
                  feature.variant === "dark"
                    ? "mt-5 mb-2 text-xl font-bold text-white"
                    : "mt-5 mb-2 text-xl font-bold"
                }>
                {feature.title}
              </h3>
              <p
                className={
                  feature.variant === "dark"
                    ? "text-[14.5px] leading-relaxed text-ink-muted"
                    : "text-[14.5px] leading-relaxed text-[#5A5468]"
                }>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS BAND */}
      <section className="mx-auto max-w-6xl px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[28px] bg-ink p-12 md:grid-cols-4">
          <h2 className="font-display text-3xl leading-tight font-extrabold text-white">
            {t("marketing.landing.stats_heading")}
          </h2>
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl font-extrabold text-white">{stat.value}</div>
              <div className="mt-1 text-sm text-ink-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-8 py-24 text-center">
        <h2 className="font-display text-5xl font-extrabold tracking-tight text-ink">
          {t("marketing.landing.cta_heading")}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-[#5A5468]">
          {t("marketing.landing.cta_subheading")}
        </p>
        <div className="mt-7 flex justify-center gap-3.5">
          <Button asChild size="lg" className="rounded-2xl px-8 py-6 text-base">
            <Link href="/auth/signup">
              {t("marketing.landing.cta_primary")}
              <ArrowRightIcon className="size-4 rtl:-scale-x-100" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="rounded-2xl bg-ink px-7 py-6 text-base text-white hover:bg-ink/90">
            <Link href="mailto:sales@labinat.app">{t("marketing.landing.cta_secondary")}</Link>
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink px-8 py-14">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-10">
          <div className="max-w-xs">
            <Image src={LabinatLogo} alt="Labinat" width={120} height={24} className="brightness-0 invert" />
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {t("marketing.landing.footer_tagline")}
            </p>
          </div>
          <div className="flex flex-wrap gap-16">
            <div>
              <div className="mb-3.5 text-sm font-bold text-white">
                {t("marketing.landing.footer_product_heading")}
              </div>
              <div className="flex flex-col gap-2.5 text-[13.5px] text-ink-muted">
                <span>{t("marketing.landing.footer_product_features")}</span>
                <span>{t("marketing.landing.footer_product_pricing")}</span>
                <span>{t("marketing.landing.footer_product_integrations")}</span>
                <span>{t("marketing.landing.footer_product_whats_new")}</span>
              </div>
            </div>
            <div>
              <div className="mb-3.5 text-sm font-bold text-white">
                {t("marketing.landing.footer_company_heading")}
              </div>
              <div className="flex flex-col gap-2.5 text-[13.5px] text-ink-muted">
                <span>{t("marketing.landing.footer_company_about")}</span>
                <span>{t("marketing.landing.footer_company_blog")}</span>
                <span>{t("marketing.landing.footer_company_careers")}</span>
                <span>{t("marketing.landing.footer_company_contact")}</span>
              </div>
            </div>
            <div>
              <div className="mb-3.5 text-sm font-bold text-white">
                {t("marketing.landing.footer_legal_heading")}
              </div>
              <div className="flex flex-col gap-2.5 text-[13.5px] text-ink-muted">
                <span>{t("marketing.landing.footer_legal_privacy")}</span>
                <span>{t("marketing.landing.footer_legal_terms")}</span>
                <span>{t("marketing.landing.footer_legal_security")}</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
