import { GoogleAuthProvider, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import React, { useState} from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase/firebase.config';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';



const Register = () => {
    const provider = new GoogleAuthProvider();
    const [error, setError] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const handleRegister = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const photourl = e.target.photourl.value;

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result);
                toast.success("You have created your account successfully!");
                navigate('/');
            })
            .catch(error => {
                console.log(error);
            });
    }

    const handleGoogleSignUp = () => {
        signInWithPopup(auth, provider)
            .then(result => {
                console.log(result);
                toast.success("You have signed up with Google successfully!");
                navigate('/')
            })
            .catch(error => {
                console.log(error);
            });
    }

    const handlePasswordChange = (e) => {
        const pass = e.target.value;
        setPassword(pass);

        if (pass.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        if (!/[A-Z]/.test(pass)) {
            setError("Password must contain at least one uppercase letter.");
            return;
        }

        if (!/[a-z]/.test(pass)) {
            setError("Password must contain at least one lowercase letter.");
            return;
        }
        else {
            setError("");
            return;
        }
    }

    return (
        <div className="hero bg-base-200 min-h-screen">
            <Helmet>
                <title>Register | AppStore</title>
            </Helmet>
            <div className="hero-content flex-col ">
                <h1 className='font-bold text-3xl'>Register Your Account</h1>
                <div className="card card-body bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">

                    <form onSubmit={handleRegister} className="fieldset">
                        <label className="label">Name</label>
                        <input type="text" name='name' className="input" placeholder="Name" />
                        <label className="label">Email</label>
                        <input type="email" name='email' className="input" placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" name='password' value={password} onChange={handlePasswordChange} className="input" placeholder="Password" />
                        {
                            error && <p className='text-red-500'>{error}</p>
                        }
                        <label className="label">PhotoURL</label>
                        <input type="text" name='photourl' className="input" placeholder="PhotoURL" />
                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        <p className='text-center font-semibold text-gray-900 mt-1'>OR</p>
                        <button onClick={handleGoogleSignUp} className='btn btn-neutral'>Sign up with Google</button>
                        <p >Already have an account? <Link className='text-blue-600 ml-5' to="/login">Login</Link></p>
                    </form>

                </div>
            </div>
        </div>
    );
};

export default Register;