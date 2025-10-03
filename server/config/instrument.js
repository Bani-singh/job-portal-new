// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node";
//const Sentry = require("@sentry/node");

Sentry.init({
  dsn: "https://bf2508ffc94a93734d1901cbff8300af@o4510120132280320.ingest.us.sentry.io/4510120138375168",
  integrations:[
   Sentry.mongooseIntegration()
  ],
  sendDefaultPii: true,
});

