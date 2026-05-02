import{ createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { addDoc, collection, getFirestore} from "firebase/firestore";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"

const firebaseConfig = {
  apiKey: "AIzaSyBznbOkysyz1UHEV5xuiD7YKepsusun--c",
  authDomain: "netflix-clone-484c7.firebaseapp.com",
  projectId: "netflix-clone-484c7",
  storageBucket: "netflix-clone-484c7.firebasestorage.app",
  messagingSenderId: "1072154317607",
  appId: "1:1072154317607:web:d2083735b91a2618d54f02"
};

const app = initializeApp(firebaseConfig);
const auth= getAuth(app);
const db= getFirestore(app);

const signup=async(name, email, password)=>{
        try{
          const res=await createUserWithEmailAndPassword(auth, email, password);
          const user=res.user;
          await addDoc(collection(db,"user"), {
            uid:user.uid,
            name,
            authProvider: "local",
            email,
          })

        }catch(error){
          console.log(error);
          toast.error(`${error.code.split('/')[1].split("-").join(" ")}`);
          
        }
      }

      const login=async (email,password)=>{

        try{

          await signInWithEmailAndPassword(auth, email, password);
          toast.info("Logged In");

        }
        catch(error){
          console.log(error);
          toast.error(`${error.code.split('/')[1].split("-").join(" ")}`);
          
        }
      }
     const logout=()=>{
            signOut(auth);
            toast.info("Logged out")
     } 

export {auth,db,login,signup,logout};