"use client";

import { useEffect } from "react";
import { API_BASE_URL } from "@/lib/api-config";

export default function BackendWarmup() {
  useEffect(() => {
    void fetch(`${API_BASE_URL}/health`, { cache: "no-store" }).catch(() => undefined);
  }, []);

  return null;
}
