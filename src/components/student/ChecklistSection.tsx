import ChecklistItem from "./ChecklistItem";
import { ChecklistItem as ChecklistItemType } from "@/lib/mock-data/checklist";

interface ChecklistSectionProps {
  title: string;
  description?: string;
  items: ChecklistItemType[];
}

export default function ChecklistSection({ title, description, items }: ChecklistSectionProps) {
  return (
    <div className="bg-surface-elevated border border-border rounded-xl overflow-hidden">
      <div className="px-4 py-4 border-b border-border bg-gray-50">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {description && <p className="text-xs text-text-secondary mt-0.5">{description}</p>}
      </div>
      <div className="divide-y divide-border/50 px-2 py-1">
        {items.map((item) => (
          <ChecklistItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
