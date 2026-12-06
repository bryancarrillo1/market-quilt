"use client";

import { useSyncExternalStore } from "react";
import { getDemoState, getServerDemoState, subscribeDemo, type DemoState } from "@/lib/demoStore";

export function useDemoState(): DemoState {
  return useSyncExternalStore(subscribeDemo, getDemoState, getServerDemoState);
}
