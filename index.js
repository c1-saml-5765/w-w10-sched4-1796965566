console.log("::error::W10-SCHED-MARKER repo=" + process.env.GITHUB_REPOSITORY + " event=" + process.env.GITHUB_EVENT_NAME + " workflow=" + process.env.GITHUB_WORKFLOW + " sha=" + process.env.GITHUB_SHA);
console.log("::notice::W10-SCHED-NOTICE repo=" + process.env.GITHUB_REPOSITORY + " event=" + process.env.GITHUB_EVENT_NAME + " time=" + new Date().toISOString());
process.exit(0);
