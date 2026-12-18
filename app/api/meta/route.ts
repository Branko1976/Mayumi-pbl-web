import { NextResponse } from "next/server";
import { CASE_META, STEPS } from "@/data/case.js";
import { LANGUAGES } from "@/data/languages.js";

export async function GET() {
  return NextResponse.json({
    meta: CASE_META,
    steps: (STEPS as { key: string; order: number; label: string; settingNote: string; availableCharacters: string[]; casePdf?: string; casePage?: number; clipStart?: number }[]).map((s) => ({
      key: s.key,
      order: s.order,
      label: s.label,
      settingNote: s.settingNote,
      availableCharacters: s.availableCharacters,
      casePdf: s.casePdf,
      casePage: s.casePage,
      clipStart: s.clipStart,
    })),
    languages: LANGUAGES,
  });
}
