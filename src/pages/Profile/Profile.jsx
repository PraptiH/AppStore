import React, { useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import profile from '../../assets/profile.jpg'
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';

const Profile = () => {

    const { user, updateUser } = useContext(AuthContext)

    const handleUpdate = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photourl = e.target.photourl.value;
        updateUser({ displayName: name, photoURL: photourl })
            .then(() => {
                toast.success('Profile updated successfully');
            })
            .catch(error => {
                console.log(error);
            });
    }

    return (
        <div className='mx-auto w-11/12 mt-20'>
            <Helmet>
                <title>User Profile</title>
            </Helmet>
            <h2 className='text-3xl font-bold'>Welcome {user.displayName ? user.displayName : 'User'}</h2>
            <div className='flex mt-10 items-center gap-5 p-5 '>
                <img className='border-2 rounded-full w-15 ' src={user.photoURL ? user.photoURL : profile} alt="" />
                <div>
                    <h2 className='text-xl font-semibold mt-2'>{user.displayName ? user.displayName : 'User'}</h2>
                    <p>{user.email ? user.email : 'No email available'}</p>
                </div>


            </div>

           
            <form onSubmit={handleUpdate}>
                <div className='flex flex-col gap-4 mx-auto w-10/12 min-h-screen'>
                    <label className="label">Name</label>
                    <input type="text" name='name' className="input" placeholder="Name" />

                    <label className="label">PhotoURL</label>
                    <input type="text" name='photourl' className="input" placeholder="PhotoURL" />
                    <button type="submit" className='bg-blue-500 text-white px-4 py-2 rounded w-70'>Update</button>
                </div>
            </form>

        </div>
    );
};

export default Profile;
