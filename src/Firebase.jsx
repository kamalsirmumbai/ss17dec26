import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAG2afGkspTZMm5k_m9Qm2KGsC37wzNZ4o",
  authDomain: "successtory-e9bed.firebaseapp.com",
  databaseURL: "https://successtory-e9bed-default-rtdb.firebaseio.com",
  projectId: "successtory-e9bed",
  storageBucket: "successtory-e9bed.firebasestorage.app",
  messagingSenderId: "816375765648",
  appId: "1:816375765648:web:8d2c41ad5873954cfa9615"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export default db;