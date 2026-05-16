export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  keywords: string;
}

export const categories = [
  { id: "all", label: "All Tools" },
  { id: "pdf", label: "PDF Tools" },
  { id: "image", label: "Image Tools" },
  { id: "ai", label: "AI & Text" },
  { id: "calculator", label: "Calculators" },
  { id: "converter", label: "Converters" },
  { id: "developer", label: "Developer" },
  { id: "security", label: "Security" },
  { id: "social", label: "Social Media" },
  { id: "productivity", label: "Productivity" },
];

export const tools: Tool[] = [
  // Calculators
  { slug: "age-calculator", name: "Age Calculator", description: "Calculate exact age in years, months, days from date of birth", category: "calculator", icon: "🎂", keywords: "age calculator" },
  { slug: "loan-calculator", name: "Loan Calculator", description: "Calculate monthly EMI, total interest and payment for any loan", category: "calculator", icon: "🏦", keywords: "loan calculator" },
  { slug: "bmi-calculator", name: "BMI Calculator", description: "Calculate Body Mass Index instantly with health indicators", category: "calculator", icon: "⚖️", keywords: "bmi calculator" },
  { slug: "percentage-calculator", name: "Percentage Calculator", description: "Calculate percentages, increase, decrease and percentage difference", category: "calculator", icon: "📊", keywords: "percentage calculator" },
  { slug: "gpa-calculator", name: "GPA Calculator", description: "Calculate your GPA from grades and credit hours", category: "calculator", icon: "🎓", keywords: "gpa calculator" },
  { slug: "tip-calculator", name: "Tip Calculator", description: "Calculate tip amount and split bill between people", category: "calculator", icon: "💰", keywords: "tip calculator" },
  { slug: "compound-interest", name: "Compound Interest Calculator", description: "See how your money grows with compound interest over time", category: "calculator", icon: "📈", keywords: "compound interest calculator" },
  { slug: "tax-calculator", name: "Global Tax Calculator", description: "Calculate income tax based on your country's tax brackets and rates", category: "calculator", icon: "💵", keywords: "tax calculator income tax" },

  // Text & AI
  { slug: "word-counter", name: "Word Counter", description: "Count words, characters, sentences and paragraphs instantly", category: "ai", icon: "📝", keywords: "word counter online" },
  { slug: "character-counter", name: "Character Counter", description: "Count characters with and without spaces for any text", category: "ai", icon: "🔤", keywords: "character counter" },
  { slug: "case-converter", name: "Case Converter", description: "Convert text to UPPER, lower, Title Case, camelCase and more", category: "ai", icon: "🔡", keywords: "text case converter" },
  { slug: "lorem-ipsum", name: "Lorem Ipsum Generator", description: "Generate placeholder dummy text for designs and layouts", category: "ai", icon: "📄", keywords: "lorem ipsum generator" },
  { slug: "grammar-checker", name: "Grammar Checker", description: "Check and fix grammar errors in your text for free", category: "ai", icon: "✅", keywords: "grammar checker free" },
  { slug: "ai-humanizer", name: "AI Text Humanizer", description: "Make AI-generated text sound more natural and human", category: "ai", icon: "🤖", keywords: "humanize ai text" },
  { slug: "readability-score", name: "Readability Score", description: "Check Flesch reading ease score of your text", category: "ai", icon: "📖", keywords: "readability score checker" },
  { slug: "text-diff", name: "Text Diff Checker", description: "Compare two texts and highlight the differences", category: "ai", icon: "🔍", keywords: "text diff online" },
  { slug: "remove-duplicates", name: "Remove Duplicate Lines", description: "Remove duplicate lines from any list or text instantly", category: "ai", icon: "🗑️", keywords: "remove duplicate lines online" },

  // Developer
  { slug: "json-formatter", name: "JSON Formatter", description: "Format, validate and beautify JSON data with syntax highlighting", category: "developer", icon: "⚙️", keywords: "json formatter online" },
  { slug: "base64", name: "Base64 Encoder / Decoder", description: "Encode or decode Base64 strings instantly", category: "developer", icon: "🔐", keywords: "base64 encode decode online" },
  { slug: "url-encoder", name: "URL Encoder / Decoder", description: "Encode or decode URLs and query string parameters", category: "developer", icon: "🔗", keywords: "url encode decode online" },
  { slug: "uuid-generator", name: "UUID Generator", description: "Generate random UUIDs (v4) instantly — one or in bulk", category: "developer", icon: "🆔", keywords: "uuid generator" },
  { slug: "regex-tester", name: "Regex Tester", description: "Test and debug regular expressions with live match highlighting", category: "developer", icon: "🧩", keywords: "regex tester online" },
  { slug: "jwt-decoder", name: "JWT Decoder", description: "Decode and inspect JSON Web Token payload and header", category: "developer", icon: "🔑", keywords: "jwt decoder online" },
  { slug: "html-entity-encoder", name: "HTML Entity Encoder", description: "Encode or decode HTML entities in text", category: "developer", icon: "📋", keywords: "html entity encoder" },
  { slug: "markdown-preview", name: "Markdown Previewer", description: "Write Markdown and preview the rendered HTML in real time", category: "developer", icon: "📃", keywords: "markdown editor online" },

  // Converters
  { slug: "currency-converter", name: "Currency Converter", description: "Convert between 160+ world currencies with live exchange rates", category: "converter", icon: "💱", keywords: "currency converter" },
  { slug: "unit-converter", name: "Unit Converter", description: "Convert length, weight, temperature, volume and more", category: "converter", icon: "📐", keywords: "unit converter" },
  { slug: "hex-to-rgb", name: "HEX to RGB Converter", description: "Convert HEX color codes to RGB and HSL values", category: "converter", icon: "🎨", keywords: "hex to rgb converter" },
  { slug: "binary-converter", name: "Binary Converter", description: "Convert between binary, decimal, hexadecimal and octal", category: "converter", icon: "💻", keywords: "binary to decimal converter" },
  { slug: "timezone-converter", name: "Time Zone Converter", description: "Convert time between any world time zones", category: "converter", icon: "🌍", keywords: "time zone converter" },
  { slug: "px-to-rem", name: "PX to REM Converter", description: "Convert CSS pixel values to REM units for responsive design", category: "converter", icon: "📱", keywords: "px to rem converter" },

  // Security
  { slug: "my-ip", name: "What Is My IP", description: "Find your public IP address, location and ISP info instantly", category: "security", icon: "🌐", keywords: "what is my ip address" },
  { slug: "password-generator", name: "Password Generator", description: "Generate strong, secure random passwords instantly", category: "security", icon: "🔒", keywords: "strong password generator" },
  { slug: "password-strength", name: "Password Strength Checker", description: "Check how strong and secure your password is", category: "security", icon: "🛡️", keywords: "password strength checker" },
  { slug: "hash-generator", name: "Hash Generator", description: "Generate MD5, SHA-1, SHA-256 and SHA-512 hashes from text", category: "security", icon: "#️⃣", keywords: "md5 sha256 hash generator" },

  // Social Media
  { slug: "qr-code-generator", name: "QR Code Generator", description: "Generate free QR codes for URLs, text, email or phone", category: "social", icon: "📷", keywords: "qr code generator free" },
  { slug: "yt-thumbnail", name: "YouTube Thumbnail Downloader", description: "Download YouTube video thumbnails in HD quality for free", category: "social", icon: "▶️", keywords: "youtube thumbnail downloader" },
  { slug: "hashtag-counter", name: "Hashtag Counter", description: "Count hashtags in text and check social media character limits", category: "social", icon: "#️⃣", keywords: "hashtag counter" },
  { slug: "twitter-counter", name: "Twitter Character Counter", description: "Count characters for tweets with 280 char limit indicator", category: "social", icon: "🐦", keywords: "tweet character counter" },

  // Productivity
  { slug: "pomodoro", name: "Pomodoro Timer", description: "Focus timer with 25-minute work sessions and break reminders", category: "productivity", icon: "🍅", keywords: "pomodoro timer online" },
  { slug: "countdown-timer", name: "Countdown Timer", description: "Set a custom countdown timer for any event or task", category: "productivity", icon: "⏱️", keywords: "countdown timer online" },
  { slug: "stopwatch", name: "Stopwatch Online", description: "Free online stopwatch with lap time tracking", category: "productivity", icon: "⏲️", keywords: "stopwatch online" },
  { slug: "random-name-picker", name: "Random Name Picker", description: "Randomly pick a name from a list — great for classrooms", category: "productivity", icon: "🎯", keywords: "random name picker" },
];

export function getRelatedTools(currentSlug: string, category: string, count = 4): Tool[] {
  return tools
    .filter((t) => t.slug !== currentSlug && t.category === category)
    .slice(0, count);
}

export function generateToolMetadata(slug: string) {
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: `${tool.name} — Free Online Tool`,
    description: `${tool.description}. Free, no sign-up required. Works instantly in your browser.`,
    keywords: `${tool.keywords}, free online tool, ${tool.name.toLowerCase()}`,
    openGraph: {
      title: `${tool.name} — Free Online Tool | ToolNest`,
      description: `${tool.description}. 100% free, no downloads, no sign-up.`,
      type: "website" as const,
      siteName: "ToolNest",
    },
    twitter: {
      card: "summary" as const,
      title: `${tool.name} — ToolNest`,
      description: tool.description,
    },
  };
}
