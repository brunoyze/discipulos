"use client";

export function ConfirmButton({
  children,
  message = "Tem certeza?",
  className = "btn-danger btn-sm",
}: {
  children: React.ReactNode;
  message?: string;
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
