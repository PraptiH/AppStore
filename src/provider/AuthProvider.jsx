import React, { createContext, useEffect, useState } from 'react';
export const AuthContext = createContext(null);
import app from '../firebase/firebase.config';
import { createUserWithEmailAndPassword, getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut, updateProfile } from 'firebase/auth';

const auth = getAuth(app);

const AuthProvider = ({ children }) => {
    const[user,setUser]=useState(null);
    const [loading,setLoading]=useState(true);

useEffect (()=>{
    const unsubscribe = onAuthStateChanged(auth, user => {
        setUser(user);
        setLoading(false);
    });
    return () => unsubscribe();
}, []);

    const logout=()=>{
    return signOut(auth);
}

const createUser=(email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
}

const login=(email,password)=>{
    return signInWithEmailAndPassword(auth, email, password);
}

const updateUser=(updatedData)=>{
    return updateProfile(auth.currentUser, updatedData);
}

    const authData = {
        user,
        setUser,
        createUser,
        loading,
        login,
        logout,
        updateUser
    };
    return <AuthContext.Provider value={authData}>{children}</AuthContext.Provider>;

};

export default AuthProvider;