import "server-only";

import { APP_NAME } from "@/lib/constants";

export function getHealthStatus() {
  return {
    status: "ok",
    app: APP_NAME,
  };
}
