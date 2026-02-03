import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold tracking-tight text-slate-900">
              FARMIT
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Smart agriculture platform helping farmers detect crop problems
              early and improve yields using AI.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 text-sm font-medium text-slate-900">
              Product
            </h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <Link href="#features" className="hover:text-green-700">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-green-700">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="#stats" className="hover:text-green-700">
                  Impact
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-medium text-slate-900">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <Link href="#" className="hover:text-green-700">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-green-700">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-green-700">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-sm font-medium text-slate-900">
              Legal
            </h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <Link href="#" className="hover:text-green-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-green-700">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} FARMIT. All rights reserved.
          </p>

          <p className="text-xs text-slate-400">
            Built for farmers • Designed in Africa 🌍
          </p>
        </div>
      </div>
    </footer>
  );
}
