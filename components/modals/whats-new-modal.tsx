"use client";

import type React from "react";
import {
  Sparkles,
  WifiOff,
  FileText,
  Layers,
  ExternalLink,
  Check,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { useLanguage } from "@/app/contexts/language-context";
import pkg from "@/package.json";
import type { WhatsNewModalProps } from "@/types/components";

export function WhatsNewModal({ open, onOpenChange }: WhatsNewModalProps) {
  const { language } = useLanguage();

  const content = {
    title: {
      gu: `નવું શું છે v${pkg.version} માં?`,
      hi: `नया क्या है v${pkg.version} में?`,
      en: `What's New in v${pkg.version}?`,
    },
    intro: {
      gu: `દૈનિક પંચાંગ v${pkg.version} માં તમારું સ્વાગત છે! તમારા માટે લાવ્યા છીએ આ નવા સુધારાઓ:`,
      hi: `दैनिक पंचांग v${pkg.version} में आपका स्वागत है! आपके लिए लाए हैं ये नए सुधार:`,
      en: `Welcome to Dainik Panchang v${pkg.version}! Here are the latest improvements for you:`,
    },
    features: [
      {
        icon: <WifiOff className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />,
        title: {
          gu: "ઓફલાઇન-ફર્સ્ટ PWA સપોર્ટ (Offline-First PWA)",
          hi: "ऑफलाइन-फर्स्ट PWA सपोर्ट (Offline-First PWA)",
          en: "Offline-First PWA Support",
        },
        description: {
          gu: "હવે આ એપને મોબાઈલ અને ડેસ્કટોપ પર ઇન્સ્ટોલ કરી શકાય છે અને ઇન્ટરનેટ વગર પણ ઓફલાઇન ચાલે છે.",
          hi: "अब इस ऐप को मोबाइल और डेस्कटॉप पर इंस्टॉल किया जा सकता है और बिना इंटरनेट के भी ऑफलाइन चलती है।",
          en: "Installable on mobile and desktop with offline support using Serwist service worker, web manifest, and localized logo/fonts.",
        },
      },
      {
        icon: <FileText className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />,
        title: {
          gu: "તિથિ ફોર્મેટિંગ અને લાઇન સ્પેસિંગ સુધારો",
          hi: "तिथि फॉर्मेटिंग और लाइन स्पेसिंग सुधार",
          en: "Tithi Formatting & Line Spacing Fixes",
        },
        description: {
          gu: "તિથિ વિભાગની ઉપર આવતી વધારાની ડોટ લાઇન અને લાઇન સ્પેસિંગની સમસ્યા તમામ આઉટપુટમાં સુધારી છે.",
          hi: "तिथि सेक्शन के ऊपर आने वाली अतिरिक्त डॉट लाइन और लाइन स्पेसिंग की समस्या सभी आउटपुट में सुधारी गई है।",
          en: "Fixed extra dot line and line-spacing issues above the Tithi section for cleaner output across all formats.",
        },
      },
      {
        icon: <Layers className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />,
        title: {
          gu: "મોડ્યુલ સ્ટ્રક્ચર અને કોડ સુધારો",
          hi: "मॉड्यूल स्ट्रक्चर और कोड सुधार",
          en: "Module Structure & Separation",
        },
        description: {
          gu: "વધુ સારી જાળવણી માટે કોડબેઝનું સ્ટ્રક્ચર અને મોડ્યુલ અલગીકરણ સુધારવામાં આવ્યું છે.",
          hi: "बेहतर मेंटेनेंस के लिए कोडबेस का स्ट्रक्चर और मॉड्यूल सेपरेशन सुधारा गया है।",
          en: "Improved codebase organization and separation of modules for better maintainability.",
        },
      },
    ],
    verifiedBadge: {
      gu: "GitHub પર આ આવૃત્તિ અધિકૃત રીતે Verified રીલીઝ ટેગ ધરાવે છે.",
      hi: "यह संस्करण आधिकारिक रूप से GitHub पर Verified रिलीज टैग के साथ उपलब्ध है।",
      en: "This version release is cryptographically signed & verified on GitHub.",
    },
    releaseLink: {
      gu: "GitHub પર પૂર્ણ રીલીઝ નોટ્સ જુઓ",
      hi: "GitHub पर पूर्ण रिलीज नोट्स देखें",
      en: "View full release notes on GitHub",
    },
    gotIt: {
      gu: "સમજાઈ ગયું, આભાર!",
      hi: "समझ गया, धन्यवाद!",
      en: "Got it, Thanks!",
    },
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-[95vw] max-w-[620px] sm:max-w-[680px] md:max-w-[720px] max-h-[85vh] rounded-3xl p-5 sm:p-7 md:p-8 bg-card border-border shadow-2xl overflow-y-auto">
        <AlertDialogHeader className="space-y-3 pb-2 border-b border-border/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 sm:p-3 rounded-2xl bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/20">
              <Sparkles className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div>
              <AlertDialogTitle className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                {content.title[language as keyof typeof content.title] ||
                  content.title.en}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                {content.intro[language as keyof typeof content.intro] ||
                  content.intro.en}
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>

        {/* Verified Badge Notice */}
        <div className="my-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm flex items-center gap-2.5">
          <Check className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>
            {content.verifiedBadge[
              language as keyof typeof content.verifiedBadge
            ] || content.verifiedBadge.en}
          </span>
        </div>

        {/* Feature List */}
        <div className="space-y-3.5 sm:space-y-4 py-2">
          {content.features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 sm:p-3.5 rounded-2xl bg-accent/40 hover:bg-accent/70 transition-colors border border-border/40"
            >
              {feature.icon}
              <div className="space-y-0.5">
                <h4 className="text-sm font-semibold text-foreground">
                  {feature.title[language as keyof typeof feature.title] ||
                    feature.title.en}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {feature.description[
                    language as keyof typeof feature.description
                  ] || feature.description.en}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Release Link */}
        <div className="pt-2 flex justify-start">
          <a
            href={`https://github.com/RitualPlanner/Dainik-Panchang-V1/releases/tag/v${pkg.version}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-medium text-primary hover:underline flex items-center gap-1.5 transition-all"
          >
            <span>
              {content.releaseLink[
                language as keyof typeof content.releaseLink
              ] || content.releaseLink.en}
            </span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <AlertDialogFooter className="pt-4 border-t border-border/60">
          <AlertDialogAction
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto px-6 py-2.5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-semibold text-sm cursor-pointer shadow-md transition-all"
          >
            {content.gotIt[language as keyof typeof content.gotIt] ||
              content.gotIt.en}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
