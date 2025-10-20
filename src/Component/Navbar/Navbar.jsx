import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import MyContainer from '../MyContainer/MyContainer';
import MyLink from '../MyLink/Mylink';
import AuthProvider from '../../Context/AuthContext/AuthProvider';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
    const { user, signOutFunc } = use(AuthContext)
    // console.log(user);

    const links = <>
        <li><MyLink to={'/'}>Home</MyLink></li>
        <li><MyLink to={'/login'}>Login</MyLink></li>
        <li><MyLink to={'/register'}>Register</MyLink></li>
        <li><MyLink to={'/deshboard'}>DeshBoard</MyLink></li>
        {user && <>
            <li><MyLink to={'/profile'}>Profile</MyLink></li>
            <li><MyLink to={'/order'}>Order</MyLink></li>
        </>
        }

    </>

    const handleSignOut = () => {
        signOutFunc()
            .then(() => {
                toast.success('SignOut Successfully')
            }).catch(() => {
                toast.error('SignOut UnSuccessfully')
            })
    }
    return (
        <MyContainer>
            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl">daisyUI</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    {
                        user ? <a className="btn" onClick={handleSignOut}>Sign Out</a> : <Link to={'/login'} className="">Sign In</Link>
                    }
                </div>
            </div>
        </MyContainer>
    );
};

export default Navbar;