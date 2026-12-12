import React from "react";
import {
  Bot,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = "h-5 w-5" }: TechIconProps) {
  switch (iconKey) {
    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 17.5c2.5.8 6.5.6 8-.4.4-.3.2-.8-.3-.9-1.8-.3-4.7-.2-6.8.3-.7.2-1.4.7-.9 1z"
            fill="#F89820"
          />
          <path
            d="M7.8 14.8c2.8.9 7.6.7 9.1-.4.5-.3.1-.9-.5-1-2.2-.3-5.6-.2-7.9.4-.6.2-1.2.7-.7 1z"
            fill="#5382A1"
          />
          <path
            d="M13.5 3.5c1.2 1.6-.4 3.1-1.3 4.3-.9 1.2-.5 2.4.4 3.3-1.4-.9-2.2-2.2-1.4-3.7.7-1.3 2.5-2.3 2.3-3.9z"
            fill="#F89820"
          />
          <path
            d="M16.2 5.4c.9 1.3-.3 2.5-1 3.5-.6.9-.3 1.8.4 2.5-1.1-.7-1.7-1.7-1-2.9.6-1 1.8-1.8 1.6-3.1z"
            fill="#5382A1"
          />
          <path
            d="M6.5 19.8c3.6 1.2 9.4 1.1 11.4-.2.4-.3.2-.7-.2-.7-2.4.3-7.6.4-10.7-.2-.6-.1-1 .9-.5 1.1z"
            fill="#5382A1"
          />
        </svg>
      );
    case "springboot":
    case "spring":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5z"
            stroke="#6DB33F"
            strokeWidth="1.8"
            fill="#6DB33F"
            fillOpacity="0.14"
          />
          <path
            d="M12 7v5.2m-3.6-2.4a4.5 4.5 0 1 0 7.2 0"
            stroke="#6DB33F"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path
            d="M10.5 13.5v3.2c0 .9-.5 1.4-1.3 1.4-.6 0-1-.3-1.2-.7m5.5-3.6c-.4-.3-.9-.5-1.4-.5-.7 0-1.2.3-1.2.9 0 .6.5.9 1.3 1.2.9.3 1.6.7 1.6 1.6 0 1-.8 1.6-1.9 1.6-.8 0-1.5-.3-2-.8"
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "html5":
      return <FileCode2 className={`${className} text-orange-500`} aria-hidden="true" />;
    case "css3":
      return <Layers className={`${className} text-sky-500`} aria-hidden="true" />;
    case "mysql":
    case "sql":
      return <Database className={`${className} text-blue-400`} aria-hidden="true" />;
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.3 21.1c-.5.6-1.5.3-1.5-.5V13h7.6c1 0 1.5 1.1.9 1.9l-7 6.2z"
            fill="#3ECF8E"
          />
          <path
            d="M10.7 2.9c.5-.6 1.5-.3 1.5.5V11H4.6c-1 0-1.5-1.1-.9-1.9l7-6.2z"
            fill="#3ECF8E"
            fillOpacity="0.7"
          />
        </svg>
      );
    case "docker":
      return <Container className={`${className} text-sky-400`} aria-hidden="true" />;
    case "jenkins":
      return <Workflow className={`${className} text-rose-400`} aria-hidden="true" />;
    case "git":
      return <GitBranch className={`${className} text-orange-500`} aria-hidden="true" />;
    case "github":
      return <Code2 className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case "linux":
      return <Terminal className={`${className} text-amber-400`} aria-hidden="true" />;
    case "swagger":
      return <Braces className={`${className} text-emerald-400`} aria-hidden="true" />;
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4L21 19.5H3L12 4Z" fill="currentColor" />
        </svg>
      );
    case "render":
      return <Cloud className={`${className} text-indigo-400`} aria-hidden="true" />;
    case "api":
      return <Globe className={`${className} text-blue-400`} aria-hidden="true" />;
    case "jakarta":
      return <Server className={`${className} text-amber-500`} aria-hidden="true" />;
    case "gemini":
      return <Sparkles className={`${className} text-blue-400`} aria-hidden="true" />;
    case "openai":
    case "claude":
    case "copilot":
      return <Bot className={`${className} text-violet-400`} aria-hidden="true" />;
    case "cursor":
      return <Cpu className={`${className} text-emerald-400`} aria-hidden="true" />;
    default:
      return <Code2 className={`${className} text-[var(--accent-primary)]`} aria-hidden="true" />;
  }
}
