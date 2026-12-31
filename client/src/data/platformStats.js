import { Briefcase, GraduationCap, Building2 } from "lucide-react";

// Enter REAL numbers here (or load them from the API later).
// value: null hides that stat. Never publish made-up numbers.
export const platformStats = [
  {
    id: 1,
    label: "Available Jobs",
    description: "Part-time roles open right now",
    value: null,
    suffix: "+",
    icon: Briefcase,
  },
  {
    id: 2,
    label: "Registered Students",
    description: "Students using UniPartTime",
    value: null,
    suffix: "+",
    icon: GraduationCap,
  },
  {
    id: 3,
    label: "Employers",
    description: "Businesses hiring students",
    value: null,
    suffix: "+",
    icon: Building2,
  },
];