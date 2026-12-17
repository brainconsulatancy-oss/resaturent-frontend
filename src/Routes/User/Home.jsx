import React, { useState, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import { trendingDishes, menuData } from '../../constants';
import { bookmark } from '../../assets';
import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/workspace/PageHeader';
const table = '/images/dineflow-dining.webp';
const timing = '/images/dineflow-kitchen.webp';

const menuCategories = Object.keys(menuData);

export const Home = () => {
    const [activeTab, setActiveTab] = useState('lunch');
    const imgRef = useRef(null);
    const navigate = useNavigate();
    const { user } = useAuth();

    const getTagClass = (tag) => {
        switch (tag) {
            case 'New':
                return 'bg-yellow-400 text-yellow-900';
            case 'Recommended':
                return 'bg-[var(--button)] text-white';
            default:
                return '';
        }
    };

    const handleHover = () => {
        if (imgRef.current) {
            imgRef.current.style.transition = 'transform 0.3s ease-in-out';
            imgRef.current.style.transform = 'translateY(5px)';
            imgRef.current.addEventListener('mouseleave', () => {
                imgRef.current.style.transform = 'translateY(0)';
            });
        }
    };

    return (
        <div className="ws-guest-home">
            <PageHeader title={<>Good to see you, <em>{user?.name?.split(' ')[0] || 'friend'}.</em></>} description="Settle in. Discover something delicious, revisit a favourite, and make yourself at home." />
            <section className="ws-home-hero" aria-label="Discover the restaurant menu">
              <div className="ws-home-hero-copy"><span className="ws-eyebrow">A LITTLE SOMETHING TO LOOK FORWARD TO</span>
                <h2>Good food.<br /><em>Great company.</em></h2>
                <p>Fresh favourites and comforting classics. Find the meal that makes your day.</p>
                <button type="button" onClick={() => navigate('/menu')} className="ws-primary">Explore the menu <span aria-hidden="true">&#8599;</span></button>
              </div>
              <img src="/images/dineflow-pasta.webp" width="1400" height="1023" alt="Mushroom pappardelle with fresh spinach and parmesan" fetchPriority="high" />
            </section>

            <section className="ws-home-discovery grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_260px] gap-7 items-stretch">
                <div className="h-full flex flex-col">
                     <h2 className="text-2xl md:text-3xl font-semibold text-[var(--dark)] mb-6">Trending Dishes</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {trendingDishes.map((dish) => (
                             <div key={dish.id} className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-[var(--shadow)] hover:shadow-[var(--shadow-hover)] transition-shadow duration-300 flex flex-col items-center">
                                 <img src={dish.image} alt={dish.name} className="w-32 h-32 object-cover rounded-full mb-4" />
                                 <h3 className="text-lg md:text-xl font-bold text-[var(--primary)] mb-2">{dish.name}</h3>
                                 <p className="text-[var(--secondary)] text-sm mb-1">Category: {dish.category}</p>
                                 <p className="text-[var(--dark)] font-semibold mb-1">Price: ${dish.price.toFixed(2)}</p>
                                 <p className="text-[var(--secondary)] text-sm mb-1">Rating: {dish.rating} ⭐</p>
                                 <p className="text-[var(--secondary)] text-sm mb-4">Orders: {dish.orders}</p>
                                 <p className="text-[var(--secondary)] text-sm md:text-base">{dish.description}</p>
                             </div>
                         ))}
                     </div>
                 </div>
                <div className="h-full flex flex-col justify-center">
                     <h2 className="text-2xl md:text-3xl font-semibold text-[var(--dark)] mb-6">Todays deals</h2>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg flex-1 flex flex-col items-center justify-center">
                         <img src="/images/dineflow-pasta.webp" alt="Fresh pasta from the menu" className="w-32 h-32 object-cover rounded-full mb-4" />
                         <h3 className="text-lg md:text-xl font-bold text-[var(--primary)] mb-2">Special Discount</h3>
                         <p className="text-[var(--secondary)] text-sm mb-1">Get 20% off on all orders above $50!</p>
                         <button onClick={() => navigate('/menu')} className="mt-4 bg-[var(--button)] text-white py-2 px-4 rounded-md hover:bg-[var(--button)] transition-colors duration-300">
                             Order Now
                         </button>
                     </div>
                 </div>
             </section>

            <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-sm rounded-xl relative z-10">
                <h2 className="text-4xl md:text-5xl text-[var(--dark)] mb-8">Our Menu</h2>
                <div className="max-w-5xl mx-auto">
                    <div className="flex justify-center border-b border-gray-200 mb-8 overflow-x-auto pb-1">
                        {menuCategories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveTab(category)}
                                className={`px-4 sm:px-6 py-3 text-lg sm:text-2xl ws-guest-menu-category capitalize transition-colors duration-300 focus:outline-none whitespace-nowrap 
                                    ${activeTab === category ? 'text-[var(--button)] border-b-2 border-text-[var(--button)]' : 'text-gray-500 hover:text-[var(--button)]'}
                                    `}>
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-6">
                        {menuData[activeTab].slice(0, 6).map((item, index) => (
                            <div key={index} className="py-4 border-b border-gray-200">
                                <div className="flex justify-between items-center mb-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-md md:text-xl font-semibold text-gray-800">{item.name}</h3>
                                        {item.tag && (
                                            <span className={`px-2 py-0.5 text-xs font-semibold rounded-md ${getTagClass(item.tag)}`}>
                                                {item.tag}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-lg md:text-xl font-semibold text-gray-800">${item.price.toFixed(2)}</p>
                                </div>
                                <p className="text-gray-500 text-sm md:text-base">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <div className="flex justify-center -mt-8 mb-12">
                <button onMouseEnter={handleHover} className="menu-image flex items-center transition-all duration-300">
                    <img ref={imgRef} src={bookmark} onClick={() => navigate("/menu")} alt="See Full Menu" className="object-cover" />
                </button>
            </div>

            <section id="reservation" className="relative mt-12 rounded-xl z-10 bg-cover bg-center flex flex-col md:flex-row items-center justify-center min-h-[85vh] w-full" style={{ backgroundImage: `url(${table})` }}>
                <div className="absolute inset-0 backdrop-blur-3xs rounded-xl"></div>
                <div className="flex flex-col items-center justify-center relative z-10 w-full max-w-4xl mx-auto px-8 py-6 bg-white/95 min-h-[85vh]">
                    <div className="flex flex-col md:flex-row gap-8 w-full">
                        <form className="space-y-4 w-full max-w-lg mx-auto md:basis-[60%]">
                            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--dark)] mb-6">Reserve a Table</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                                    <input type="text" id="name" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-text-[var(--button)] focus:border-text-[var(--button)]" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                                    <input type="email" id="email" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-text-[var(--button)] focus:border-text-[var(--button)]" placeholder="Your Email" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                                    <input type="tel" id="phone" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-text-[var(--button)] focus:border-text-[var(--button)]" placeholder="Your Phone Number" />
                                </div>
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                                    <input type="date" id="date" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-text-[var(--button)] focus:border-text-[var(--button)]" />
                                </div>
                                <div>
                                    <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
                                    <input type="time" id="time" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-text-[var(--button)] focus:border-text-[var(--button)]" />
                                </div>
                                <div>
                                    <label htmlFor="guests" className="block text-sm font-medium text-gray-700">Number of Guests</label>
                                    <input type="number" id="guests" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-text-[var(--button)] focus:border-text-[var(--button)]" placeholder="Number of Guests" min="1" />
                                </div>
                                <div>
                                    <label htmlFor="occasion" className="block text-sm font-medium text-gray-700">Any special requests</label>
                                    <textarea id="occasion" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-text-[var(--button)] focus:border-text-[var(--button)]" placeholder="Your special requests"></textarea>
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-[var(--button)] text-white py-2 px-4 rounded-md hover:bg-[var(--button)] transition-colors duration-300">Reserve Now</button>
                        </form>
                        <div className="hidden md:block md:basis-[40%] rounded-4xl overflow-hidden bg-cover bg-center bg-no-repeat min-h-80vh"
                            style={{ backgroundImage: `url(${timing})` }}>
                            <p className="text-4xl text-[var(--primary)] font-['Shadows_Into_Light',_cursive] p-5">Opening Times</p>
                            <h3 className="text-base font-semibold text-white border-b border-dashed border-gray-300 my-5 mx-6">Mon - Fri: 10:00 AM - 10:00 PM</h3>
                            <h3 className="text-base font-semibold text-white border-b border-dashed border-gray-300 my-5 mx-6">Sat - Sun: 9:00 AM - 11:00 PM</h3>
                            <p className="text-sm text-gray-300">Feel free to visit us during our working hours or make a reservation for a special occasion!</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
