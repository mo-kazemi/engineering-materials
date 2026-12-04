// ---------------------------------------------------------------------------
// Course site configuration. See SETUP.md.
//
// Leave FIREBASE empty to run in DEMO MODE: everything is stored in this
// browser only, so you can try the site before setting up Firebase.
// ---------------------------------------------------------------------------

// Paste the "firebaseConfig" object from Firebase console → Project settings → Your apps.
export const FIREBASE = {
  apiKey: "AIzaSyDCoXZaAmTcAnJCQ9w89C1Zeyfhc_2yNdI",
  authDomain: "engr220-2027.firebaseapp.com",
  projectId: "engr220-2027",
  storageBucket: "engr220-2027.firebasestorage.app",
  messagingSenderId: "281407075557",
  appId: "1:281407075557:web:dde71489aae49179ff500c",
};

// The UID of YOUR instructor account (Firebase console → Security → Authentication → Users).
// It must match the UID in firestore.rules.
export const INSTRUCTOR_UID = "Bzbr8gkblVd0HhIGFlTIRKWdmXi2";  // dr.moe.kazemi@gmail.com

// Students sign in with a nickname. Firebase needs an email-shaped login, so the
// site turns "steelfan" into "steelfan@students.engr220.example".
// Nobody receives mail at this address; leave it as is.
export const NICK_DOMAIN = "students.engr220.example";

// Kahoot-style scoring for poll questions (final vote counts).
export const SCORING = {
  correctBase: 500,      // points for a correct final answer
  speedBonus: 500,       // extra points, shrinking to 0 over speedWindow seconds
  speedWindow: 30,       // seconds after the vote opens
  exitTicket: 200,       // points for submitting the exit ticket
  leaderboardSize: 5,    // how many nicknames each section's leaderboard shows
};
