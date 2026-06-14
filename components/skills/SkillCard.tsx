import { Card } from "@/components/ui/Card";
import type { Skill } from "@/types";

export function SkillCard({ skill }: { skill: Skill }) {
  const Icon = skill.icon;

  return (
    <Card className="flex flex-col items-center gap-3 p-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10 text-emerald dark:bg-gold/10 dark:text-gold-soft">
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-sm font-medium text-foreground">{skill.name}</p>
    </Card>
  );
}
