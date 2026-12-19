import { Link } from "react-router-dom";
import logo from "../../Images/logo.webp";

export default function Footer() {
  return (
    <footer className="border-t border-amber-400/70 bg-gradient-to-r from-sky-200 via-sky-100 to-sky-300 text-slate-800">
      <div className="mx-auto w-full max-w-7xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          {/* Brand */}
          <div className="mb-6 md:mb-0">
            <a href="/" className="flex items-center">
              <img
                src={logo}
                className="h-15 w-15 me-3 rounded-full object-cover ring-2 ring-amber-400/90 shadow-[0_0_18px_rgba(245,205,92,0.35)]"
                alt="Skilled Global Logo"
              />
              <span className="self-center whitespace-nowrap text-2xl font-bold tracking-wide text-amber-700">
                Skilled Global
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-800">
              Empowering Skilled Professionals worldwide for active working opportunities.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-amber-700">
                Resources
              </h2>
              <ul className="space-y-3 font-medium text-slate-800">
                <li>
                  <Link to="/" className="transition-colors hover:text-amber-800 hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/skilled-talent"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Skilled Talent
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-amber-700">
                Company
              </h2>
              <ul className="space-y-3 font-medium text-slate-800">
                <li>
                  <Link
                    to="/partners"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Partner With Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our-partner"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Our Partner
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Skilled-Ventures"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Skilled Ventures
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-amber-700">
                Legal
              </h2>
              <ul className="space-y-3 font-medium text-slate-800">
                <li>
                  <Link
                    to="/privacy-policy"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-and-conditions"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/disclaimer"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    Disclaimer
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-amber-800 hover:underline"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-6 border-amber-300/70 sm:mx-auto lg:my-8" />

        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-slate-800 sm:text-center">
            © {new Date().getFullYear()}{" "}
            <a href="/" className="font-semibold text-amber-700 transition-colors hover:text-amber-800 hover:underline">
              Skilled Global LLC
            </a>
            . All rights reserved.
          </span>

          {/* Social Icons */}
          <div className="flex mt-4 sm:justify-center sm:mt-0 gap-5">
            <a href="#" className="text-slate-800 transition-colors hover:text-amber-700">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a href="#" className="text-slate-800 transition-colors hover:text-amber-700">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/watch?v=4XlbYHMixfE"
              target="_blank"
              rel="noreferrer"
              aria-label="Skilled Global on YouTube"
              className="text-slate-800 transition-colors hover:text-amber-700"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418c-.86.23-1.538.908-1.768 1.768C2 7.746 2 12 2 12s0 4.254.418 5.814c.23.86.908 1.538 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.504 2.504 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814ZM10 15.464V8.536L16 12l-6 3.464Z" />
              </svg>
            </a>
            <a href="#" className="text-slate-800 transition-colors hover:text-amber-700">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 1 0 10 10A10.009 10.009 0 0 0 12 2Zm6.613 4.614a8.523 8.523 0 0 1 1.93 5.32 20.093 20.093 0 0 0-5.949-.274c-.059-.149-.122-.292-.184-.441a23.879 23.879 0 0 0-.566-1.239 11.41 11.41 0 0 0 4.769-3.366ZM10 3.707a8.82 8.82 0 0 1 2-.238 8.5 8.5 0 0 1 5.664 2.152 9.608 9.608 0 0 1-4.476 3.087A45.755 45.755 0 0 0 10 3.707Zm-6.358 6.555a8.57 8.57 0 0 1 4.73-5.981 53.99 53.99 0 0 1 3.168 4.941 32.078 32.078 0 0 1-7.9 1.04h.002Zm2.01 7.46a8.51 8.51 0 0 1-2.2-5.707v-.262a31.641 31.641 0 0 0 8.777-1.219c.243.477.477.964.692 1.449-.114.032-.227.067-.336.1a13.569 13.569 0 0 0-6.942 5.636l.009.003ZM12 20.556a8.508 8.508 0 0 1-5.243-1.8 11.717 11.717 0 0 1 6.7-5.332.509.509 0 0 1 .055-.02 35.65 35.65 0 0 1 1.819 6.476 8.476 8.476 0 0 1-3.331.676Zm4.772-1.462A37.232 37.232 0 0 0 15.113 13a12.513 12.513 0 0 1 5.321.364 8.56 8.56 0 0 1-3.66 5.73h-.002Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
