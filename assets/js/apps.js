/* ==========================================================================
   App catalogue — the only file you edit to add or update an app.
   Values below were read from the APK itself, not typed by hand:
     package      com.aistudio.lockx.vqrkmp
     versionName  1.3.0   (versionCode 4)
     minSdk       24      (Android 7.0)
     targetSdk    36
     size         19 MB
     sha256       185c1c2c…fc2684
   ========================================================================== */

window.BC_SITE = {
  /* true = an APK is published, so the buttons read "Get the APK".
     Set to false and both fall back to "Upcoming app" / "Preview first app". */
  hasLiveApps: true,

  notifyEmail: "bhaveshdchaudhary095@gmail.com",
  notifySubject: "Notify me about the next BDC app"
};

window.BC_APPS = [
  {
    id: "lockx",
    status: "live",

    name: "LockX",
    initials: "LX",
    /* put the app icon here — PNG, 512×512, named lockx-icon.png */
    iconUrl: "assets/img/lockx-icon.png",
    tagline: "Locks your apps behind a PIN and your fingerprint.",
    taglineGu: "તમારી એપ્સને પિન અને ફિંગરપ્રિન્ટ પાછળ લોક કરે.",

    features: [
      "PIN and fingerprint unlock",
      "Works offline",
      "No ads, no trackers"
    ],
    featuresGu: [
      "પિન અને ફિંગરપ્રિન્ટ",
      "ઓફલાઇન ચાલે",
      "ના જાહેરાત, ના ટ્રેકર"
    ],

    version: "v1.3.0",
    releaseDate: "2026-12-04",
    apkSize: "19 MB",
    minAndroid: "Android 7.0+",

    /* put the APK in the apks/ folder of the repository */
    apkUrl: "apks/LockX-v1.3.0-debug.apk",
    sha256: "185c1c2c6b97bd1a82edc76bf6ce9c21a7ea93d0bcb3359d7d3ba6fb10fc2684",

    /* the permissions this build actually declares, in plain words */
    permissions: [
      "Display over other apps — draws the lock screen",
      "Usage access — detects which app is opening",
      "Fingerprint / biometric unlock",
      "Notifications",
      "Start at boot",
      "Vibrate"
    ],
    permissionsGu: [
      "બીજી એપ ઉપર દેખાવું — લોક સ્ક્રીન દોરવા",
      "યુઝેજ એક્સેસ — કઈ એપ ખુલે છે તે જાણવા",
      "ફિંગરપ્રિન્ટ / બાયોમેટ્રિક",
      "નોટિફિકેશન",
      "બૂટ પર શરૂ",
      "વાઇબ્રેટ"
    ],

    changelog: ["v1.3.0 — first public build (version code 4)"],
    changelogGu: ["v1.3.0 — પહેલું જાહેર બિલ્ડ (વર્ઝન કોડ 4)"],

    sourceUrl: "",
    screenshots: []
  },
  {
    id: "netmirror",
    status: "live",

    name: "Net Mirror",
    initials: "NM",
    /* the icon ships as a vector file: assets/img/netmirror-icon.svg */
    iconUrl: "assets/img/netmirror-icon.svg",
    tagline: "Mirror your phone screen to a bigger display.",
    taglineGu: "તમારા ફોનની સ્ક્રીન મોટા ડિસ્પ્લે પર મિરર કરો.",

    /* [3 key features] — fill these in from the app itself */
    features: [],
    featuresGu: [],

    release: "Available",
    releaseGu: "ઉપલબ્ધ",

    /* filled in once the APK is uploaded — see the note below */
    version: "",
    releaseDate: "",
    apkSize: "",
    minAndroid: "",

    apkUrl: "apks/netmirror.apk",
    sha256: "",

    permissions: [],
    changelog: [],
    sourceUrl: "",
    screenshots: []
  }
];
