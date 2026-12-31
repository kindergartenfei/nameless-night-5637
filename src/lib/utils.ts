import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date) {
  return Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

export function readingTime(html: string) {
  const textOnly = html.replace(/<[^>]+>/g, "");
  // 中文按字计数（约 400 字/分钟），英文按词计数（约 200 词/分钟）
  const cjkCount = (textOnly.match(/[\u3400-\u9fff\uf900-\ufaff]/g) ?? []).length;
  const wordCount = textOnly.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, " ").split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.round(cjkCount / 400 + wordCount / 200));
  return `约 ${readingTimeMinutes} 分钟阅读`;
}

export function dateRange(startDate: Date, endDate?: Date | string): string {
  const fmt = (d: Date) => `${d.getFullYear()}年${d.getMonth() + 1}月`;
  let end = "";

  if (endDate) {
    end = typeof endDate === "string" ? endDate : fmt(endDate);
  }

  return `${fmt(startDate)} - ${end}`;
}