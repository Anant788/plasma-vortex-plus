import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer({ footerLinks }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050506] border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold tracking-tight text-white">
              fintech-dashboard-base
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-6">
            {footerLinks?.map((link) => (
              <Link
                key={link.route}
                to={link.route}
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors duration-300"
              aria-label="Twitter"
            >
              <Icon name="Twitter" className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Icon name="Linkedin" className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors duration-300"
              aria-label="GitHub"
            >
              <Icon name="Github" className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} fintech-dashboard-base. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}