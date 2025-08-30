import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: {
    default: "VishwaMaan Tech",
    template: "%s | VishwaMaan Tech",
  },
  description:
    "Your ultimate destination for trending tech videos, gaming, unboxings, and funny tech moments.",
  keywords: [
    "Tech Videos",
    "Gaming",
    "Unboxing",
    "Funny Tech",
    "Shorts",
    "Technology",
    "Gadgets",
  ],
  openGraph: {
    title: "VishwaMaan Tech",
    description: "Watch popular tech videos and gaming content worldwide.",
    url: "https://yourwebsite.com",
    siteName: "VishwaMaan Tech",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VishwaMaan Tech",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VishwaMaan Tech",
    description: "Tech Trends, Gaming, Unboxings & More 🚀",
    images: ["/og-image.jpg"],
    creator: "@yourhandle",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* SEO Fonts & Icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-[Inter] text-gray-900 min-h-screen flex flex-col bg-white">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-gray-300 mt-10">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* About */}
            <div>
              <h3 className="text-xl font-bold text-white">VishwaMaan Tech</h3>
              <p className="mt-3 text-sm leading-relaxed">
                Discover the latest in Tech Trends, Gaming, and Unboxings. Join our
                global community of tech enthusiasts. 🚀
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a href="/" className="hover:text-white transition">Home</a></li>
                <li><a href="/popular" className="hover:text-white transition">Popular</a></li>
                <li><a href="/gaming" className="hover:text-white transition">Gaming</a></li>
                <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold text-white">Stay Updated</h3>
              <form className="mt-3 flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 rounded-l-lg text-gray-900 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-r-lg transition"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-xs mt-2">Get the latest videos & news in your inbox.</p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} VishwaMaan Tech. All rights reserved. | Built with ❤️ using Next.js & Tailwind CSS
          </div>
        </footer>
      </body>
    </html>
  );
}
