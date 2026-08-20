import { Animation } from "@/types/animation";
import AnimationCard from "./AnimationCard";

interface Props {
  animations: Animation[];
}

export default function AnimationGrid({ animations }: Props) {
  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {animations.map((animation) => (
        <AnimationCard key={animation.id} animation={animation} />
      ))}
    </section>
  );
}