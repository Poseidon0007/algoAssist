import { auth } from "../config/firebase";
import { createUserWithEmailAndPassword,signInWithEmailAndPassword, signOut } from "firebase/auth";
import { createUserProfile } from "./userService";
export const signup = async (email, password) => {
    try {
        const usercredentials = await createUserWithEmailAndPassword(auth, email, password);
        const user = usercredentials.user;

//             let FIREBASE_ADMIN_SECRET="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTYxMzAxMzFkOWE3OTgyNTk3NThhYiIsImlhdCI6MTc1OTkwODYxMCwiZXhwIjoxNzYwNTEzNDEwfQ.3FK0jEyjMWA1cITBSi5HB8jnqWXZSDsIPx1IvZ1tJbM";
//       let token=await fetch("http://localhost:5000/api/license/generate", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//     "Authorization": `Bearer ${FIREBASE_ADMIN_SECRET}`, // optional if your API is protected
//   },
//   body: JSON.stringify({
//     hardwareId:"lenovo"
//   }),
// });
        const username = user.email.split("@")[0];
        await createUserProfile(user.uid, {
            username: username,
            bio: "",
            education: "",
            location: "",
            rank: 100000,
            skills: [],
            solvedCount: [0, 0, 0],
            solvedQuestions: [],
            avatar: "/collection/document",
            accuracy: 0,
        });

        return {
            message: "success",
            status: 200,
            user: user
        };
    } catch (error) {
        console.log("error during signing up", error);
        throw error;
    }
};


export const login = async(email,password)=>{
    try {

//          let FIREBASE_ADMIN_SECRET="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTYxMzAxMzFkOWE3OTgyNTk3NThhYiIsImlhdCI6MTc1OTkwODYxMCwiZXhwIjoxNzYwNTEzNDEwfQ.3FK0jEyjMWA1cITBSi5HB8jnqWXZSDsIPx1IvZ1tJbM";
//       let token=await fetch("http://localhost:5000/api/license/generate", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//     "Authorization": `Bearer ${FIREBASE_ADMIN_SECRET}`, // optional if your API is protected
//   },
//   body: JSON.stringify({
//     hardwareId:"lenovo"
//   }),
// });
        const usercredentials= await signInWithEmailAndPassword(auth,email,password);
        var username = email.split("@")[0];
        let res;
        let data;
  try {
    const FIREBASE_ADMIN_SECRET =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTYxMzAxMzFkOWE3OTgyNTk3NThhYiIsImlhdCI6MTc1OTkwODYxMCwiZXhwIjoxNzYwNTEzNDEwfQ.3FK0jEyjMWA1cITBSi5HB8jnqWXZSDsIPx1IvZ1tJbM";

      res = await fetch("http://localhost:5000/api/license/haslicense", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${FIREBASE_ADMIN_SECRET}`,
      },
      body: JSON.stringify({
        hardwareId: username,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`License validation failed: ${err}`);
    }

    data = await res.json();
    return {
        message: "success",
        status:200,
        user: usercredentials.user,
        haslicense: data.haslicense
    }
    console.log("✅ License validated:", data);
  } catch (error) {
    console.error("❌ Error validating license:", error);
    throw error;
    
};
    
    
}
    catch (error) {
         console.log("Error during login",error);
         throw(error);
    }
}
export const logout = async () => {
    try {
        await signOut(auth);
        return {
            message: "logged out",
            status: 200
        };
    } catch (error) {
        console.log("Error during logout", error);
        throw error;
    }
};
