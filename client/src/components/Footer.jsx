import { GraduationCap } from "lucide-react";


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-primary-light bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-muted sm:flex-row">
        <div className="flex items-center gap-2 text-primary">
          <GraduationCap size={22} />
          <span className="font-semibold">UniPartTime</span>
        </div>
        <p>© {currentYear} UniPartTime. All rights reserved.</p>
      </div>
    </footer>
  );
}