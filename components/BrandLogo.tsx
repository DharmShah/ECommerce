import React from "react";

interface BrandLogoProps {
    size?: "sm" | "md" | "lg";
    showName?: boolean;
    className?: string;
}

export const COMPANY_NAME = "GlassShield";

export default function BrandLogo({
    size = "md",
    showName = false,
    className = "",
}: BrandLogoProps) {
    const iconSize =
        size === "lg" ? "w-24 h-16" : size === "sm" ? "w-10 h-7" : "w-14 h-10";

    return (
        <div className={`inline-flex flex-col items-center justify-center ${className}`}>
            <svg
                viewBox="0 0 120 76"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`${iconSize} text-slate-900`}
                aria-label={`${COMPANY_NAME} logo`}
            >
                <path
                    d="M32 62C18.745 62 8 51.926 8 39.5C8 28.43 16.53 19.222 27.83 17.343C32.35 8.234 42.19 2 53.5 2C66.98 2 78.31 10.88 81.53 22.92C83.58 22.32 85.75 22 88 22C101.255 22 112 31.85 112 44C112 53.941 103.941 62 94 62H32Z"
                    fill="#ffffff"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                />
                {/* Subtle tempered-glass reflection lines inside the cloud emblem */}
                <path
                    d="M44 26L58 48M56 22L72 48"
                    stroke="#0284c7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                />
            </svg>
            {showName && (
                <span
                    className={`mt-1.5 font-bold tracking-tight text-slate-900 ${
                        size === "lg" ? "text-2xl" : "text-sm"
                    }`}
                >
                    {COMPANY_NAME}
                </span>
            )}
        </div>
    );
}
