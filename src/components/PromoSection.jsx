'use client';

import { Link } from 'react-router-dom';

const PromoSection = () => {
    return (
        <section className="relative overflow-hidden">
            <svg
                className="absolute top-0 left-0 w-full"
                viewBox="0 0 1200 100"
                preserveAspectRatio="none"
                style={{ height: '80px' }}
            >
                <path
                    d="M0,50 Q300,0 600,50 T1200,50 L1200,100 L0,100 Z"
                    fill="rgb(15, 23, 42)"
                />
            </svg>

            <div className="relative pt-20 pb-16 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="flex flex-col justify-center space-y-6">
                            <div>
                                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                                    FREE LENS
                                    <br />
                                    REPLACEMENT
                                </h2>
                            </div>

                            <p className="text-lg sm:text-xl text-gray-100 font-light">
                                Any Frame | Any Power | Any Reason
                            </p>

                            <Link
                                to="/find-stores"
                                className="inline-flex items-center justify-center bg-white text-blue-900 font-semibold py-3 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 w-fit"
                            >
                                Find Nearby Stores
                            </Link>

                            <p className="text-xs sm:text-sm text-gray-200 font-light">
                                ₹199/- FITTING CHARGES APPLY | APPLICABLE ON PREMIUM ANTI-GLARE LENSES
                            </p>
                        </div>

                        <div className="relative flex items-center justify-center">
                            <div className="relative w-full max-w-md">
                                <div className="relative mx-auto">
                                    <svg
                                        className="absolute -top-4 left-0 w-full"
                                        viewBox="0 0 300 50"
                                        preserveAspectRatio="none"
                                        style={{ height: '40px' }}
                                    >
                                        <path
                                            d="M0,30 Q150,5 300,30 L300,50 L0,50 Z"
                                            fill="rgb(30, 58, 138)"
                                        />
                                    </svg>

                                    <div className="relative bg-blue-800/50 rounded-2xl overflow-hidden pt-8 pb-0">
                                        <img
                                            src="https://static5.lenskart.com/media/uploads/sale-grid-080126.png"
                                            alt="Free Lens Replacement"
                                            className="w-full h-auto object-cover"
                                        />
                                    </div>

                                    <svg
                                        className="absolute -bottom-4 left-0 w-full"
                                        viewBox="0 0 300 50"
                                        preserveAspectRatio="none"
                                        style={{ height: '40px' }}
                                    >
                                        <path
                                            d="M0,20 Q150,45 300,20 L300,0 L0,0 Z"
                                            fill="rgb(30, 58, 138)"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <svg
                className="w-full"
                viewBox="0 0 1200 100"
                preserveAspectRatio="none"
                style={{ height: '80px' }}
            >
                <path
                    d="M0,50 Q300,100 600,50 T1200,50 L1200,0 L0,0 Z"
                    fill="rgb(15, 23, 42)"
                />
            </svg>
        </section>
    );
}

export default PromoSection;