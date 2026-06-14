"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function ProductActiveToggle({
  productId,
  isActive,
}: {
  productId: string;
  isActive: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const handleToggle = async () => {
    setPending(true);
    const supabase = createClient();
    await supabase.from("products").update({ is_active: !isActive }).eq("id", productId);
    setPending(false);
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      role="switch"
      aria-checked={isActive}
      className={`relative h-5 w-9 rounded-full transition-colors duration-200 ${
        isActive ? "bg-accent" : "bg-border"
      } disabled:opacity-60`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
          isActive ? "translate-x-4" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}
