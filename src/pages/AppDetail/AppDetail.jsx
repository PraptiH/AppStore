import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { FaStar } from "react-icons/fa";
import { CiStar } from "react-icons/ci";
import { AuthContext } from '../../provider/AuthProvider';
import { useContext } from 'react';


const AppDetail = () => {
    const { user } = useContext(AuthContext);
    const data = useLoaderData();
    const { id } = useParams();
    const [details, setDetails] = useState({});
    const [install, setInstall] = useState(false);
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");
    const { features, reviews } = details;


    useEffect(() => {
        const appDetail = data.find(app => app.id == id);
        setDetails(appDetail);

        const appState = localStorage.getItem(`install-${id}`);
        if (appState !== null) {
            setInstall(appState === 'true');

        }
        else {
            setInstall(false);
        }

        const ratingState = localStorage.getItem(`rating-${id}`);
        if (ratingState !== null) {
            setRating(Number(ratingState));
        }

    }, [data, id]);


    const handleInstall = () => {
        const newState = !install;
        setInstall(newState);
        localStorage.setItem(`install-${id}`, newState);
        if (newState) {
            localStorage.setItem(`${id}`, 'true')
        }
    }

    const alreadyInstalled = localStorage.getItem(`${id}`) === 'true';

    const handleRating = (star) => {
        if (rating === star) {
            setRating(0);
            localStorage.setItem(`rating-${id}`, 0);
        } else {
            setRating(star);
            localStorage.setItem(`rating-${id}`, star);
        }
    }

    const handleReview = () => {
        if (alreadyInstalled) {
            const newReview = {
                user: user.displayName,
                rating: rating,
                comment: review
            }
            setDetails(previousDetails => ({
                ...previousDetails,
                reviews: [...previousDetails.reviews, newReview]
            }))

            localStorage.setItem(`reviews-${id}`, JSON.stringify([...details.reviews, newReview]));
            setReview("");
            setRating(0);
        }
    }

    return (
        <div className='mt-20 mx-auto w-11/12'>
            <div className='flex items-center gap-10'>
                <img className='rounded-2xl w-40 shadow-2xl ' src={details.thumbnail} alt="" />
                <div className='space-y-4'>
                    <h2 className='font-bold text-4xl'>{details.name}</h2>
                    <h2 className='font-medium text-xl text-blue-500'>{details.developer}</h2>
                </div>
            </div>

            <div className='flex items-center gap-2 text-xl mt-5 px-5'>
                <h2>{details.rating}</h2>
                <FaStar />
            </div>

            <div>
                <button
                    className='bg-blue-400 w-full p-4 rounded-2xl mt-4 text-xl font-medium'
                    onClick={handleInstall}
                >
                    {
                        install ? 'Uninstall' : 'Install'
                    }
                </button>
            </div>

            <div className='mt-5'>
                <img className='w-full rounded-2xl' src={details.banner} alt="" />
                <p className='text-2xl font-bold py-5'>About this App</p>
                <h2 className='shadow-2xl rounded-xl p-4 text-xl  font-medium w-40 text-center'>{details.category}</h2>
                <h2 className='text-xl  font-medium mt-4'>{details.description}</h2>
            </div>

            <div className='mt-2'>
                <h2 className='font-bold text-2xl' >Features</h2>
                {features && Array.isArray(features) && features.map((feature, index) => (
                    <p key={index} className='text-lg font-medium py-2'>{feature}</p>
                ))}
            </div>

            <div className='mt-2'>
                <h2 className='font-bold text-2xl' >Ratings & Reviews</h2>
                <div className='gap-10'>
                    <div className='flex  items-center gap-2'>
                    </div>
                    {reviews && Array.isArray(reviews) && reviews.map((review, index) => (
                        <div key={index} className='text-lg font-medium py-2  mt-5 p-5 rounded-2xl shadow-2xl'>
                            <p className='text-lg font-medium py-2'>User: {review.user}</p>
                            <p className='flex items-center'>
                                Rating: {
                                    [...Array(review.rating)].map((_, index) => (
                                        <span key={index}><FaStar color="gold" /></span>
                                    ))}

                            </p>
                            <p className='text-lg font-medium py-2'>Comment: {review.comment}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className='space-y-2 mt-10'>
                <h2 className='font-semibold text-2xl'>Rate this App</h2>
                <p className='text-lg font-medium'>Tell others what you think</p>
                <div className='flex gap-5'>
                    {
                        [...Array(5)].map((_, index) => {
                            const star = index + 1;
                            return (
                                <span key={star} onClick={() => handleRating(star)} style={{ cursor: 'pointer' }}>
                                    {star <= rating ? <FaStar color="gold" /> : <CiStar color="gray" />}
                                </span>)
                        })
                    }
                </div>
                <p className='text-blue-500 text-lg font-medium'>Write a Review</p>
                <textarea value={review} onChange={(e) => setReview(e.target.value)} className='border w-70 h-30' name="review" id="review" placeholder="Write your review here..."></textarea>
                <br />
                <button onClick={handleReview} className='bg-blue-400 p-3 rounded-xl mt-2 font-semibold text-xl'>Submit Review</button>
            </div>
        </div>
    );
};

export default AppDetail;