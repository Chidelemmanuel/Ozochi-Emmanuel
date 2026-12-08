// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import { ThemeProvider } from "next-themes";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Ozochi Emmanuel || Frontend Engineer || Developer Portfolio",
//   description: `Ozochi Emmanuel is a Frontend Engineer skilled in HTML,
//   CSS, JavaScript (ES6+), and React. He builds clean, responsive, and
//   user-friendly web interfaces, focusing on maintainable code, performance
//   optimization, and modern frontend best practices. Passionate about delivering
//   thoughtful design and development for high-quality web applications.`,
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body
//          className={`${geistSans.variable} ${geistMono.variable} antialiased
//         bg-white dark:bg-black text-black dark:text-white`}
//       >
//         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
//           {children}
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }


import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://ozochiemmanuel.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ozochi Emmanuel | Frontend Engineer (Web & Mobile)",
    template: "%s | Ozochi Emmanuel",
  },
  description:
    "Ozochi Emmanuel is a Frontend Engineer specializing in React, Next.js, TypeScript, HTML, and CSS—building clean, responsive, and high-performance web applications.",
  keywords: [
    "Ozochi Emmanuel",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "JavaScript",
    "TypeScript",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Ozochi Emmanuel", url: siteUrl }],
  creator: "Ozochi Emmanuel",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Ozochi Emmanuel Portfolio",
    title: "Ozochi Emmanuel | Frontend Engineer (Web & Mobile)",
    description:
      "Frontend Engineer building clean, responsive, and user-friendly web interfaces with React Native, Expo, React, Next.js, and modern web standards.",
    images: [
      {
        url: "/passport.jpg",
        width: 1200,
        height: 630,
        alt: "Ozochi Emmanuel - Frontend Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ozochi Emmanuel | Frontend Engineer (Web & Mobile) ",
    description:
      "Frontend Engineer building clean, responsive, and user-friendly web interfaces with React Native, Expo, React, Next.js, and modern web standards.",
    images: ["/passport.jpg"],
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ozochi Emmanuel",
    url: siteUrl,
    jobTitle: "Frontend Engineer",
    knowsAbout: [
      "HTML",
      "CSS",
      "TailwindCSS",
      "JavaScript",
      "TypeScript",
      "React-Native",
      "Expo",
      "React",
      "Next.js",
      "Web Performance Optimization",
    ],
    sameAs: [
      // Replace with your real profile URLs
      "https://github.com/Chidelemmanuel",
      "https://www.linkedin.com/in/emmanuel-ozochi-45b835247/",
      "https://x.com/Ozoronebillion",
    ],

    verification: {
      // google: "YOUR_GOOGLE_VERIFICATION_TOKEN",
      other: {
        // "msvalidate.01": "3EA1654BBADD2CAAF12EF396318BD94D", // from Bing webMaster
      },
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased 
        bg-white dark:bg-black text-black dark:text-white`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}