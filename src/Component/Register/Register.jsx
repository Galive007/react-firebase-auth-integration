import React from 'react';
import { Link } from 'react-router';
import MyContainer from '../MyContainer/MyContainer';
// import { auth } from '../../Firebase/firebase.init';
// import { createUserWithEmailAndPassword } from 'firebase/auth';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import { use } from 'react';
import { toast } from 'react-toastify';

const Register = () => {
    // const AuthInfo = use(AuthContext)
    // console.log(AuthInfo);

    // const handleRegister = (e) => {
    //     e.preventDefault()
    //     const name = e.target.name.value;
    //     const email = e.target.email.value;
    //     const password = e.target.password.value;
    //     console.log({ name, email, password });


    //     createUserWithEmailAndPassword(auth, email, password).then((result) => {
    //         console.log(result.user);
    //     }).catch((err) => {
    //         console.log(err.message);
    //     })
    // }
    // useContext
    const { createUser } = use(AuthContext)

    const handleRegister = (e) => {
        e.preventDefault()
        const email = e.target.email.value
        const password = e.target.password.value

        createUser(email, password)
            .then((result) => {
                toast.success('Registration Successfully')
                console.log(result.user);

            })
            .catch(err => {
                console.log(err.message);

            })
    }



    return (
        <MyContainer>
            <div className="hero bg-base-200 min-h-screen">

                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleRegister}>
                            <fieldset className="fieldset">
                                <h1 className="mb-3 text-4xl font-bold text-center">Registration now!</h1>
                                <label className="label">Name</label>
                                <input type="text"
                                    name='name'
                                    className="input" placeholder="Full Name" />
                                <label className="label">Email</label>
                                <input type="email"
                                    name='email'
                                    className="input" placeholder="Email" />
                                <label className="label">Password</label>
                                <input type="password"
                                    name='password'
                                    className="input" placeholder="Password" />
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4">Registration</button>
                            </fieldset>
                            <p className='mt-4'>Already Have An Account! Please <Link to={'/Login'} className='font-semibold text-blue-400 hover:text-blue-700 underline'>Login</Link></p>
                        </form>
                    </div>
                </div>

            </div>
        </MyContainer>
    );
};

export default Register;