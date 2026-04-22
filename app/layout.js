import "./globals.css";

export const metadata = {
  title: "Pralipta Swain — Full-Stack Developer | Node.js & MongoDB Expert",
  description:
    "Freelance full-stack developer specializing in scalable Node.js backends, MongoDB architectures, and REST APIs. Hire me to build your next product.",
  keywords: [
    "full-stack developer",
    "node.js freelancer",
    "mongodb expert",
    "backend engineer",
    "api developer",
    "freelance developer",
  ],
  openGraph: {
    title: "Pralipta Swain — Full-Stack Developer for Hire",
    description:
      "Building fast, reliable Node.js & MongoDB backends for startups and businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
