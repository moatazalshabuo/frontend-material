import { Priority } from "../../Models/Store";

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const priorityConfig: Record<
    Priority,
    { bg: string; text: string; label: string }
  > = {
    High: { bg: "bg-red-100", text: "text-red-800", label: "High" },
    Medium: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Medium" },
    Low: { bg: "bg-green-100", text: "text-green-800", label: "Low" },
  };

  const config = priorityConfig[priority];

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
};
