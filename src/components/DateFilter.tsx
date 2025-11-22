import { Button } from "@/components/ui/button";

type DateFilterProps = {
  options: string[];
  active: string;
  onChange: (value: string) => void;
};

export function DateFilter({ options, active, onChange }: DateFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((option) => (
        <Button
          key={option}
          variant={option === active ? "default" : "outline"}
          className="rounded-full px-5"
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  );
}

