import React from 'react';
import { ProjectArtworkKey } from '../types/portfolio';

interface ProjectArtworkProps {
  artworkKey: ProjectArtworkKey;
  title: string;
  customImageUrl?: string;
  className?: string;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  artworkKey,
  title,
  customImageUrl,
  className = '',
}) => {
  if (customImageUrl) {
    const isCutout = customImageUrl.includes('cutout');
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center ${
          isCutout ? '' : 'overflow-hidden shadow-[0_22px_48px_rgba(0,0,0,0.42)] dark:shadow-[0_24px_56px_rgba(0,0,0,0.85)]'
        } ${className}`}
      >
        <img
          src={customImageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          className={
            isCutout
              ? 'w-full h-full object-contain portrait-blend-mask drop-shadow-[0_0_28px_rgba(56,189,248,0.42)] brightness-[1.06] contrast-[1.06]'
              : 'w-full h-full object-cover object-top shadow-[0_22px_48px_rgba(0,0,0,0.42)] dark:shadow-[0_24px_56px_rgba(0,0,0,0.85)] brightness-[1.03] contrast-[1.04]'
          }
        />
      </div>
    );
  }

  switch (artworkKey) {
    case 'elifrent':
      return (
        <div
          className={`relative w-full h-full flex items-center justify-center p-6 sm:p-8 ${className}`}
        >
          <svg
            viewBox="0 0 640 420"
            className="w-full h-full max-h-[340px] text-[#0B0A09] dark:text-white"
            aria-label="ElifRent and QR Attendance portal diagram"
          >
            <rect
              x="48"
              y="36"
              width="320"
              height="348"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
            <line
              x1="48"
              y1="80"
              x2="368"
              y2="80"
              stroke="currentColor"
              strokeOpacity="0.16"
            />
            <text
              x="72"
              y="64"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="13"
              fontWeight="700"
            >
              ElifRent · Ghana Hostel Portal
            </text>
            {/* Hostel silhouette */}
            <path
              d="M110 218 L208 134 L306 218 L306 330 L110 330 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="184"
              y="252"
              width="48"
              height="78"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <text
              x="208"
              y="358"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.6"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="10"
            >
              NODE.JS · EXPRESS · MONGODB ATLAS
            </text>

            {/* QR Attendance Frame */}
            <rect
              x="396"
              y="36"
              width="196"
              height="348"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <text
              x="494"
              y="72"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="12"
              fontWeight="700"
            >
              QR Attendance
            </text>
            <rect
              x="434"
              y="108"
              width="120"
              height="120"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect x="448" y="122" width="32" height="32" fill="currentColor" />
            <rect x="508" y="122" width="32" height="32" fill="currentColor" />
            <rect x="448" y="182" width="32" height="32" fill="currentColor" />
            <rect x="494" y="168" width="18" height="18" fill="currentColor" />
            <rect x="522" y="196" width="18" height="18" fill="currentColor" />
            <text
              x="494"
              y="264"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.65"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="10"
            >
              EJS · LIVE CHECK-IN
            </text>
          </svg>
        </div>
      );

    case 'hostel-proposal':
      return (
        <div
          className={`relative w-full h-full flex items-center justify-center p-5 ${className}`}
        >
          <svg
            viewBox="0 0 420 260"
            className="w-full h-full text-[#0B0A09] dark:text-white"
            aria-label="Final-year hostel platform architecture"
          >
            <rect
              x="20"
              y="18"
              width="380"
              height="224"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
            />
            <circle
              cx="128"
              cy="112"
              r="36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle
              cx="168"
              cy="112"
              r="36"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <text
              x="148"
              y="178"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="11"
              fontWeight="700"
            >
              AI Roommate Match
            </text>
            <rect
              x="244"
              y="54"
              width="124"
              height="148"
              rx="6"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.35"
            />
            <text
              x="306"
              y="92"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="11"
              fontWeight="700"
            >
              Digital Receipt
            </text>
            <line
              x1="264"
              y1="112"
              x2="348"
              y2="112"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <line
              x1="264"
              y1="134"
              x2="332"
              y2="134"
              stroke="currentColor"
              strokeOpacity="0.2"
            />
            <text
              x="306"
              y="176"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.6"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="9"
            >
              VERIFIED OWNER
            </text>
          </svg>
        </div>
      );

    case 'brender':
      return (
        <div
          className={`relative w-full h-full flex items-center justify-center p-5 ${className}`}
        >
          <svg
            viewBox="0 0 420 260"
            className="w-full h-full text-[#0B0A09] dark:text-white"
            aria-label="B-Render booking and Android APK packaging"
          >
            {/* Web browser frame */}
            <rect
              x="24"
              y="26"
              width="230"
              height="208"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.25"
            />
            <text
              x="44"
              y="62"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="14"
              fontWeight="700"
            >
              B-Render Booking
            </text>
            <polygon
              points="76,184 140,94 204,184"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <text
              x="44"
              y="214"
              fill="currentColor"
              fillOpacity="0.6"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="10"
            >
              EXPRESS · 3D CLIENT PORTAL
            </text>

            {/* Mobile APK frame */}
            <rect
              x="278"
              y="26"
              width="116"
              height="208"
              rx="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <text
              x="336"
              y="120"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="14"
              fontWeight="700"
            >
              .APK
            </text>
            <text
              x="336"
              y="144"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.6"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="9"
            >
              CAPACITOR · CORDOVA
            </text>
          </svg>
        </div>
      );

    case 'javafx':
      return (
        <div
          className={`relative w-full h-full flex items-center justify-center p-5 ${className}`}
        >
          <svg
            viewBox="0 0 420 260"
            className="w-full h-full text-[#0B0A09] dark:text-white"
            aria-label="JavaFX Pharmacy and Ghana Bus Booking desktop UI"
          >
            <rect
              x="20"
              y="20"
              width="380"
              height="220"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
            />
            <line
              x1="20"
              y1="56"
              x2="400"
              y2="56"
              stroke="currentColor"
              strokeOpacity="0.16"
            />
            <text
              x="38"
              y="43"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="11"
              fontWeight="700"
            >
              JavaFX · Scene Builder · MySQL / SQLite
            </text>
            <rect
              x="40"
              y="78"
              width="156"
              height="136"
              rx="8"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <text
              x="118"
              y="142"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="13"
              fontWeight="700"
            >
              Pharmacy Rx
            </text>
            <text
              x="118"
              y="164"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.6"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="10"
            >
              Inventory System
            </text>
            <rect
              x="224"
              y="78"
              width="156"
              height="136"
              rx="8"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <text
              x="302"
              y="142"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="13"
              fontWeight="700"
            >
              Ghana Bus
            </text>
            <text
              x="302"
              y="164"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.6"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="10"
            >
              Seat &amp; Route Booking
            </text>
          </svg>
        </div>
      );

    case 'vastitech':
      return (
        <div
          className={`relative w-full h-full flex items-center justify-center p-5 ${className}`}
        >
          <svg
            viewBox="0 0 420 260"
            className="w-full h-full text-[#0B0A09] dark:text-white"
            aria-label="Vastitech and Vhasty Tech identity"
          >
            <rect
              x="20"
              y="20"
              width="380"
              height="220"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
            />
            <text
              x="210"
              y="112"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="34"
              fontWeight="700"
              letterSpacing="2"
            >
              VASTITECH
            </text>
            <line
              x1="96"
              y1="134"
              x2="324"
              y2="134"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <text
              x="210"
              y="162"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.7"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="12"
              fontWeight="700"
            >
              VHASTY TECH · KOFORIDUA
            </text>
            <text
              x="210"
              y="188"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.55"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="10"
            >
              PHOTOSHOP · BRANDING · REPAIRS · WEB
            </text>
          </svg>
        </div>
      );

    case 'travertine':
    default:
      return (
        <div
          className={`relative w-full h-full flex items-center justify-center p-5 ${className}`}
        >
          <svg
            viewBox="0 0 420 260"
            className="w-full h-full text-[#0B0A09] dark:text-white"
            aria-label="Travertine and Smoked Oak Residence 3D architectural study"
          >
            <rect
              x="20"
              y="18"
              width="380"
              height="224"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
            />
            <polygon
              points="160,180 160,72 308,48 308,180"
              fill="currentColor"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <polygon
              points="308,48 366,78 366,180 308,180"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.45"
            />
            <text
              x="40"
              y="66"
              fill="currentColor"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="16"
              fontWeight="700"
            >
              Travertine
            </text>
            <text
              x="40"
              y="88"
              fill="currentColor"
              fillOpacity="0.6"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="13"
            >
              &amp; Smoked Oak
            </text>
            <text
              x="40"
              y="214"
              fill="currentColor"
              fillOpacity="0.55"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="10"
            >
              BLENDER 3D · MOTION UI
            </text>
          </svg>
        </div>
      );
  }
};
