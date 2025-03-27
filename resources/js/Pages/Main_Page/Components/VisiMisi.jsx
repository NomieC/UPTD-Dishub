import React, { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";

const VisiMisi = () => {
    return (
        <div className="bg-gray-50 py-24 sm:py-32">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                <h2 className="text-center text-base/7 font-semibold text-indigo-600">
                    Deploy faster
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-center text-4xl font-semibold tracking-tight text-balance text-gray-950 sm:text-5xl">
                    Everything you need to deploy your app
                </p>
                <div className="w-full h-full mx-auto my-10 bg-gray-200 rounded-lg relative z-[1]">
                    <div className="flex items-center p-2.5">
                        <div className="px-1">
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ff605c]"></span>
                        </div>
                        <div className="px-1">
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ffbd44]"></span>
                        </div>
                        <div className="px-1">
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#00ca4e]"></span>
                        </div>
                    </div>
                    <div className="p-4">
                        {/* You can put content here */}
                        <p className="text-sm text-gray-500 text-center">
                            This is the card content.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisiMisi;
