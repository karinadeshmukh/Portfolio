import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PROJECTS, SITE_CONFIG, SKILL_GROUPS } from "@/data/portfolio";
import "./globals.css";

const serifFont = Fraunces({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.website),
  title: {
    default: `${SITE_CONFIG.name} — Software Developer | Java, Spring Boot & AI`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Minimal developer portfolio of Karina Deshmukh, B.Tech CS student at MIT ADT University Pune (CGPA 8.37/10) building Java, Spring Boot, FastAPI, Next.js 15, and AI infrastructure systems.",
  keywords: [
    "Karina Deshmukh",
    "Software Developer Pune",
    "Java Spring Boot Developer",
    "AI Infrastructure Engineer",
    "Full-Stack Developer Next.js",
    "LLM Gateway",
    "Spring Cloud Gateway",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "MIT ADT University",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.github }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: SITE_CONFIG.website,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.website,
    title: `${SITE_CONFIG.name} — Backend, AI Systems & Full-Stack Portfolio`,
    description:
      "Explore Karina Deshmukh's portfolio: Multi-Tenant LLM Gateway, AI PR Risk Analyzer, AutoRecruit AI, and core engineering skills.",
    siteName: `${SITE_CONFIG.name} Portfolio`,
    images: [
      {
        url: "/profile.png",
        width: 800,
        height: 800,
        alt: `${SITE_CONFIG.name} — Software Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Java, Spring Boot & AI Full-Stack Developer`,
    description:
      "B.Tech CS (8.37 CGPA) building resilient backend microservices, LLM gateways, and full-stack Next.js platforms.",
    images: ["/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const allSkills = SKILL_GROUPS.flatMap((group) => group.items);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.website}/#person`,
        name: SITE_CONFIG.name,
        jobTitle: "Software Developer",
        description: SITE_CONFIG.summary,
        email: `mailto:${SITE_CONFIG.email}`,
        url: SITE_CONFIG.website,
        image: `${SITE_CONFIG.website}/profile.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: SITE_CONFIG.university,
        },
        sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
        knowsAbout: allSkills,
      },
      {
        "@type": "ItemList",
        name: "Featured Engineering Projects",
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.summary,
            programmingLanguage: project.tech.slice(0, 4),
            codeRepository: project.githubUrl,
            author: { "@id": `${SITE_CONFIG.website}/#person` },
          },
        })),
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <body className="paper-grid min-h-screen antialiased selection:bg-[#f9c8e4] selection:text-[#18181b]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
