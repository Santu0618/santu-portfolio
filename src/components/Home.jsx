
import React, { useState, useEffect, useRef } from 'react';
import { name } from '../constants';
import Footer from './Footer';

const Home = () => {
    const ref = useRef(0);
    const [text, setText] = useState('');

    // Typing effect for the name
    useEffect(() => {
        const interval = setInterval(() => {
            if (ref.current < name.length) {
                ref.current++;
                setText(prevText => prevText + name[ref.current - 1]);
            } else {
                clearInterval(interval);
            }
        }, 500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="area relative z-0 bg-black w-full min-h-screen overflow-hidden">

            {/* Animated Background */}
            <ul className="circles">
                {Array.from({ length: 10 }).map((_, index) => (
                    <li key={index}></li>
                ))}
            </ul>

            {/* Hero Section */}
            <div
                className="hero relative min-h-screen flex justify-center items-center text-white px-5 sm:px-10 pt-24 pb-32"
                id="hero"
            >

                {/* iPhone-style Glass Card */}
                <div
                    className="
                        relative
                        w-full
                        max-w-5xl
                        mx-auto
                        p-6
                        sm:p-10
                        md:p-14
                        rounded-[30px]
                        sm:rounded-[40px]

                        bg-white/[0.07]

                        backdrop-blur-2xl
                        border border-white/20

                        shadow-[0_15px_50px_rgba(0,0,0,0.4)]

                        before:absolute
                        before:inset-0
                        before:rounded-[inherit]
                        before:border
                        before:border-white/10
                        before:pointer-events-none

                        overflow-hidden
                    "
                    style={{
                        WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                        backdropFilter: 'blur(30px) saturate(180%)'
                    }}
                >

                    {/* Glass highlight */}
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/[0.08] to-transparent pointer-events-none"></div>

                    <div className="relative z-10">

                        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tight">
                            Hi, I'm{' '}
                            <span className="text-yellow-200 font-extrabold">
                                {text}
                            </span>
                        </h1>

                        <p className="mt-5 text-lg sm:text-xl md:text-2xl leading-relaxed text-gray-200 max-w-3xl">
                            I have a strong passion for learning and developing dashboards and conducting data analysis.
                        </p>

                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Home;
