/* ==========================================================================
   App catalogue — the only file you edit to add an app.
   One object per app. Fields marked [ ] are placeholders to fill in.
   ========================================================================== */

/* Site-wide switches. */
window.BC_SITE = {
  /* false while no app has a downloadable APK yet: the header button reads
     "Upcoming app" and the hero button reads "Preview first app".
     Flip to true the day the first APK is published and both switch to
     "Get the APK" automatically. */
  hasLiveApps: false,

  /* Where the "Notify me" button sends people. */
  notifyEmail: "bhaveshdchaudhary095@gmail.com",
  notifySubject: "Notify me about the first BDC app"
};

/* The catalogue. Empty array = the "in development" card shows instead. */
window.BC_APPS = [
  {
    id: "first-app",
    status: "coming_soon",            /* "coming_soon" | "live" */

    name: "First App",                /* [App Name] */
    nameGu: "પહેલી એપ",                /* [App Name — Gujarati] */
    tagline: "A small Android app that works without a network.",
    taglineGu: "નાની એન્ડ્રોઇડ એપ જે નેટવર્ક વગર ચાલે.",

    /* [3 Key Features] — keep each one short enough for one line on a phone. */
    features: [
      "Works offline",
      "Under 10 MB",
      "No ads, no trackers"
    ],
    featuresGu: [
      "ઓફલાઇન ચાલે",
      "10 MB થી ઓછું",
      "ના જાહેરાત, ના ટ્રેકર"
    ],

    release: "Coming soon",           /* [Target Release] */
    releaseGu: "ટૂંક સમયમાં",
    minAndroid: "Android 8.0+",

    /* --- fill these in when the app goes live, then set status to "live" --- */
    version: "",                      /* "v1.0.0" */
    releaseDate: "",                  /* "2026-12-15" */
    apkSize: "",                      /* "4.2 MB" */
    apkUrl: "",                       /* "apks/first-app-v1.0.0.apk" */
    sha256: "",                       /* full 64-character checksum */
    permissions: [],                  /* ["Internet", "Storage"] or leave empty */
    changelog: [],                    /* ["First release", "Offline mode added"] */
    sourceUrl: "",                    /* "https://github.com/bdcprime/…" */
    screenshots: []                   /* ["assets/img/app-01.png"] */
  }
];
