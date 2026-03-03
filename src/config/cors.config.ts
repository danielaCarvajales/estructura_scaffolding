import cors from "cors";
import { envs } from "./envs.config";

const whiteListCors: (string | RegExp)[] = envs.CORS;

export const corsAppConfig: cors.CorsOptions = {
  credentials: true,
  origin: function (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) {
    if (!origin) {
      callback(null, true);
    } else {
      const isAllowed = whiteListCors.some((pattern) => {
        if (typeof pattern === "string") {
          return origin === pattern;
        }
        return pattern.test(origin);
      });

      if (isAllowed) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    }
  },
};
