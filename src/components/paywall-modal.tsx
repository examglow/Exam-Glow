import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";

export function PaywallModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    onClose();
    void navigate({ to: "/pricing" });
  }, [open, onClose, navigate]);

  return null;
}
