import React from "react";

const Footer = () => {
  return (
    <footer className="relative mt-20">
      <div
        className="footer footer-center bg-base-100/70 backdrop-blur-xl text-base-content
        border-t border-white/10 p-12 shadow-xl"
      >
        {/* BRAND */}
        <aside className="space-y-4">
          <div className="flex items-center gap-3 hover:scale-110 transition-transform duration-300">
            <h2 className="text-3xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              The Sheikh
            </h2>
          </div>

          <p className="opacity-80">
            Building modern & reliable web solutions
          </p>

          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} The Sheikh — All rights reserved
          </p>
        </aside>

        {/* SOCIAL ICONS */}
        <nav className="mt-6">
          <div className="flex gap-6">
            {/* FACEBOOK */}
            <a
            href="https://www.facebook.com/jahid.seikh.771601/"
            
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="p-3 rounded-xl bg-base-200
              hover:bg-primary hover:text-white
              hover:scale-125 hover:-translate-y-1
              hover:shadow-[0_15px_35px_rgba(0,0,0,0.35)]
              transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M22.676 0H1.326C.594 0 0 .593 0 1.326v21.348C0 23.406.594 24 1.326 24h11.495v-9.294H9.691V11.01h3.13V8.309c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.696h-3.12V24h6.116C23.406 24 24 23.406 24 22.674V1.326C24 .593 23.406 0 22.676 0" />
              </svg>
            </a>

            {/* INSTAGRAM */}
            <a
               href="https://www.instagram.com/jahi.d8987/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-3 rounded-xl bg-base-200
              hover:bg-primary hover:text-white
              hover:scale-125 hover:-translate-y-1
              hover:shadow-[0_15px_35px_rgba(0,0,0,0.35)]
              transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm4.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z" />
              </svg>
            </a>

            
            <a
              href="https://github.com/Jahidsheikh-rgb?tab=repositories"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl bg-base-200
              hover:bg-primary hover:text-white
              hover:scale-125 hover:-translate-y-1
              hover:shadow-[0_15px_35px_rgba(0,0,0,0.35)]
              transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.94.57.1.78-.25.78-.56v-2.04c-3.2.7-3.87-1.54-3.87-1.54-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.72-1.55-2.55-.29-5.23-1.27-5.23-5.66 0-1.25.45-2.27 1.19-3.07-.12-.29-.52-1.45.11-3.02 0 0 .97-.31 3.18 1.17a11.06 11.06 0 0 1 5.8 0c2.2-1.48 3.17-1.17 3.17-1.17.64 1.57.24 2.73.12 3.02.74.8 1.19 1.82 1.19 3.07 0 4.4-2.69 5.36-5.25 5.64.41.36.77 1.07.77 2.15v3.19c0 .31.2.67.79.56A11.52 11.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
              </svg>
            </a>
          </div>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
