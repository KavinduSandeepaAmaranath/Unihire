import { Heart } from "lucide-react";

export default function Test() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-primary">Tailwind works!</h1>
      <button className="mt-4 flex items-center gap-2 rounded-full bg-primary px-6 py-2 text-white hover:bg-primary-dark">
        <Heart size={18} /> Test button
      </button>
    </div>
  );
}