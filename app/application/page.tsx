"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/hooks/use-language"
import Link from "next/link"
import { useState } from "react"

export default function ApplicationPage() {
  const { language, setLanguage, t } = useLanguage()
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
  })

  const languageOptions = [
    { code: "uz" as const, label: "Uz", name: "O'zbekcha" },
    { code: "uz-cyrl" as const, label: "Ўз", name: "Ўзбекча" },
    { code: "ru" as const, label: "Ru", name: "Русский" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "linear-gradient(135deg, #42A5B0 0%, #2E8B8B 100%)" }}
    >
      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-12 bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 p-1">
              <img src="/images/bino-crm-logo.png" alt="BINO CRM Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-white font-bold text-2xl tracking-tight">BINO CRM</span>
          </Link>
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

      {/* Main Content */}
      <main className="relative z-10 px-6 lg:px-12 flex-1 flex items-center justify-center">
        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-8xl mx-auto w-full">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              {t("explore_system")}
            </h1>
            <p className="text-white/95 text-xl leading-relaxed max-w-2xl">{t("application_description")}</p>
          </div>

          {/* Right Content - Application Form */}
          <div className="relative">
            <Card className="p-8 bg-white rounded-3xl shadow-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("fill_form")}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t("full_name")}</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    placeholder={t("full_name_placeholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t("phone_number")}</label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    placeholder={t("phone_placeholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  {t("submit_application")}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 lg:px-12 py-8 bg-white mt-auto">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center shadow-lg p-1">
              <img src="/images/bino-crm-logo.png" alt="BINO CRM Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-gray-900 font-bold text-xl">BINO CRM</span>
          </Link>
          <div className="text-gray-600 text-sm">© Copyright 2024 Ardentsoft</div>
        </div>
      </footer>
    </div>
  )
}
