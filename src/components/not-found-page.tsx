import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-5 py-20 text-center text-ink">
      <div className="flex max-w-3xl flex-col items-center">
        <span className="font-mono text-sm tracking-[0.2em] text-rust">
          404 — NOT FOUND
        </span>
        <h1 className="mt-5 text-[clamp(52px,10vw,120px)] leading-[0.9] font-black tracking-[-0.05em] uppercase">
          Lost in
          <br />
          the stack.
        </h1>
        <p className="mt-7 max-w-lg font-mono text-sm leading-relaxed text-ink/70 sm:text-base">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <Link
          className="mt-9 rounded-full bg-ink px-8 py-4 text-sm font-bold text-paper no-underline transition-colors hover:bg-rust sm:text-[15px]"
          to="/"
        >
          Back home →
        </Link>
      </div>
    </main>
  );
}
