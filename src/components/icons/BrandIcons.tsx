import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export function LinkedInIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function GitHubIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.03-.53.25-.19.22-.72.7-.72 1.72 0 1.02.74 2.01.85 2.15.11.15 1.45 2.22 3.52 3.11.49.21.88.34 1.18.43.5.16.95.14 1.31.08.4-.06 1.22-.5 1.39-.98.17-.48.17-.9.12-.98-.05-.08-.19-.13-.4-.23s-1.22-.6-1.41-.67c-.19-.07-.33-.11-.47.11s-.54.67-.66.81-.24.16-.45.05c-.21-.11-.89-.33-1.69-1.05-.62-.56-1.04-1.25-1.16-1.46-.12-.21-.01-.33.09-.43.1-.1.21-.24.32-.36.11-.12.14-.2.21-.33.07-.13.04-.25-.02-.36-.05-.1-.47-1.13-.64-1.55-.17-.42-.35-.36-.48-.37-.12-.01-.26-.01-.4-.01z" />
    </svg>
  );
}

// Tech Stack Brand Icons
export function Html5Icon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L3 4.5l1.5 14L12 22l7.5-3.5 1.5-14L12 2zm5.7 6.1H8.3l.2 2.2h9.1l-.7 7.4-4.9 1.4-4.9-1.4-.3-3.6h2.2l.2 1.8 2.8.8 2.8-.8.3-3.4H8l-.5-6.6h10.4l-.2 2.2z" />
    </svg>
  );
}

export function Css3Icon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L3 4.5l1.5 14L12 22l7.5-3.5 1.5-14L12 2zm5.7 4.5l-.2 2.2H8.3l.2 2.2h9.1l-.8 8.1-4.8 1.3-4.8-1.3-.3-3.6h2.2l.2 1.8 2.7.7 2.7-.7.4-4.5H8.7l-.6-6.6h9.6z" />
    </svg>
  );
}

export function JavaScriptIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h18v18H3V3zm12.5 13.5c1.2 0 1.9-.6 1.9-1.6 0-1-.7-1.4-1.7-1.8l-.6-.2c-1.4-.5-2.2-1.1-2.2-2.5 0-1.6 1.3-2.6 3.1-2.6 1.5 0 2.5.6 3 1.7l-1.8 1.1c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.6.2c1.7.7 2.6 1.4 2.6 2.8 0 1.7-1.4 2.8-3.6 2.8-1.9 0-3.1-.9-3.6-2.1l1.8-1.1c.4.8 1 1.3 1.7 1.3zm-6.7.1c0 1.2-.6 1.7-1.6 1.7-.8 0-1.3-.4-1.6-1.1l-1.8 1.1c.7 1.4 1.8 2.1 3.5 2.1 2.3 0 3.7-1.3 3.7-3.7V8.8H10.8v7.8z" />
    </svg>
  );
}

export function TypeScriptIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h18v18H3V3zm12.3 14.8c1.3 0 2.2-.7 2.2-1.8 0-1.2-.8-1.7-2-2.2l-.7-.3c-1.6-.6-2.5-1.2-2.5-2.8 0-1.8 1.5-2.9 3.5-2.9 1.7 0 2.9.7 3.4 1.9l-2 1.2c-.3-.7-.8-1.1-1.5-1.1-.7 0-1.2.4-1.2 1 0 .7.5 1.1 1.5 1.5l.7.3c1.9.8 3 1.5 3 3.2 0 1.9-1.6 3.1-4.1 3.1-2.2 0-3.6-1-4.1-2.3l2.1-1.2c.4.9 1.1 1.5 1.9 1.5zM6.5 8.8h7v2.2h-2.3v9.3H8.8V11H6.5V8.8z" />
    </svg>
  );
}

export function ReactIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="12" cy="12" rx="4" ry="10" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="4" ry="10" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="4" ry="10" transform="rotate(150 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function NextJsIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.8 14.5l-6-8.5V16H8.2V7.5h1.7l6 8.5V7.5h1.6V16.5h-1.7z" />
    </svg>
  );
}

export function TailwindIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z" />
    </svg>
  );
}

export function ViteIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.5 3.5l-9.2 17.5L3.5 3.5h4.2l5.1 10.4 4.5-10.4h4.2z" />
    </svg>
  );
}

export function BootstrapIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.4 6.5C18.2 4 15.9 3 12 3H4.5v18H12c4.1 0 6.6-1.1 7.7-3.6 1-2.1.8-4.2-.8-5.4 1.2-1.2 1.4-3.4.5-5.5zm-10.4-.5h3.4c2.2 0 3.5.7 3.5 2.5s-1.3 2.6-3.5 2.6H9V6zm3.8 12.5H9v-5.2h3.9c2.5 0 3.9.8 3.9 2.6 0 1.8-1.4 2.6-4 2.6z" />
    </svg>
  );
}

export function VercelIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 20h20L12 2z" />
    </svg>
  );
}
