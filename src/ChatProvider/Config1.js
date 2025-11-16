import Firebase from "firebase";
const config = {
  apiKey: "AIzaSyBlhu1W9hWshzMj1H7e7GO2i5Vv06iq4f0",
  authDomain: "soccer-671c8.firebaseapp.com",
  projectId: "soccer-671c8",
  storageBucket: "soccer-671c8.appspot.com",
  messagingSenderId: "701524476598",
  appId: "1:701524476598:web:513c7463eb0e42a6fa5c17",
  databaseURL: "https://soccer-671c8-default-rtdb.firebaseio.com/",
};

let firebase = Firebase.initializeApp(config);
export default firebase;
