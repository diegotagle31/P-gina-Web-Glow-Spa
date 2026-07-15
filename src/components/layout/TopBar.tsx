import { business } from "@/data/business";

export function TopBar() {
  return (
    <div className="bg-ink-900 text-cream-50">
      <p className="mx-auto max-w-content px-6 md:px-10 py-2 text-center text-xs tracking-wide font-body">
        {business.tagline}
      </p>
    </div>
  );
}
