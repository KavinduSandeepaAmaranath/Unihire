import { Laptop, Store } from "lucide-react";

export const ctaBanners = [
  {
    id: 1,
    variant: "student",
    title: "Looking for a Job?",
    description:
      "Discover part-time opportunities and make the most of your university life.",
    buttonText: "Find a Job",
    linkTo: "/jobs",
    icon: Laptop,
  },
  {
    id: 2,
    variant: "employer",
    title: "Hiring Students?",
    description:
      "Post part-time jobs and connect with talented university students.",
    buttonText: "Post a Job",
    linkTo: "/signup",
    icon: Store,
  },
];