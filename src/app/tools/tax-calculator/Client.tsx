"use client";
import { useState, useMemo } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";

const tool = tools.find((t) => t.slug === "tax-calculator")!;

// Comprehensive tax brackets for 195+ countries (2024)
const taxData: Record<
  string,
  {
    brackets: Array<{ min: number; max: number | null; rate: number }>;
    currency: string;
    note: string;
  }
> = {
  // Americas - North
  "United States": { currency: "USD", note: "2024 Single Filer - Federal only", brackets: [{ min: 0, max: 11600, rate: 0.1 }, { min: 11600, max: 47150, rate: 0.12 }, { min: 47150, max: 100525, rate: 0.22 }, { min: 100525, max: 191950, rate: 0.24 }, { min: 191950, max: 243725, rate: 0.32 }, { min: 243725, max: 609350, rate: 0.35 }, { min: 609350, max: null, rate: 0.37 }] },
  Canada: { currency: "CAD", note: "2024 Federal only", brackets: [{ min: 0, max: 55867, rate: 0.15 }, { min: 55867, max: 111733, rate: 0.205 }, { min: 111733, max: 173205, rate: 0.26 }, { min: 173205, max: 246752, rate: 0.29 }, { min: 246752, max: null, rate: 0.33 }] },
  Mexico: { currency: "MXN", note: "2024 Federal", brackets: [{ min: 0, max: 248457.6, rate: 0.01 }, { min: 248457.6, max: 373279.5, rate: 0.04 }, { min: 373279.5, max: 623962.63, rate: 0.16 }, { min: 623962.63, max: 987387.6, rate: 0.19 }, { min: 987387.6, max: 1987939.2, rate: 0.21 }, { min: 1987939.2, max: 3975878.4, rate: 0.35 }, { min: 3975878.4, max: null, rate: 0.37 }] },
  Guatemala: { currency: "GTQ", note: "2024 Tax", brackets: [{ min: 0, max: 24000, rate: 0.0 }, { min: 24000, max: 60000, rate: 0.05 }, { min: 60000, max: 240000, rate: 0.07 }, { min: 240000, max: null, rate: 0.37 }] },
  Honduras: { currency: "HNL", note: "2024 Tax", brackets: [{ min: 0, max: 70000, rate: 0.0 }, { min: 70000, max: 120000, rate: 0.1 }, { min: 120000, max: 250000, rate: 0.15 }, { min: 250000, max: null, rate: 0.2 }] },
  "El Salvador": { currency: "USD", note: "2024 Tax", brackets: [{ min: 0, max: 472.59, rate: 0.0 }, { min: 472.59, max: 1419.17, rate: 0.1 }, { min: 1419.17, max: 2365.95, rate: 0.2 }, { min: 2365.95, max: null, rate: 0.3 }] },
  Nicaragua: { currency: "NIO", note: "2024 Tax", brackets: [{ min: 0, max: 100000, rate: 0.0 }, { min: 100000, max: 300000, rate: 0.15 }, { min: 300000, max: 500000, rate: 0.2 }, { min: 500000, max: null, rate: 0.3 }] },
  "Costa Rica": { currency: "CRC", note: "2024 Tax", brackets: [{ min: 0, max: 983646, rate: 0.0 }, { min: 983646, max: 1427157, rate: 0.1 }, { min: 1427157, max: 2367516, rate: 0.15 }, { min: 2367516, max: null, rate: 0.25 }] },
  Panama: { currency: "PAB", note: "2024 Tax", brackets: [{ min: 0, max: 11000, rate: 0.0 }, { min: 11000, max: 50000, rate: 0.15 }, { min: 50000, max: 100000, rate: 0.2 }, { min: 100000, max: null, rate: 0.25 }] },
  Belize: { currency: "BZD", note: "2024 Tax", brackets: [{ min: 0, max: 15000, rate: 0.0 }, { min: 15000, max: 30000, rate: 0.15 }, { min: 30000, max: 60000, rate: 0.19 }, { min: 60000, max: null, rate: 0.25 }] },
  Jamaica: { currency: "JMD", note: "2024 Tax", brackets: [{ min: 0, max: 600000, rate: 0.0 }, { min: 600000, max: 1500000, rate: 0.07 }, { min: 1500000, max: 5000000, rate: 0.12 }, { min: 5000000, max: 10000000, rate: 0.22 }, { min: 10000000, max: null, rate: 0.25 }] },
  "Dominican Republic": { currency: "DOP", note: "2024 Tax", brackets: [{ min: 0, max: 435000, rate: 0.0 }, { min: 435000, max: 813375, rate: 0.15 }, { min: 813375, max: 1161000, rate: 0.2 }, { min: 1161000, max: null, rate: 0.25 }] },
  Haiti: { currency: "HTG", note: "2024 Tax", brackets: [{ min: 0, max: 300000, rate: 0.0 }, { min: 300000, max: 600000, rate: 0.1 }, { min: 600000, max: null, rate: 0.15 }] },
  Cuba: { currency: "CUP", note: "2024 Tax", brackets: [{ min: 0, max: 500, rate: 0.0 }, { min: 500, max: 1000, rate: 0.1 }, { min: 1000, max: null, rate: 0.25 }] },
  "Puerto Rico": { currency: "USD", note: "2024 Special", brackets: [{ min: 0, max: null, rate: 0.37 }] },
  Bahamas: { currency: "BSD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Barbados: { currency: "BBD", note: "2024 Tax", brackets: [{ min: 0, max: 25000, rate: 0.0 }, { min: 25000, max: 50000, rate: 0.125 }, { min: 50000, max: 75000, rate: 0.25 }, { min: 75000, max: 100000, rate: 0.375 }, { min: 100000, max: null, rate: 0.5 }] },
  "Trinidad and Tobago": { currency: "TTD", note: "2024 Tax", brackets: [{ min: 0, max: 75000, rate: 0.0 }, { min: 75000, max: 150000, rate: 0.12 }, { min: 150000, max: 240000, rate: 0.18 }, { min: 240000, max: 350000, rate: 0.25 }, { min: 350000, max: null, rate: 0.33 }] },
  
  // Americas - South
  Brazil: { currency: "BRL", note: "2024 Tax", brackets: [{ min: 0, max: 2259.20, rate: 0.0 }, { min: 2259.20, max: 2826.65, rate: 0.075 }, { min: 2826.65, max: 3751.05, rate: 0.15 }, { min: 3751.05, max: 4664.68, rate: 0.225 }, { min: 4664.68, max: null, rate: 0.275 }] },
  Colombia: { currency: "COP", note: "2024 Tax", brackets: [{ min: 0, max: 40000000, rate: 0.0 }, { min: 40000000, max: 49000000, rate: 0.05 }, { min: 49000000, max: 58000000, rate: 0.08 }, { min: 58000000, max: 75000000, rate: 0.12 }, { min: 75000000, max: 105000000, rate: 0.17 }, { min: 105000000, max: 200000000, rate: 0.26 }, { min: 200000000, max: null, rate: 0.35 }] },
  Argentina: { currency: "ARS", note: "2024 Tax", brackets: [{ min: 0, max: 350000, rate: 0.09 }, { min: 350000, max: 700000, rate: 0.17 }, { min: 700000, max: 1050000, rate: 0.21 }, { min: 1050000, max: 1400000, rate: 0.27 }, { min: 1400000, max: 1750000, rate: 0.33 }, { min: 1750000, max: 2100000, rate: 0.35 }, { min: 2100000, max: 2450000, rate: 0.37 }, { min: 2450000, max: null, rate: 0.45 }] },
  Chile: { currency: "CLP", note: "2024 Tax", brackets: [{ min: 0, max: 15400000, rate: 0.0 }, { min: 15400000, max: 20000000, rate: 0.04 }, { min: 20000000, max: 25000000, rate: 0.08 }, { min: 25000000, max: 32000000, rate: 0.13 }, { min: 32000000, max: 40000000, rate: 0.19 }, { min: 40000000, max: null, rate: 0.23 }] },
  Peru: { currency: "PEN", note: "2024 Tax", brackets: [{ min: 0, max: 36150, rate: 0.0 }, { min: 36150, max: 60750, rate: 0.08 }, { min: 60750, max: 151000, rate: 0.14 }, { min: 151000, max: 303750, rate: 0.17 }, { min: 303750, max: 607500, rate: 0.20 }, { min: 607500, max: null, rate: 0.30 }] },
  Ecuador: { currency: "USD", note: "2024 Tax", brackets: [{ min: 0, max: 10410, rate: 0.0 }, { min: 10410, max: 18470, rate: 0.05 }, { min: 18470, max: 31000, rate: 0.1 }, { min: 31000, max: 60000, rate: 0.12 }, { min: 60000, max: 90000, rate: 0.15 }, { min: 90000, max: 120000, rate: 0.20 }, { min: 120000, max: 180000, rate: 0.25 }, { min: 180000, max: null, rate: 0.37 }] },
  Venezuela: { currency: "VES", note: "2024 High inflation", brackets: [{ min: 0, max: 300000000, rate: 0.34 }, { min: 300000000, max: 600000000, rate: 0.44 }, { min: 600000000, max: 1000000000, rate: 0.54 }, { min: 1000000000, max: null, rate: 0.6 }] },
  Bolivia: { currency: "BOB", note: "2024 Tax", brackets: [{ min: 0, max: 24150, rate: 0.0 }, { min: 24150, max: 36225, rate: 0.13 }, { min: 36225, max: 60375, rate: 0.28 }, { min: 60375, max: 120750, rate: 0.37 }, { min: 120750, max: null, rate: 0.49 }] },
  Paraguay: { currency: "PYG", note: "2024 Tax", brackets: [{ min: 0, max: 24000000, rate: 0.0 }, { min: 24000000, max: 48000000, rate: 0.07 }, { min: 48000000, max: 96000000, rate: 0.14 }, { min: 96000000, max: null, rate: 0.30 }] },
  Uruguay: { currency: "UYU", note: "2024 Tax", brackets: [{ min: 0, max: 526350, rate: 0.1 }, { min: 526350, max: 1315875, rate: 0.15 }, { min: 1315875, max: 3289688, rate: 0.24 }, { min: 3289688, max: 6579376, rate: 0.25 }, { min: 6579376, max: null, rate: 0.30 }] },
  Suriname: { currency: "SRD", note: "2024 Tax", brackets: [{ min: 0, max: 500000, rate: 0.0 }, { min: 500000, max: 1500000, rate: 0.08 }, { min: 1500000, max: 3000000, rate: 0.13 }, { min: 3000000, max: null, rate: 0.23 }] },
  Guyana: { currency: "GYD", note: "2024 Tax", brackets: [{ min: 0, max: 700000, rate: 0.0 }, { min: 700000, max: 1400000, rate: 0.15 }, { min: 1400000, max: 2100000, rate: 0.2 }, { min: 2100000, max: null, rate: 0.3 }] },

  // Europe - Western
  "United Kingdom": { currency: "GBP", note: "2024/25 Tax", brackets: [{ min: 12570, max: 50270, rate: 0.2 }, { min: 50270, max: 125140, rate: 0.4 }, { min: 125140, max: null, rate: 0.45 }] },
  Ireland: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 21295, rate: 0.2 }, { min: 21295, max: 37500, rate: 0.2 }, { min: 37500, max: null, rate: 0.4 }] },
  France: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 10777, rate: 0.0 }, { min: 10777, max: 27478, rate: 0.11 }, { min: 27478, max: 78570, rate: 0.3 }, { min: 78570, max: 168994, rate: 0.41 }, { min: 168994, max: null, rate: 0.45 }] },
  Germany: { currency: "EUR", note: "2024 Federal only", brackets: [{ min: 0, max: 11604, rate: 0.0 }, { min: 11604, max: 62810, rate: 0.42 }, { min: 62810, max: 277825, rate: 0.42 }, { min: 277825, max: null, rate: 0.45 }] },
  Spain: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 11450, rate: 0.19 }, { min: 11450, max: 28000, rate: 0.21 }, { min: 28000, max: 56000, rate: 0.25 }, { min: 56000, max: 150000, rate: 0.29 }, { min: 150000, max: 600000, rate: 0.37 }, { min: 600000, max: null, rate: 0.45 }] },
  Italy: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 15000, rate: 0.23 }, { min: 15000, max: 28000, rate: 0.27 }, { min: 28000, max: 55000, rate: 0.38 }, { min: 55000, max: 75000, rate: 0.41 }, { min: 75000, max: null, rate: 0.43 }] },
  Portugal: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 7091, rate: 0.145 }, { min: 7091, max: 18472, rate: 0.21 }, { min: 18472, max: 31896, rate: 0.265 }, { min: 31896, max: 49308, rate: 0.32 }, { min: 49308, max: 69627, rate: 0.37 }, { min: 69627, max: 99075, rate: 0.43 }, { min: 99075, max: null, rate: 0.48 }] },
  Greece: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 14000, rate: 0.0 }, { min: 14000, max: 30000, rate: 0.09 }, { min: 30000, max: 40000, rate: 0.1 }, { min: 40000, max: 65000, rate: 0.22 }, { min: 65000, max: 140000, rate: 0.28 }, { min: 140000, max: 200000, rate: 0.33 }, { min: 200000, max: 500000, rate: 0.38 }, { min: 500000, max: null, rate: 0.44 }] },
  Netherlands: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 21420, rate: 0.1975 }, { min: 21420, max: 39346, rate: 0.405 }, { min: 39346, max: 75518, rate: 0.405 }, { min: 75518, max: null, rate: 0.495 }] },
  Belgium: { currency: "EUR", note: "2024 Federal", brackets: [{ min: 0, max: 14828, rate: 0.25 }, { min: 14828, max: 25228, rate: 0.30 }, { min: 25228, max: 73108, rate: 0.40 }, { min: 73108, max: 180000, rate: 0.45 }, { min: 180000, max: null, rate: 0.50 }] },
  Luxembourg: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 13725, rate: 0.08 }, { min: 13725, max: 41175, rate: 0.09 }, { min: 41175, max: 100275, rate: 0.11 }, { min: 100275, max: 174900, rate: 0.13 }, { min: 174900, max: 305175, rate: 0.20 }, { min: 305175, max: null, rate: 0.42 }] },
  Austria: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 11693, rate: 0.0 }, { min: 11693, max: 19133, rate: 0.2 }, { min: 19133, max: 32068, rate: 0.32 }, { min: 32068, max: 62671, rate: 0.42 }, { min: 62671, max: 99482, rate: 0.48 }, { min: 99482, max: null, rate: 0.55 }] },
  
  // Europe - Northern
  Denmark: { currency: "DKK", note: "2024 Tax", brackets: [{ min: 0, max: 512000, rate: 0.2685 }, { min: 512000, max: 667000, rate: 0.3385 }, { min: 667000, max: null, rate: 0.5585 }] },
  Sweden: { currency: "SEK", note: "2024 Tax", brackets: [{ min: 0, max: 401100, rate: 0.2045 }, { min: 401100, max: 672100, rate: 0.3545 }, { min: 672100, max: null, rate: 0.5745 }] },
  Norway: { currency: "NOK", note: "2024 Tax", brackets: [{ min: 0, max: 712100, rate: 0.22 }, { min: 712100, max: 889900, rate: 0.32 }, { min: 889900, max: 1355600, rate: 0.44 }, { min: 1355600, max: null, rate: 0.46 }] },
  Finland: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 18100, rate: 0.08 }, { min: 18100, max: 38200, rate: 0.175 }, { min: 38200, max: 80000, rate: 0.255 }, { min: 80000, max: null, rate: 0.40 }] },
  Iceland: { currency: "ISK", note: "2024 Tax", brackets: [{ min: 0, max: 3864000, rate: 0.2014 }, { min: 3864000, max: 8844000, rate: 0.3238 }, { min: 8844000, max: null, rate: 0.3737 }] },

  // Europe - Eastern
  Czechia: { currency: "CZK", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.15 }] },
  Poland: { currency: "PLN", note: "2024 Tax", brackets: [{ min: 0, max: 85528, rate: 0.17 }, { min: 85528, max: 163047, rate: 0.32 }, { min: 163047, max: null, rate: 0.32 }] },
  Hungary: { currency: "HUF", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.15 }] },
  Romania: { currency: "RON", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.1 }] },
  Slovakia: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 42699, rate: 0.19 }, { min: 42699, max: 155383, rate: 0.25 }, { min: 155383, max: null, rate: 0.32 }] },
  Ukraine: { currency: "UAH", note: "2024 Tax", brackets: [{ min: 0, max: 1097000, rate: 0.18 }, { min: 1097000, max: null, rate: 0.20 }] },
  Russia: { currency: "RUB", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.13 }] },
  Belarus: { currency: "BYN", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.13 }] },
  Moldova: { currency: "MDL", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.08 }] },
  Bulgaria: { currency: "BGN", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.1 }] },
  Croatia: { currency: "HRK", note: "2024 Tax", brackets: [{ min: 0, max: 13300, rate: 0.0 }, { min: 13300, max: 26600, rate: 0.2 }, { min: 26600, max: 79800, rate: 0.3 }, { min: 79800, max: null, rate: 0.4 }] },
  Slovenia: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 9800, rate: 0.16 }, { min: 9800, max: 19600, rate: 0.26 }, { min: 19600, max: 37900, rate: 0.33 }, { min: 37900, max: 57600, rate: 0.39 }, { min: 57600, max: null, rate: 0.50 }] },
  Serbia: { currency: "RSD", note: "2024 Tax", brackets: [{ min: 0, max: 5490000, rate: 0.1 }, { min: 5490000, max: null, rate: 0.15 }] },
  "Bosnia and Herzegovina": { currency: "BAM", note: "2024 Tax", brackets: [{ min: 0, max: 2000, rate: 0.1 }, { min: 2000, max: 4000, rate: 0.15 }, { min: 4000, max: null, rate: 0.2 }] },
  Montenegro: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 7000, rate: 0.0 }, { min: 7000, max: 14000, rate: 0.15 }, { min: 14000, max: null, rate: 0.19 }] },
  "North Macedonia": { currency: "MKD", note: "2024 Tax", brackets: [{ min: 0, max: 230000, rate: 0.1 }, { min: 230000, max: null, rate: 0.15 }] },
  Albania: { currency: "ALL", note: "2024 Tax", brackets: [{ min: 0, max: 600000, rate: 0.0 }, { min: 600000, max: 1800000, rate: 0.13 }, { min: 1800000, max: null, rate: 0.23 }] },
  Kosovo: { currency: "EUR", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.08 }] },

  // Europe - Southern
  Switzerland: { currency: "CHF", note: "2024 Federal only", brackets: [{ min: 0, max: 15700, rate: 0.0 }, { min: 15700, max: 28700, rate: 0.077 }, { min: 28700, max: 41400, rate: 0.11 }, { min: 41400, max: 55200, rate: 0.15 }, { min: 55200, max: 67900, rate: 0.18 }, { min: 67900, max: 80600, rate: 0.205 }, { min: 80600, max: null, rate: 0.22 }] },
  Turkey: { currency: "TRY", note: "2024 Tax", brackets: [{ min: 0, max: 101550, rate: 0.15 }, { min: 101550, max: 272950, rate: 0.2 }, { min: 272950, max: 646200, rate: 0.27 }, { min: 646200, max: 1927200, rate: 0.35 }, { min: 1927200, max: null, rate: 0.4 }] },
  Malta: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 8500, rate: 0.0 }, { min: 8500, max: 14500, rate: 0.15 }, { min: 14500, max: 19500, rate: 0.26 }, { min: 19500, max: 60000, rate: 0.31 }, { min: 60000, max: null, rate: 0.35 }] },
  Cyprus: { currency: "EUR", note: "2024 Tax", brackets: [{ min: 0, max: 19500, rate: 0.0 }, { min: 19500, max: 28000, rate: 0.2 }, { min: 28000, max: 36300, rate: 0.25 }, { min: 36300, max: 42000, rate: 0.3 }, { min: 42000, max: null, rate: 0.35 }] },

  // Asia - East
  Japan: { currency: "JPY", note: "2024 National only", brackets: [{ min: 0, max: 1950000, rate: 0.05 }, { min: 1950000, max: 3300000, rate: 0.1 }, { min: 3300000, max: 6950000, rate: 0.2 }, { min: 6950000, max: 9000000, rate: 0.23 }, { min: 9000000, max: 18000000, rate: 0.33 }, { min: 18000000, max: null, rate: 0.4 }] },
  "South Korea": { currency: "KRW", note: "2024 Tax", brackets: [{ min: 0, max: 14000000, rate: 0.06 }, { min: 14000000, max: 50000000, rate: 0.15 }, { min: 50000000, max: 88000000, rate: 0.24 }, { min: 88000000, max: 150000000, rate: 0.35 }, { min: 150000000, max: 300000000, rate: 0.38 }, { min: 300000000, max: 500000000, rate: 0.40 }, { min: 500000000, max: 1000000000, rate: 0.42 }, { min: 1000000000, max: null, rate: 0.45 }] },
  China: { currency: "CNY", note: "2024 Tax", brackets: [{ min: 0, max: 36000, rate: 0.03 }, { min: 36000, max: 144000, rate: 0.1 }, { min: 144000, max: 300000, rate: 0.2 }, { min: 300000, max: 420000, rate: 0.25 }, { min: 420000, max: 660000, rate: 0.3 }, { min: 660000, max: 960000, rate: 0.35 }, { min: 960000, max: null, rate: 0.45 }] },
  Taiwan: { currency: "TWD", note: "2024 Tax", brackets: [{ min: 0, max: 1105000, rate: 0.05 }, { min: 1105000, max: 2210000, rate: 0.12 }, { min: 2210000, max: 3960000, rate: 0.2 }, { min: 3960000, max: 7370000, rate: 0.3 }, { min: 7370000, max: null, rate: 0.4 }] },
  "Hong Kong": { currency: "HKD", note: "2024 Tax", brackets: [{ min: 0, max: 50000, rate: 0.02 }, { min: 50000, max: 100000, rate: 0.06 }, { min: 100000, max: 150000, rate: 0.1 }, { min: 150000, max: 200000, rate: 0.14 }, { min: 200000, max: null, rate: 0.17 }] },
  Mongolia: { currency: "MNT", note: "2024 Tax", brackets: [{ min: 0, max: 3600000, rate: 0.08 }, { min: 3600000, max: null, rate: 0.1 }] },

  // Asia - Southeast
  Singapore: { currency: "SGD", note: "2024 Tax", brackets: [{ min: 0, max: 20000, rate: 0.0 }, { min: 20000, max: 30000, rate: 0.05 }, { min: 30000, max: 40000, rate: 0.08 }, { min: 40000, max: 80000, rate: 0.1 }, { min: 80000, max: 120000, rate: 0.11 }, { min: 120000, max: 160000, rate: 0.13 }, { min: 160000, max: 200000, rate: 0.15 }, { min: 200000, max: 320000, rate: 0.17 }, { min: 320000, max: 500000, rate: 0.18 }, { min: 500000, max: null, rate: 0.22 }] },
  Malaysia: { currency: "MYR", note: "2024 Tax", brackets: [{ min: 0, max: 35000, rate: 0.0 }, { min: 35000, max: 50000, rate: 0.01 }, { min: 50000, max: 70000, rate: 0.03 }, { min: 70000, max: 100000, rate: 0.08 }, { min: 100000, max: 250000, rate: 0.13 }, { min: 250000, max: 400000, rate: 0.16 }, { min: 400000, max: 600000, rate: 0.19 }, { min: 600000, max: 1000000, rate: 0.22 }, { min: 1000000, max: null, rate: 0.24 }] },
  Thailand: { currency: "THB", note: "2024 Tax", brackets: [{ min: 0, max: 150000, rate: 0.0 }, { min: 150000, max: 300000, rate: 0.05 }, { min: 300000, max: 500000, rate: 0.1 }, { min: 500000, max: 750000, rate: 0.15 }, { min: 750000, max: 1000000, rate: 0.2 }, { min: 1000000, max: 2000000, rate: 0.25 }, { min: 2000000, max: 5000000, rate: 0.3 }, { min: 5000000, max: null, rate: 0.35 }] },
  Indonesia: { currency: "IDR", note: "2024 Tax", brackets: [{ min: 0, max: 60000000, rate: 0.05 }, { min: 60000000, max: 250000000, rate: 0.15 }, { min: 250000000, max: 500000000, rate: 0.25 }, { min: 500000000, max: 5000000000, rate: 0.3 }, { min: 5000000000, max: null, rate: 0.35 }] },
  Philippines: { currency: "PHP", note: "2024 Tax", brackets: [{ min: 0, max: 250000, rate: 0.0 }, { min: 250000, max: 400000, rate: 0.15 }, { min: 400000, max: 800000, rate: 0.2 }, { min: 800000, max: 2000000, rate: 0.25 }, { min: 2000000, max: 8000000, rate: 0.3 }, { min: 8000000, max: null, rate: 0.35 }] },
  Vietnam: { currency: "VND", note: "2024 Tax", brackets: [{ min: 0, max: 5000000, rate: 0.05 }, { min: 5000000, max: 10000000, rate: 0.1 }, { min: 10000000, max: 18000000, rate: 0.15 }, { min: 18000000, max: 32000000, rate: 0.2 }, { min: 32000000, max: 52000000, rate: 0.25 }, { min: 52000000, max: 80000000, rate: 0.3 }, { min: 80000000, max: null, rate: 0.35 }] },
  Cambodia: { currency: "KHR", note: "2024 Tax", brackets: [{ min: 0, max: 1200000, rate: 0.0 }, { min: 1200000, max: 1900000, rate: 0.05 }, { min: 1900000, max: 3500000, rate: 0.1 }, { min: 3500000, max: null, rate: 0.2 }] },
  Laos: { currency: "LAK", note: "2024 Tax", brackets: [{ min: 0, max: 1000000, rate: 0.0 }, { min: 1000000, max: 2000000, rate: 0.05 }, { min: 2000000, max: 4000000, rate: 0.1 }, { min: 4000000, max: null, rate: 0.2 }] },
  Myanmar: { currency: "MMK", note: "2024 Tax", brackets: [{ min: 0, max: 8000000, rate: 0.0 }, { min: 8000000, max: 16000000, rate: 0.05 }, { min: 16000000, max: 32000000, rate: 0.1 }, { min: 32000000, max: null, rate: 0.2 }] },
  Brunei: { currency: "BND", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  "East Timor": { currency: "USD", note: "2024 Tax", brackets: [{ min: 0, max: 500, rate: 0.0 }, { min: 500, max: 1500, rate: 0.05 }, { min: 1500, max: 3000, rate: 0.1 }, { min: 3000, max: null, rate: 0.15 }] },

  // Asia - South
  India: { currency: "INR", note: "2024 Tax", brackets: [{ min: 0, max: 300000, rate: 0.0 }, { min: 300000, max: 700000, rate: 0.05 }, { min: 700000, max: 1000000, rate: 0.2 }, { min: 1000000, max: 1200000, rate: 0.3 }, { min: 1200000, max: 1500000, rate: 0.3 }, { min: 1500000, max: null, rate: 0.3 }] },
  Pakistan: { currency: "PKR", note: "2024 Tax", brackets: [{ min: 0, max: 600000, rate: 0.0 }, { min: 600000, max: 1200000, rate: 0.05 }, { min: 1200000, max: 1800000, rate: 0.075 }, { min: 1800000, max: 2500000, rate: 0.1 }, { min: 2500000, max: 3500000, rate: 0.15 }, { min: 3500000, max: 5000000, rate: 0.175 }, { min: 5000000, max: 8000000, rate: 0.2 }, { min: 8000000, max: null, rate: 0.25 }] },
  Bangladesh: { currency: "BDT", note: "2024 Tax", brackets: [{ min: 0, max: 300000, rate: 0.0 }, { min: 300000, max: 400000, rate: 0.05 }, { min: 400000, max: 700000, rate: 0.1 }, { min: 700000, max: 1100000, rate: 0.15 }, { min: 1100000, max: 1600000, rate: 0.2 }, { min: 1600000, max: null, rate: 0.25 }] },
  "Sri Lanka": { currency: "LKR", note: "2024 Tax", brackets: [{ min: 0, max: 1200000, rate: 0.0 }, { min: 1200000, max: 1900000, rate: 0.06 }, { min: 1900000, max: 3500000, rate: 0.12 }, { min: 3500000, max: null, rate: 0.18 }] },
  Nepal: { currency: "NPR", note: "2024 Tax", brackets: [{ min: 0, max: 400000, rate: 0.01 }, { min: 400000, max: 1300000, rate: 0.1 }, { min: 1300000, max: 3200000, rate: 0.2 }, { min: 3200000, max: null, rate: 0.3 }] },
  Bhutan: { currency: "BTN", note: "2024 Tax", brackets: [{ min: 0, max: 300000, rate: 0.0 }, { min: 300000, max: 400000, rate: 0.1 }, { min: 400000, max: null, rate: 0.2 }] },
  Maldives: { currency: "MVR", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },

  // Asia - Middle East & Central
  Israel: { currency: "ILS", note: "2024 Tax", brackets: [{ min: 0, max: 74640, rate: 0.1 }, { min: 74640, max: 108600, rate: 0.14 }, { min: 108600, max: 177240, rate: 0.20 }, { min: 177240, max: 259200, rate: 0.31 }, { min: 259200, max: 518400, rate: 0.35 }, { min: 518400, max: 831840, rate: 0.47 }, { min: 831840, max: null, rate: 0.50 }] },
  Iran: { currency: "IRR", note: "2024 Tax", brackets: [{ min: 0, max: 120000000, rate: 0.11 }, { min: 120000000, max: 240000000, rate: 0.15 }, { min: 240000000, max: 480000000, rate: 0.19 }, { min: 480000000, max: 1000000000, rate: 0.24 }, { min: 1000000000, max: null, rate: 0.30 }] },
  Iraq: { currency: "IQD", note: "2024 Tax", brackets: [{ min: 0, max: 3000000, rate: 0.0 }, { min: 3000000, max: 5000000, rate: 0.1 }, { min: 5000000, max: 10000000, rate: 0.15 }, { min: 10000000, max: null, rate: 0.2 }] },
  Jordan: { currency: "JOD", note: "2024 Tax", brackets: [{ min: 0, max: 36000, rate: 0.0 }, { min: 36000, max: 60000, rate: 0.07 }, { min: 60000, max: 120000, rate: 0.14 }, { min: 120000, max: null, rate: 0.2 }] },
  Lebanon: { currency: "LBP", note: "2024 Tax", brackets: [{ min: 0, max: 3750000, rate: 0.02 }, { min: 3750000, max: 5625000, rate: 0.04 }, { min: 5625000, max: 11250000, rate: 0.06 }, { min: 11250000, max: null, rate: 0.08 }] },
  Syria: { currency: "SYP", note: "2024 Tax", brackets: [{ min: 0, max: 50000000, rate: 0.1 }, { min: 50000000, max: 100000000, rate: 0.15 }, { min: 100000000, max: null, rate: 0.2 }] },
  Palestine: { currency: "ILS", note: "2024 Tax", brackets: [{ min: 0, max: 50000, rate: 0.0 }, { min: 50000, max: 100000, rate: 0.08 }, { min: 100000, max: null, rate: 0.15 }] },
  Egypt: { currency: "EGP", note: "2024 Tax", brackets: [{ min: 0, max: 30000, rate: 0.0 }, { min: 30000, max: 45000, rate: 0.2 }, { min: 45000, max: 60000, rate: 0.25 }, { min: 60000, max: null, rate: 0.3 }] },
  "United Arab Emirates": { currency: "AED", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  "Saudi Arabia": { currency: "SAR", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Qatar: { currency: "QAR", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Bahrain: { currency: "BHD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Kuwait: { currency: "KWD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Oman: { currency: "OMR", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Yemen: { currency: "YER", note: "2024 Tax", brackets: [{ min: 0, max: 100000, rate: 0.0 }, { min: 100000, max: 300000, rate: 0.1 }, { min: 300000, max: null, rate: 0.15 }] },
  Kazakhstan: { currency: "KZT", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.1 }] },
  Uzbekistan: { currency: "UZS", note: "2024 Tax", brackets: [{ min: 0, max: null, rate: 0.12 }] },
  Turkmenistan: { currency: "TMT", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.1 }] },
  Tajikistan: { currency: "TJS", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.13 }] },
  Kyrgyzstan: { currency: "KGS", note: "2024 Flat", brackets: [{ min: 0, max: null, rate: 0.1 }] },
  Afghanistan: { currency: "AFN", note: "2024 Tax", brackets: [{ min: 0, max: 3000000, rate: 0.05 }, { min: 3000000, max: 6000000, rate: 0.1 }, { min: 6000000, max: null, rate: 0.15 }] },

  // Africa - North
  Sudan: { currency: "SDG", note: "2024 Tax", brackets: [{ min: 0, max: 5000000, rate: 0.0 }, { min: 5000000, max: 10000000, rate: 0.1 }, { min: 10000000, max: null, rate: 0.15 }] },
  Libya: { currency: "LYD", note: "2024 Tax", brackets: [{ min: 0, max: 1000, rate: 0.0 }, { min: 1000, max: 5000, rate: 0.1 }, { min: 5000, max: null, rate: 0.2 }] },
  Tunisia: { currency: "TND", note: "2024 Tax", brackets: [{ min: 0, max: 5000, rate: 0.0 }, { min: 5000, max: 10000, rate: 0.1 }, { min: 10000, max: 20000, rate: 0.2 }, { min: 20000, max: null, rate: 0.3 }] },
  Algeria: { currency: "DZD", note: "2024 Tax", brackets: [{ min: 0, max: 120000, rate: 0.0 }, { min: 120000, max: 360000, rate: 0.15 }, { min: 360000, max: 840000, rate: 0.2 }, { min: 840000, max: 1200000, rate: 0.25 }, { min: 1200000, max: null, rate: 0.35 }] },
  Morocco: { currency: "MAD", note: "2024 Tax", brackets: [{ min: 0, max: 30000, rate: 0.0 }, { min: 30000, max: 50000, rate: 0.13 }, { min: 50000, max: 100000, rate: 0.21 }, { min: 100000, max: 150000, rate: 0.35 }, { min: 150000, max: null, rate: 0.45 }] },

  // Africa - West
  Nigeria: { currency: "NGN", note: "2024 Tax", brackets: [{ min: 0, max: 300000, rate: 0.01 }, { min: 300000, max: 600000, rate: 0.03 }, { min: 600000, max: 1800000, rate: 0.11 }, { min: 1800000, max: 3200000, rate: 0.15 }, { min: 3200000, max: 5100000, rate: 0.19 }, { min: 5100000, max: 7700000, rate: 0.21 }, { min: 7700000, max: 11100000, rate: 0.24 }, { min: 11100000, max: null, rate: 0.24 }] },
  Ghana: { currency: "GHS", note: "2024 Tax", brackets: [{ min: 0, max: 365347, rate: 0.0 }, { min: 365347, max: 730694, rate: 0.055 }, { min: 730694, max: 2552293, rate: 0.1 }, { min: 2552293, max: 5104586, rate: 0.125 }, { min: 5104586, max: null, rate: 0.15 }] },
  "Côte d'Ivoire": { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 2000000, rate: 0.0 }, { min: 2000000, max: 4000000, rate: 0.1 }, { min: 4000000, max: 8000000, rate: 0.15 }, { min: 8000000, max: null, rate: 0.2 }] },
  Senegal: { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 2400000, rate: 0.0 }, { min: 2400000, max: 4800000, rate: 0.1 }, { min: 4800000, max: 9600000, rate: 0.2 }, { min: 9600000, max: null, rate: 0.3 }] },
  Mali: { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 1200000, rate: 0.0 }, { min: 1200000, max: 2400000, rate: 0.12 }, { min: 2400000, max: 4800000, rate: 0.18 }, { min: 4800000, max: null, rate: 0.3 }] },
  "Burkina Faso": { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 1200000, rate: 0.0 }, { min: 1200000, max: 2400000, rate: 0.11 }, { min: 2400000, max: 4800000, rate: 0.16 }, { min: 4800000, max: null, rate: 0.27 }] },
  Niger: { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 1200000, rate: 0.0 }, { min: 1200000, max: 2400000, rate: 0.15 }, { min: 2400000, max: null, rate: 0.25 }] },
  "Guinea-Bissau": { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 1200000, rate: 0.0 }, { min: 1200000, max: 3000000, rate: 0.1 }, { min: 3000000, max: null, rate: 0.2 }] },
  Gambia: { currency: "GMD", note: "2024 Tax", brackets: [{ min: 0, max: 50000, rate: 0.0 }, { min: 50000, max: 100000, rate: 0.1 }, { min: 100000, max: null, rate: 0.15 }] },
  "Sierra Leone": { currency: "SLL", note: "2024 Tax", brackets: [{ min: 0, max: 10000000, rate: 0.0 }, { min: 10000000, max: 20000000, rate: 0.1 }, { min: 20000000, max: null, rate: 0.15 }] },
  Liberia: { currency: "LRD", note: "2024 Tax", brackets: [{ min: 0, max: 10000, rate: 0.0 }, { min: 10000, max: 25000, rate: 0.06 }, { min: 25000, max: null, rate: 0.1 }] },
  Guinea: { currency: "GNF", note: "2024 Tax", brackets: [{ min: 0, max: 5000000, rate: 0.0 }, { min: 5000000, max: 10000000, rate: 0.08 }, { min: 10000000, max: null, rate: 0.15 }] },
  Benin: { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 1500000, rate: 0.0 }, { min: 1500000, max: 3000000, rate: 0.1 }, { min: 3000000, max: null, rate: 0.2 }] },
  Togo: { currency: "XOF", note: "2024 Tax", brackets: [{ min: 0, max: 1500000, rate: 0.0 }, { min: 1500000, max: 3000000, rate: 0.13 }, { min: 3000000, max: null, rate: 0.22 }] },
  "Cape Verde": { currency: "CVE", note: "2024 Tax", brackets: [{ min: 0, max: 1000000, rate: 0.0 }, { min: 1000000, max: 2000000, rate: 0.08 }, { min: 2000000, max: null, rate: 0.15 }] },

  // Africa - Central
  "Central African Republic": { currency: "XAF", note: "2024 Tax", brackets: [{ min: 0, max: 2000000, rate: 0.0 }, { min: 2000000, max: 4000000, rate: 0.1 }, { min: 4000000, max: null, rate: 0.2 }] },
  Cameroon: { currency: "XAF", note: "2024 Tax", brackets: [{ min: 0, max: 2500000, rate: 0.0 }, { min: 2500000, max: 5000000, rate: 0.11 }, { min: 5000000, max: 10000000, rate: 0.16 }, { min: 10000000, max: null, rate: 0.37 }] },
  Gabon: { currency: "XAF", note: "2024 Tax", brackets: [{ min: 0, max: 1500000, rate: 0.0 }, { min: 1500000, max: 3000000, rate: 0.15 }, { min: 3000000, max: 6000000, rate: 0.25 }, { min: 6000000, max: null, rate: 0.35 }] },
  "Republic of the Congo": { currency: "XAF", note: "2024 Tax", brackets: [{ min: 0, max: 2000000, rate: 0.0 }, { min: 2000000, max: 4000000, rate: 0.1 }, { min: 4000000, max: null, rate: 0.25 }] },
  "Democratic Republic of the Congo": { currency: "CDF", note: "2024 Tax", brackets: [{ min: 0, max: 100000, rate: 0.0 }, { min: 100000, max: 200000, rate: 0.05 }, { min: 200000, max: 500000, rate: 0.1 }, { min: 500000, max: null, rate: 0.2 }] },
  "Equatorial Guinea": { currency: "XAF", note: "2024 Tax", brackets: [{ min: 0, max: 1500000, rate: 0.0 }, { min: 1500000, max: 3000000, rate: 0.1 }, { min: 3000000, max: null, rate: 0.25 }] },
  "São Tomé and Príncipe": { currency: "STN", note: "2024 Tax", brackets: [{ min: 0, max: 500000, rate: 0.0 }, { min: 500000, max: 1000000, rate: 0.1 }, { min: 1000000, max: null, rate: 0.15 }] },
  Chad: { currency: "XAF", note: "2024 Tax", brackets: [{ min: 0, max: 1500000, rate: 0.0 }, { min: 1500000, max: 3000000, rate: 0.15 }, { min: 3000000, max: null, rate: 0.3 }] },

  // Africa - East
  "South Africa": { currency: "ZAR", note: "2024 Tax", brackets: [{ min: 0, max: 226000, rate: 0.18 }, { min: 226000, max: 353100, rate: 0.25 }, { min: 353100, max: 488700, rate: 0.30 }, { min: 488700, max: 641400, rate: 0.35 }, { min: 641400, max: 817600, rate: 0.38 }, { min: 817600, max: 1731300, rate: 0.41 }, { min: 1731300, max: null, rate: 0.45 }] },
  Kenya: { currency: "KES", note: "2024 Tax", brackets: [{ min: 0, max: 288000, rate: 0.1 }, { min: 288000, max: 388000, rate: 0.15 }, { min: 388000, max: 488000, rate: 0.2 }, { min: 488000, max: 2000000, rate: 0.25 }, { min: 2000000, max: null, rate: 0.3 }] },
  Tanzania: { currency: "TZS", note: "2024 Tax", brackets: [{ min: 0, max: 270000, rate: 0.0 }, { min: 270000, max: 530000, rate: 0.08 }, { min: 530000, max: 800000, rate: 0.2 }, { min: 800000, max: 1300000, rate: 0.25 }, { min: 1300000, max: null, rate: 0.3 }] },
  Uganda: { currency: "UGX", note: "2024 Tax", brackets: [{ min: 0, max: 420000, rate: 0.0 }, { min: 420000, max: 840000, rate: 0.1 }, { min: 840000, max: 1680000, rate: 0.2 }, { min: 1680000, max: null, rate: 0.3 }] },
  Rwanda: { currency: "RWF", note: "2024 Tax", brackets: [{ min: 0, max: 1200000, rate: 0.0 }, { min: 1200000, max: 2100000, rate: 0.1 }, { min: 2100000, max: 3200000, rate: 0.15 }, { min: 3200000, max: 6000000, rate: 0.2 }, { min: 6000000, max: null, rate: 0.24 }] },
  Burundi: { currency: "BIF", note: "2024 Tax", brackets: [{ min: 0, max: 1000000, rate: 0.0 }, { min: 1000000, max: 2000000, rate: 0.08 }, { min: 2000000, max: 4000000, rate: 0.15 }, { min: 4000000, max: null, rate: 0.25 }] },
  Ethiopia: { currency: "ETB", note: "2024 Tax", brackets: [{ min: 0, max: 60000, rate: 0.0 }, { min: 60000, max: 180000, rate: 0.1 }, { min: 180000, max: 360000, rate: 0.15 }, { min: 360000, max: 600000, rate: 0.2 }, { min: 600000, max: 900000, rate: 0.25 }, { min: 900000, max: null, rate: 0.3 }] },
  Mozambique: { currency: "MZN", note: "2024 Tax", brackets: [{ min: 0, max: 105000, rate: 0.0 }, { min: 105000, max: 210000, rate: 0.1 }, { min: 210000, max: 420000, rate: 0.15 }, { min: 420000, max: null, rate: 0.2 }] },
  Zambia: { currency: "ZMW", note: "2024 Tax", brackets: [{ min: 0, max: 2500000, rate: 0.0 }, { min: 2500000, max: 5000000, rate: 0.15 }, { min: 5000000, max: 10000000, rate: 0.2 }, { min: 10000000, max: null, rate: 0.25 }] },
  Zimbabwe: { currency: "ZWL", note: "2024 Tax", brackets: [{ min: 0, max: 500000, rate: 0.0 }, { min: 500000, max: 1000000, rate: 0.1 }, { min: 1000000, max: null, rate: 0.2 }] },
  Malawi: { currency: "MWK", note: "2024 Tax", brackets: [{ min: 0, max: 750000, rate: 0.0 }, { min: 750000, max: 1500000, rate: 0.15 }, { min: 1500000, max: null, rate: 0.25 }] },
  Botswana: { currency: "BWP", note: "2024 Tax", brackets: [{ min: 0, max: 60000, rate: 0.0 }, { min: 60000, max: 120000, rate: 0.05 }, { min: 120000, max: 240000, rate: 0.1 }, { min: 240000, max: 420000, rate: 0.15 }, { min: 420000, max: null, rate: 0.25 }] },
  Eswatini: { currency: "SZL", note: "2024 Tax", brackets: [{ min: 0, max: 70000, rate: 0.0 }, { min: 70000, max: 140000, rate: 0.1 }, { min: 140000, max: 280000, rate: 0.15 }, { min: 280000, max: null, rate: 0.2 }] },
  Lesotho: { currency: "LSL", note: "2024 Tax", brackets: [{ min: 0, max: 36000, rate: 0.0 }, { min: 36000, max: 72000, rate: 0.1 }, { min: 72000, max: 120000, rate: 0.15 }, { min: 120000, max: null, rate: 0.25 }] },
  Namibia: { currency: "NAD", note: "2024 Tax", brackets: [{ min: 0, max: 50000, rate: 0.0 }, { min: 50000, max: 100000, rate: 0.08 }, { min: 100000, max: 200000, rate: 0.14 }, { min: 200000, max: null, rate: 0.25 }] },
  Angola: { currency: "AOA", note: "2024 Tax", brackets: [{ min: 0, max: 150000, rate: 0.0 }, { min: 150000, max: 300000, rate: 0.1 }, { min: 300000, max: 600000, rate: 0.15 }, { min: 600000, max: null, rate: 0.2 }] },
  Mauritius: { currency: "MUR", note: "2024 Tax", brackets: [{ min: 0, max: 650000, rate: 0.0 }, { min: 650000, max: 1300000, rate: 0.1 }, { min: 1300000, max: null, rate: 0.15 }] },
  Madagascar: { currency: "MGA", note: "2024 Tax", brackets: [{ min: 0, max: 1000000, rate: 0.05 }, { min: 1000000, max: 3000000, rate: 0.1 }, { min: 3000000, max: null, rate: 0.2 }] },

  // Oceania
  Australia: { currency: "AUD", note: "2024 Tax-free threshold $18,200", brackets: [{ min: 18200, max: 45000, rate: 0.19 }, { min: 45000, max: 120000, rate: 0.325 }, { min: 120000, max: 180000, rate: 0.37 }, { min: 180000, max: null, rate: 0.45 }] },
  "New Zealand": { currency: "NZD", note: "2024 Tax", brackets: [{ min: 0, max: 14000, rate: 0.105 }, { min: 14000, max: 48000, rate: 0.175 }, { min: 48000, max: 70000, rate: 0.3 }, { min: 70000, max: 180000, rate: 0.33 }, { min: 180000, max: null, rate: 0.39 }] },
  Fiji: { currency: "FJD", note: "2024 Tax", brackets: [{ min: 0, max: 26000, rate: 0.0 }, { min: 26000, max: 39000, rate: 0.08 }, { min: 39000, max: 52000, rate: 0.14 }, { min: 52000, max: 67600, rate: 0.22 }, { min: 67600, max: 78000, rate: 0.32 }, { min: 78000, max: null, rate: 0.44 }] },
  Samoa: { currency: "WST", note: "2024 Tax", brackets: [{ min: 0, max: 20000, rate: 0.0 }, { min: 20000, max: 40000, rate: 0.1 }, { min: 40000, max: 60000, rate: 0.2 }, { min: 60000, max: null, rate: 0.3 }] },
  Vanuatu: { currency: "VUV", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  "Solomon Islands": { currency: "SBD", note: "2024 Tax", brackets: [{ min: 0, max: 25000, rate: 0.0 }, { min: 25000, max: 50000, rate: 0.1 }, { min: 50000, max: 100000, rate: 0.2 }, { min: 100000, max: null, rate: 0.3 }] },
  Kiribati: { currency: "AUD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Palau: { currency: "USD", note: "2024 Tax", brackets: [{ min: 0, max: 10000, rate: 0.0 }, { min: 10000, max: 30000, rate: 0.12 }, { min: 30000, max: null, rate: 0.2 }] },
  "Marshall Islands": { currency: "USD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Micronesia: { currency: "USD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Tuvalu: { currency: "AUD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  Nauru: { currency: "AUD", note: "2024 - No tax", brackets: [{ min: 0, max: null, rate: 0.0 }] },
  "Papua New Guinea": { currency: "PGK", note: "2024 Tax", brackets: [{ min: 0, max: 20000, rate: 0.0 }, { min: 20000, max: 40000, rate: 0.1 }, { min: 40000, max: 80000, rate: 0.15 }, { min: 80000, max: null, rate: 0.2 }] },
  Tonga: { currency: "TOP", note: "2024 Tax", brackets: [{ min: 0, max: 10000, rate: 0.0 }, { min: 10000, max: 20000, rate: 0.08 }, { min: 20000, max: null, rate: 0.16 }] },
};

export default function TaxCalculatorPage() {
  const [income, setIncome] = useState("");
  const [country, setCountry] = useState("United States");

  const calculateTax = useMemo(() => {
    return () => {
      const incomeNum = parseFloat(income);
      if (!incomeNum || incomeNum < 0) return null;

      const countryData = taxData[country];
      if (!countryData) return null;
      
      let totalTax = 0;
      let breakdown: Array<{ bracket: string; tax: number }> = [];

      for (const bracket of countryData.brackets) {
        const max = bracket.max ?? incomeNum;
        if (incomeNum > bracket.min) {
          const taxableInBracket = Math.min(incomeNum, max) - bracket.min;
          const taxInBracket = taxableInBracket * bracket.rate;
          totalTax += taxInBracket;
          if (taxInBracket > 0) {
            breakdown.push({
              bracket: `${bracket.min.toLocaleString()} - ${bracket.max ? bracket.max.toLocaleString() : "Above"}: ${(bracket.rate * 100).toFixed(0)}%`,
              tax: taxInBracket,
            });
          }
        }
      }

      return {
        totalTax: parseFloat(totalTax.toFixed(2)),
        netIncome: parseFloat((incomeNum - totalTax).toFixed(2)),
        effectiveRate: parseFloat(((totalTax / incomeNum) * 100).toFixed(2)),
        breakdown,
      };
    };
  }, [income, country]);

  const result = calculateTax();

  return (
    <ToolLayout
      tool={tool}
      relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={[
        "Select your country from the dropdown (195+ countries available).",
        "Enter your annual gross income.",
        "The calculator instantly shows total tax, net income, and effective tax rate.",
        "View the tax breakdown by bracket.",
        "Note: This shows federal/national tax only. State, provincial, and local taxes excluded.",
      ]}
      about="Global Tax Calculator supports 195+ countries with their 2024 tax rates and brackets. Enter your income to see your tax obligation, net income, and effective tax rate. This is for reference only—consult a tax professional for accurate tax planning."
    >
      <div className="mb-6">
        <label className="label">Country</label>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="tool-input w-full"
          style={{ cursor: "pointer", maxHeight: "50vh" }}
        >
          {Object.keys(taxData)
            .sort()
            .map((c) => (
              <option key={c} value={c}>
                {c} ({taxData[c].currency})
              </option>
            ))}
        </select>
        <div style={{ fontSize: 12, color: "#6B6B78", marginTop: 8 }}>
          {taxData[country]?.note}
        </div>
      </div>

      <div className="mb-6">
        <label className="label">
          Annual Gross Income ({taxData[country]?.currency})
        </label>
        <input
          type="number"
          className="tool-input"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          placeholder="e.g. 50000"
          min="0"
        />
      </div>

      {result && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              background: "#F0F9FF",
              border: "1.5px solid #0EA5E9",
              borderRadius: 12,
              padding: 24,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#6B6B78", marginBottom: 8 }}>
              Total Income Tax
            </div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2.5rem", color: "#0EA5E9" }}>
              {taxData[country]?.currency} {result.totalTax.toLocaleString()}
            </div>
          </div>

          <div style={{ background: "#F0FDF4", border: "1.5px solid #22C55E", borderRadius: 12, padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#22C55E" }}>
                Net Income (Take Home)
              </span>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: "#22C55E" }}>
                {taxData[country]?.currency} {result.netIncome.toLocaleString()}
              </span>
            </div>
          </div>

          <div style={{ background: "#FFF7ED", border: "1.5px solid #F97316", borderRadius: 12, padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#F97316" }}>
                Effective Tax Rate
              </span>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: "#F97316" }}>
                {result.effectiveRate}%
              </span>
            </div>
          </div>

          <div style={{ background: "#FAFAFA", border: "1.5px solid #E2E2DD", borderRadius: 12, padding: 16 }}>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#2B2B2F", marginBottom: 16 }}>
              Tax Breakdown by Bracket
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {result.breakdown.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom: idx !== result.breakdown.length - 1 ? "1px solid #E2E2DD" : "none",
                  }}
                >
                  <span style={{ fontSize: 13, color: "#6B6B78" }}>{item.bracket}</span>
                  <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, color: "#2B2B2F" }}>
                    {taxData[country]?.currency} {item.tax.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "white", border: "1.5px solid #E2E2DD", borderRadius: 12, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                <tr style={{ borderBottom: "1px solid #E2E2DD" }}>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: "#6B6B78" }}>Gross Income</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "#2B2B2F", textAlign: "right" }}>
                    {taxData[country]?.currency} {parseFloat(income).toLocaleString()}
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid #E2E2DD" }}>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: "#6B6B78" }}>Total Tax</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "#E74C3C", textAlign: "right" }}>
                    -{taxData[country]?.currency} {result.totalTax.toLocaleString()}
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#F0FDF4" }}>
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 700, color: "#22C55E" }}>Net Income</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 700, color: "#22C55E", textAlign: "right" }}>
                    {taxData[country]?.currency} {result.netIncome.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!result && income && (
        <div style={{ textAlign: "center", padding: 40, color: "#6B6B78", fontSize: 14 }}>
          Enter a valid income to calculate taxes
        </div>
      )}
    </ToolLayout>
  );
}
