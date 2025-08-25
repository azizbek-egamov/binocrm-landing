"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/hooks/use-language"
import Link from "next/link"

export default function HomePage() {
  const { language, setLanguage, t } = useLanguage()

  const languageOptions = [
    { code: "uz" as const, label: "Uz", name: "O'zbekcha" },
    { code: "uz-cyrl" as const, label: "Ўз", name: "Ўзбекча" },
    { code: "ru" as const, label: "Ru", name: "Русский" },
  ]

  return (
    <div className="min-h-screen relative" style={{ background: "linear-gradient(135deg, #42A5B0 0%, #2E8B8B 100%)" }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Removed complex background animations */}
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-12 bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 p-1">
              <img src="/images/bino-crm-logo.png" alt="BINO CRM Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-white font-bold text-2xl tracking-tight">BINO CRM</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3 text-white text-sm bg-white/10 rounded-full px-4 py-2 backdrop-blur-sm">
            {languageOptions.map((lang, index) => (
              <div key={lang.code} className="flex items-center">
                <button
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 rounded-full transition-all duration-300 font-semibold ${
                    language === lang.code
                      ? "text-yellow-300 bg-yellow-300/20"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                  title={lang.name}
                >
                  {lang.label}
                </button>
                {index < languageOptions.length - 1 && <span className="text-white/60 mx-1">|</span>}
              </div>
            ))}
          </div>
          <Link href="/application">
            <Button
              variant="secondary"
              className="bg-white text-teal-600 hover:bg-teal-50 font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {t("submit_application")} →
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-8xl mx-auto">
          {/* Left Content */}
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 text-white/90 text-sm bg-white/15 backdrop-blur-sm rounded-full px-5 py-3 border border-white/30">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg"></div>
                <span className="font-medium">{t("housing_sales_process")}</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-bold text-white leading-tight tracking-tight">
                {t("more_sales")}
                <br />
                <span className="bg-gradient-to-r from-white to-teal-100 bg-clip-text text-transparent">
                  {t("easier_management")}
                </span>
              </h1>
            </div>

            <p className="text-white/95 text-2xl leading-relaxed max-w-2xl font-light">
              Yangi turar-joy majmualari sotuvini boshqarishning zamonaviy tizimi — barcha ma'lumotlar va o'ziga
              xosliklar yagona platformada jamlangan.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/application">
                <Button
                  size="lg"
                  className="bg-white text-teal-600 hover:bg-teal-50 px-12 py-5 text-xl font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  {t("explore_system")} →
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Enhanced Dashboard Preview */}
          <div className="relative scale-110 lg:scale-125">
            <div className="relative transform hover:scale-105 transition-all duration-500">
              <img
                src="/images/dashboard-enhanced.png"
                alt="BINO CRM Dashboard Interface"
                className="w-full h-auto object-cover"
                style={{ background: "transparent" }}
              />

              <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 space-y-4">
                <div className="w-14 h-14 bg-emerald-500 rounded-full shadow-xl flex items-center justify-center text-white hover:scale-110 transition-transform cursor-pointer">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <div className="w-14 h-14 bg-blue-500 rounded-full shadow-xl flex items-center justify-center text-white hover:scale-110 transition-transform cursor-pointer">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="relative z-10 px-6 lg:px-12 py-20 bg-white/5 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">{t("bino_capabilities")}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                    />
                  </svg>
                ),
                title: t("sales"),
                description: t("sales_description"),
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                ),
                title: t("customer_database"),
                description: t("customer_database_description"),
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                ),
                title: t("debt_management"),
                description: t("debt_management_description"),
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                ),
                title: t("contracts"),
                description: t("contracts_description"),
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                ),
                title: t("payments"),
                description: t("payments_description"),
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                ),
                title: t("reports"),
                description: t("reports_description"),
              },
            ].map((feature, i) => (
              <Card
                key={i}
                className="p-8 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 rounded-2xl"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/80 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 lg:px-12 py-20 bg-white/10 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">{t("detailed_features_title")}</h2>
            <p className="text-white/80 text-xl max-w-3xl mx-auto">{t("detailed_features_subtitle")}</p>
          </div>

          <div className="space-y-32">
            {/* Sales Module */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 text-teal-300 text-sm bg-teal-500/20 backdrop-blur-sm rounded-full px-5 py-3 border border-teal-400/30">
                  <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse"></div>
                  <span className="font-medium">01</span>
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-white">{t("sales_module_title")}</h3>
                <p className="text-white/90 text-xl leading-relaxed">{t("sales_module_description")}</p>
                <ul className="space-y-4 text-white/80">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("sales_feature_1")}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("sales_feature_2")}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("sales_feature_3")}</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-3xl blur-3xl"></div>
                <img
                  src="/images/sales-module.png"
                  alt="Sales Module Interface"
                  className="relative w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            {/* Debt Management Module */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative lg:order-1">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-3xl blur-3xl"></div>
                <img
                  src="/images/debt-management.png"
                  alt="Debt Management Interface"
                  className="relative w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              <div className="space-y-8 lg:order-2">
                <div className="inline-flex items-center gap-3 text-emerald-300 text-sm bg-emerald-500/20 backdrop-blur-sm rounded-full px-5 py-3 border border-emerald-400/30">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="font-medium">02</span>
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-white">{t("debt_module_title")}</h3>
                <p className="text-white/90 text-xl leading-relaxed">{t("debt_module_description")}</p>
                <ul className="space-y-4 text-white/80">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("debt_feature_1")}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("debt_feature_2")}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("debt_feature_3")}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Analytics Module */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 text-blue-300 text-sm bg-blue-500/20 backdrop-blur-sm rounded-full px-5 py-3 border border-blue-400/30">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="font-medium">03</span>
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-white">{t("analytics_module_title")}</h3>
                <p className="text-white/90 text-xl leading-relaxed">{t("analytics_module_description")}</p>
                <ul className="space-y-4 text-white/80">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("analytics_feature_1")}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("analytics_feature_2")}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span>{t("analytics_feature_3")}</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
                <img
                  src="/images/analytics-dashboard.png"
                  alt="Analytics Dashboard Interface"
                  className="relative w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative z-10 px-6 lg:px-12 py-16 bg-white/5 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">{t("contact_questions")}</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center lg:justify-start gap-8">
              <a
                href="tel:+998935006888"
                className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 hover:scale-110 transition-all duration-300 cursor-pointer group"
              >
                <svg
                  className="w-8 h-8 text-white group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </a>

              <a
                href="https://t.me/binocrm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 hover:scale-110 transition-all duration-300 cursor-pointer group"
              >
                <svg
                  className="w-8 h-8 text-white group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>

              <a
                href="https://instagram.com/binocrm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 hover:scale-110 transition-all duration-300 cursor-pointer group"
              >
                <svg
                  className="w-8 h-8 text-white group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-4.358-.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.205.013 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.073 4.948.073 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>

            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">{t("free_consultation")}</h3>
              <form className="space-y-6">
                <div>
                  <input
                    type="tel"
                    placeholder={t("phone_placeholder")}
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-white text-teal-600 hover:bg-teal-50 font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  {t("submit")} →
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 px-6 lg:px-12 py-8 bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center shadow-lg p-1">
              <img src="/images/bino-crm-logo.png" alt="BINO CRM Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-gray-900 font-bold text-xl">BINO CRM</span>
          </div>
          <div className="text-gray-600 text-sm">© Copyright 2024 Ardentsoft</div>
        </div>
      </footer>
    </div>
  )
}
