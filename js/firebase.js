// EHAT Firebase Config - Shared
const firebaseConfig = {
  apiKey: "AIzaSyBtfhzjCIeyILn2NpRCQVtCJWXyB5VFyR4",
  authDomain: "ehatsolutionsug.firebaseapp.com",
  databaseURL: "https://ehatsolutionsug-default-rtdb.firebaseio.com",
  projectId: "ehatsolutionsug",
  storageBucket: "ehatsolutionsug.firebasestorage.app",
  messagingSenderId: "1057341470352",
  appId: "1:1057341470352:web:ehatsolutionsug"
};
if(typeof firebase !== 'undefined' && !firebase.apps.length){
  firebase.initializeApp(firebaseConfig);
}
const ehatDB = firebase.database().ref('ehat_site_v1');
