import { Bell } from "lucide-react";
import { motion } from "framer-motion";

interface HeaderProps {
  subtitle?: string;
  pageTitle?: string;
}

export default function Header({ subtitle, pageTitle }: HeaderProps) {
  return (
    <div
      className="glass-header fixed top-0 left-0 right-0 z-50 px-4 pt-3 pb-2"
      style={{ maxWidth: "430px", margin: "0 auto" }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-baseline gap-1">
            <span
              className="logo-font text-white leading-none"
              style={{ fontSize: "2.1rem", lineHeight: 1.1 }}
            >
              Zambia
            </span>
            <span
              className="text-white font-light tracking-wide"
              style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}
            >
              Kuchalo
            </span>
          </div>
          {/* Zambia color stripes */}
          <div className="flex gap-1 mt-1 mb-0.5" style={{ paddingLeft: "2px" }}>
            <span style={{ display: "block", height: "3px", width: "40px", borderRadius: "2px", background: "#3a7d44" }} />
            <span style={{ display: "block", height: "3px", width: "32px", borderRadius: "2px", background: "#c8102e" }} />
            <span style={{ display: "block", height: "3px", width: "24px", borderRadius: "2px", background: "#ef8c00" }} />
            <span style={{ display: "block", height: "3px", width: "18px", borderRadius: "2px", background: "#1a1a1a" }} />
          </div>
          {subtitle && (
            <motion.p
              key={subtitle}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-white/80 text-xs mt-0.5 font-light tracking-wide"
            >
              {subtitle}
            </motion.p>
          )}
          {pageTitle && !subtitle && (
            <p className="text-white/80 text-xs mt-0.5 font-light tracking-wide">{pageTitle}</p>
          )}
        </div>
        <button
          data-testid="button-notification"
          className="glass-card flex items-center justify-center"
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            marginTop: "2px",
            flexShrink: 0,
          }}
        >
          <Bell size={16} className="text-white" />
          <span
            className="absolute top-0 right-0 w-2 h-2 rounded-full"
            style={{
              background: "#3a7d44",
              position: "absolute",
              top: "-1px",
              right: "-1px",
            }}
          />
        </button>
      </div>
    </div>
  );
}
