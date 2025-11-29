import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase/firebase.config';
import toast from 'react-hot-toast';
import { AuthContext } from '../../provider/AuthProvider';
import { Helmet } from 'react-helmet-async';

const Login = () => {
    const provider = new GoogleAuthProvider();
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    // const {user} = useContext(AuthContext);

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        signInWithEmailAndPassword(auth, email, password)
            .then(result => {
               
                setUser(result.user);
                toast.success('Login Successful');
                navigate(`${location.state ? location.state : '/'}`);
            })
            .catch(error => {
                console.log(error);
                toast.error('Login Failed');
            });
    }


    const handleGoogleSignIn = () => {
        signInWithPopup(auth, provider)
            .then(result => {
                setUser(result.user);
                toast.success('Login Successful');
                navigate(`${location.state ? location.state : '/'}`);
            })
            .catch(error => {
                console.log(error);
                toast.error('Login Failed');
            });
    }


    return (
        <div className="hero bg-base-200 min-h-screen">
            <Helmet>
                <title>Login | AppStore</title>
            </Helmet>
            <div className="hero-content flex-col ">
                <h1 className='font-bold text-3xl'>Login To Your Account</h1>
                <div className="card card-body bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">

                    <form onSubmit={handleLogin} className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" name="email" className="input" placeholder="Email" required />
                        <label className="label">Password</label>
                        <input type="password" name="password" className="input" placeholder="Password" required />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button type='submit' onSubmit={handleLogin} className="btn btn-neutral mt-4">Login</button>
                        <p className='text-center font-semibold text-gray-900 mt-1'>OR</p>
                        <button type='button' onClick={handleGoogleSignIn} className='btn btn-neutral mt'>Sign in with Google</button>
                        <p >Do not have an account? <Link className='text-blue-600 ml-5' to="/register">Register</Link></p>
                    </form>

                </div>
            </div>
        </div>

    );
};

export default Login;