import React, { useContext } from 'react';
import MyContainer from '../MyContainer/MyContainer';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
    const { signInWithEmailAndPasswordFunc } = useContext(AuthContext)

    const location = useLocation()
    const navigate = useNavigate()
    console.log(location);


    const handleSignIn = (e) => {
        e.preventDefault()
        // console.log('clicked');
        const email = e.target.email.value
        const password = e.target.password.value

        console.log({ email, password });

        signInWithEmailAndPasswordFunc(email, password)
            .then((result) => {
                console.log(result.user);
                toast.success('Login Successful')
                navigate(location.state || '/')
                e.target.reset()
            }).catch(err => {
                toast.error(err.message)
                console.log(err.message);
            })
    }
    return (
        <MyContainer>
            <div className="hero bg-base-200 min-h-screen">

                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleSignIn}>
                            <fieldset className="fieldset">
                                <h1 className="mb-3 text-4xl font-bold text-center">Login now!</h1>
                                <label className="label">Email</label>
                                <input type="email"
                                    name='email'
                                    className="input" placeholder="Email" />
                                <label className="label">Password</label>
                                <input type="password"
                                    name='password'
                                    className="input" placeholder="Password" />
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4">Login</button>
                            </fieldset>
                            <p className='mt-4'>You Haven't An Account! Please <Link to={'/register'} className='font-semibold text-blue-400 hover:text-blue-700 underline'>Registration</Link></p>
                        </form>
                    </div>
                </div>

            </div>
        </MyContainer>
    );
};

export default Login;