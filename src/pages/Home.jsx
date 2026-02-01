import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HomeCarousel from '../components/Carousel';
import InfoSection from '../components/InfoSection';

function Home() {
    const navigate = useNavigate();

    // This effect protects the route, ensuring only logged-in users can see it.
    useEffect(() => {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn');
        if (isLoggedIn !== 'true') {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div>
            <HomeCarousel />
            <InfoSection />
            {/* The rest of the home page content will go here */}
        </div>
    );
}

export default Home;
