// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"
//import { nodeProfilingIntegration } from "@sentry/profiling-node"
Sentry.init({
  dsn: "https://3f228ccd69411cf547b25d4a863de4de@o4510102904242176.ingest.us.sentry.io/4510102913024000",
  integrations:[
    Sentry.mongoIntegration(),
  ],
    // Import with `import * as Sentry from "@sentry/node"` if you are using ESM// Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
 
});