declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // Site Configuration
      SITE_URL?: string;
      PRODUCTION_ENABLED?: '0' | '1' | undefined;
    }
  }
}

export {};
