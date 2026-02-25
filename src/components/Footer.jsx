'use client';

import { Mail, Facebook, Twitter, Instagram, Linkedin, Youtube, Lock } from 'lucide-react';
import { Link } from 'react-router-dom'; 

const Footer = () => {
    return (
        <footer className="w-full">
            <div className="w-full bg-gray-100 aspect-video sm:aspect-auto">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.0899999999997!2d77.20641!3d28.4595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3c91f8f8f8f%3A0x1234567890!2sNew%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full sm:h-96"
                />
            </div>

            <div className="bg-gray-800 text-white">
                <div className="bg-gray-700 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col gap-6 items-center">
                            <div className="flex justify-center">
                                <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                            </div>

                            <div className="text-center">
                                <h3 className="text-sm sm:text-base lg:text-lg font-bold uppercase tracking-widest mb-3">
                                    Sign Up To Our Mailing List To Stay One Step Ahead.
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                                    By clicking sign up, I confirm that I am over 18 years old and I agree that my email address can be used by Luxottica S.p.A. to send me exclusive offers, contents, news and other marketing communication as a member of the Ray-Ban (visit Privacy Policy for further information).
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto justify-center">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="px-3 sm:px-4 py-2 text-gray-900 text-sm flex-1 sm:flex-none sm:w-64 focus:outline-none"
                                />
                                <button className="bg-black text-white px-4 sm:px-6 py-2 font-bold uppercase tracking-wide text-sm hover:bg-gray-900 transition-colors whitespace-nowrap">
                                    Sign Up
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-t border-gray-600">
                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-4 sm:gap-6">
                        <div className="text-xs sm:text-sm font-bold uppercase tracking-widest">Follow Us</div>
                        <div className="flex gap-4 sm:gap-6">
                            <a href="#" className="text-white hover:text-gray-300 transition-colors">
                                <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>
                            <a href="#" className="text-white hover:text-gray-300 transition-colors">
                                <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>
                            <a href="#" className="text-white hover:text-gray-300 transition-colors">
                                <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>
                            <a href="#" className="text-white hover:text-gray-300 transition-colors">
                                <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>
                            <a href="#" className="text-white hover:text-gray-300 transition-colors">
                                <Youtube className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="px-4 sm:px-6 lg:px-8 py-6 border-t border-gray-600">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col gap-4 text-xs sm:text-sm font-semibold uppercase tracking-wide">
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 flex-wrap">
                                <select className="bg-gray-800 text-white border border-gray-600 px-3 py-1 cursor-pointer hover:border-gray-400 transition-colors text-xs">
                                    <option>🇮🇳 India</option>
                                </select>
                                <button className="text-white hover:text-gray-300 transition-colors text-left">
                                    How Can We Help
                                </button>
                                <button className="text-white hover:text-gray-300 transition-colors text-left">
                                    Contact Us
                                </button>
                            </div>
                            <button className="text-white hover:text-gray-300 transition-colors text-left">
                                Order Status Inquiry? - Click Here!
                            </button>
                        </div>
                    </div>
                </div>

                <div className="px-4 sm:px-6 lg:px-8 py-6 border-t border-gray-600">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col gap-6 mb-6">
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wide">
                                <Lock className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                                We Guarantee Every Transaction Is 100% Secure
                            </div>
                            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-start">
                                <span className="text-xs font-bold uppercase tracking-wide">Store Locator</span>
                                <span className="hidden sm:inline text-xs font-bold uppercase tracking-wide">|</span>
                                <span className="text-xs font-bold uppercase tracking-wide">Order Return</span>
                                <span className="hidden sm:inline text-xs font-bold uppercase tracking-wide">|</span>
                                <span className="text-xs font-bold uppercase tracking-wide">Returns / Refund Policy</span>
                                <span className="hidden sm:inline text-xs font-bold uppercase tracking-wide">|</span>
                                <span className="text-xs font-bold uppercase tracking-wide">Legal</span>
                                <span className="hidden sm:inline text-xs font-bold uppercase tracking-wide">|</span>
                                <span className="text-xs font-bold uppercase tracking-wide">Corporate Sale</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-start sm:justify-end gap-3 items-start sm:items-center">
                            <span className="text-xs font-bold uppercase tracking-wide">We Accept:</span>
                            <div className="flex gap-2 flex-wrap">
                                <div className="w-7 h-5 sm:w-8 sm:h-6 bg-red-600 rounded text-white text-xs flex items-center justify-center font-bold">MC</div>
                                <div className="w-7 h-5 sm:w-8 sm:h-6 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">AE</div>
                                <div className="w-7 h-5 sm:w-8 sm:h-6 bg-blue-800 rounded text-white text-xs flex items-center justify-center font-bold">V</div>
                                <div className="w-7 h-5 sm:w-8 sm:h-6 bg-red-500 rounded text-white text-xs flex items-center justify-center font-bold">M</div>
                                <div className="w-7 h-5 sm:w-8 sm:h-6 bg-orange-500 rounded text-white text-xs flex items-center justify-center font-bold">P</div>
                                <div className="w-7 h-5 sm:w-8 sm:h-6 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-bold">PT</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 border-t border-gray-600">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-xs text-gray-300 leading-relaxed">
                            Pictures and images on this website are for illustration purposes only. No qualities or characteristics of the products depicted herein could be inferred from the relevant pictures. Certain activities undertaken by Luxottica Group S.p.A. may be licensed under US Patent No. 6,624,843.{' '}
                            <Link href="#" className="underline hover:text-white transition-colors">
                                Copyright ©2025 Luxottica Group S.p.A.
                            </Link>{' '}
                            - All Rights Reserved
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 border-t border-gray-700">
                    <div className="max-w-7xl mx-auto text-center text-xs text-gray-400">
                        Copyright ©2026 Luxottica group. All Rights Reserved
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;