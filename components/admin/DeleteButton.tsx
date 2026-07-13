"use client";

interface DeleteButtonProps {
  confirmMessage?: string;
  className?: string;
  label?: string;
}

export default function DeleteButton({
  confirmMessage = "Are you sure?",
  className = "text-semantic-down text-[13px] px-3 py-1.5 rounded-pill hover:bg-semantic-down/10 transition-colors",
  label = "Delete",
}: DeleteButtonProps) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!confirm(confirmMessage)) {
          e.preventDefault();
        }
      }}
    >
      {label}
    </button>
  );
}
