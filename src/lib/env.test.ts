import { afterEach, describe, expect, it, vi } from "vitest";
import { getEmailOctopusConfig, isGoogleAnalyticsEnabled } from "./env";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("isGoogleAnalyticsEnabled", () => {
  it("is off unless Vercel marks the deployment production", () => {
    vi.stubEnv("VERCEL_ENV", undefined);
    expect(isGoogleAnalyticsEnabled()).toBe(false);
  });

  it.each(["preview", "development", "Production", ""])(
    "is off when VERCEL_ENV is %j",
    (value) => {
      vi.stubEnv("VERCEL_ENV", value);
      expect(isGoogleAnalyticsEnabled()).toBe(false);
    },
  );

  it("is on for the Vercel production deployment", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(isGoogleAnalyticsEnabled()).toBe(true);
  });
});

describe("getEmailOctopusConfig", () => {
  it("is unset until both server values are present", () => {
    vi.stubEnv("EMAIL_OCTOPUS_API_KEY", undefined);
    vi.stubEnv("EMAIL_OCTOPUS_LIST_ID", undefined);
    expect(getEmailOctopusConfig()).toBeNull();
  });

  it("rejects a list id that is not the EmailOctopus UUID", () => {
    vi.stubEnv("EMAIL_OCTOPUS_API_KEY", "secret");
    vi.stubEnv("EMAIL_OCTOPUS_LIST_ID", "quiz-signups");
    expect(getEmailOctopusConfig()).toBeNull();
  });

  it("returns the key and list id when both are set", () => {
    vi.stubEnv("EMAIL_OCTOPUS_API_KEY", "secret");
    vi.stubEnv("EMAIL_OCTOPUS_LIST_ID", "00000000-0000-0000-0000-000000000000");
    expect(getEmailOctopusConfig()).toEqual({
      apiKey: "secret",
      listId: "00000000-0000-0000-0000-000000000000",
    });
  });
});
