"use client";

export default function ScrollHint({ targetId }: { targetId: string }) {
  return (
    <button
      type="button"
      onClick={() =>
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
      }
      className="group absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] transition-opacity hover:opacity-70"
      style={{ color: "#8a7150" }}
    >
      <span>Scroll · The house of the plane tree</span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="animate-bounce"
      >
        <path d="M12 4v16M6 14l6 6 6-6" />
      </svg>
    </button>
  );
}
