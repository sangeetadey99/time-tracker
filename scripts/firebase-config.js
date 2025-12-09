const firebaseConfig = {
  apiKey: "AIzaSyDbJlxgpiAjrSHG_A27zqctY-SM_Yiqf-M",
  authDomain: "time-tracker-877e8.firebaseapp.com",
  databaseURL: "https://time-tracker-877e8-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "time-tracker-877e8",
  storageBucket: "time-tracker-877e8.firebasestorage.app",
  messagingSenderId: "291964827932",
  appId: "1:291964827932:web:1a106194d4d5c70edf22d9",
  measurementId: "G-LEN05VFTKR"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();


console.log("Firebase App Initialized:", firebase.apps.length);
console.log("Auth object:", firebase.auth());
