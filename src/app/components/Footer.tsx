import { Mail, Phone, Rss } from "lucide-react";
import { MetricoolTracker } from "./MetricoolTracker";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-600">
            <a
              href="mailto:jenniferkropke@gmail.com"
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <Mail className="w-4 h-4" />
              jenniferkropke@gmail.com
            </a>
            <a
              href="tel:847-691-3699"
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <Phone className="w-4 h-4" />
              847-691-3699
            </a>
            <a
              href="/api/rss.xml"
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
              title="Subscribe to RSS feed"
            >
              <Rss className="w-4 h-4" />
              RSS Feed
            </a>
          </div>
          <div className="flex flex-wrap gap-4 items-center text-sm text-gray-600"><a href="/licensing" className="hover:underline">Music licensing</a><a href="/contact" className="hover:underline">Contact</a><p className="text-gray-500">©2018–{new Date().getFullYear()} Jennifer Kropke</p></div>
        </div>
      </div>
      <MetricoolTracker />
    </footer>
  );
}
