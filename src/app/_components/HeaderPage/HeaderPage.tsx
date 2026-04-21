import React from "react";
import Link from "next/link";
import { FaChevronRight } from "react-icons/fa6";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  icon: React.ReactNode | string;
  breadcrumbs: Breadcrumb[];
}

export default function HeaderPage({
  title,
  description,
  icon,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div className="bg-linear-to-br from-green-600 via-green-500 to-green-400 text-white">
      <div className="container mx-auto px-4 py-10 sm:py-14">
        <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-white transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white font-medium">{crumb.label}</span>
              )}
              {index < breadcrumbs.length - 1 && (
                <span className="text-white/40 text-[10px]">
                  <FaChevronRight />
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30 text-3xl overflow-hidden p-2">
            {typeof icon === "string" ? (
              <img
                src={icon}
                alt={title}
                className="w-full h-full object-contain"
              />
            ) : (
              icon
            )}
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {title}
            </h1>
            {description && (
              <p className="text-white/80 mt-1 font-medium">{description}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
