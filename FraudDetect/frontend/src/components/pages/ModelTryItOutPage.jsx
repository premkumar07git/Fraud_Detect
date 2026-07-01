import React, { useState, useEffect } from "react";
import axios from "axios";

const ModelTryItOutPage = () => {
    const [activeTab, setActiveTab] = useState("csv");
    const [file, setFile] = useState(null);
    const [productLink, setProductLink] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a CSV file to upload.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            setLoading(true);
            setError(null);
            const response = await axios.post("http://127.0.0.1:5000/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setResult(response.data);
        } catch (err) {
            setError("Failed to upload file. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleLinkAnalysis = async () => {
        if (!productLink) {
            setError("Please enter a product link.");
            return;
        }
        try {
            setLoading(true);
            setError(null);
            const response = await axios.post("http://127.0.0.1:5000/analyze", { url: productLink });
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.error || "Failed to analyze product link. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFile(null);
        setProductLink("");
        setResult(null);
        setError(null);
        if (document.getElementById("fileInput")) {
            document.getElementById("fileInput").value = "";
        }
    };

    return (
        <>
            <section className="bg-[#142F32] m-3">
                <div className="px-4 py-6 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-28">
                    <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
                        <div>
                            <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-blue-900 uppercase rounded-full bg-blue-100">
                                AI-Powered
                            </p>
                        </div>
                        <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-white sm:text-4xl md:mx-auto">
                            <span className="relative inline-block">
                                <span className="relative">Fraud Detect</span>
                            </span>{' '}Product Detection System
                        </h2>
                        <p className="text-base text-gray-300 md:text-lg">
                            Check a product link or CSV in seconds and see a clear authenticity result.
                        </p>
                    </div>
                    <div className="grid max-w-screen-lg mx-auto space-y-6 lg:grid-cols-2 lg:space-y-0 lg:divide-x">
                        <div className="space-y-6 sm:px-16">
                            <div className="flex flex-col max-w-md sm:flex-row">
                                <div className="mb-4 mr-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50">
                                        <svg className="w-8 h-8 text-blue-500 sm:w-10 sm:h-10" stroke="currentColor" viewBox="0 0 52 52">
                                            <polygon strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" points="29 13 14 29 25 29 23 39 38 23 27 23" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h6 className="mb-3 text-white text-xl font-bold leading-5">AI-Based Analysis</h6>
                                    <p className="text-sm text-white">
                                        Our intelligent model evaluates review sentiment and rating consistency to identify potential fake reviews.
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col max-w-md sm:flex-row">
                                <div className="mb-4 mr-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50">
                                        <svg className="w-8 h-8 text-blue-500 sm:w-10 sm:h-10" stroke="currentColor" viewBox="0 0 52 52">
                                            <polygon strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" points="29 13 14 29 25 29 23 39 38 23 27 23" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h6 className="mb-3 text-white text-xl font-bold leading-5">Real vs Fake Differentiation</h6>
                                    <p className="text-sm text-white">
                                        Compare customer ratings and reviews to determine authenticity with high accuracy.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-6 sm:px-16">
                            <div className="flex flex-col max-w-md sm:flex-row">
                                <div className="mb-4 mr-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50">
                                        <svg className="w-8 h-8 text-blue-500 sm:w-10 sm:h-10" stroke="currentColor" viewBox="0 0 52 52">
                                            <polygon strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" points="29 13 14 29 25 29 23 39 38 23 27 23" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h6 className="mb-3 text-white text-xl font-bold leading-5">User-Friendly Interface</h6>
                                    <p className="text-sm text-white">
                                        Easily upload and analyze product reviews with a simple and intuitive interface.
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col max-w-md sm:flex-row">
                                <div className="mb-4 mr-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50">
                                        <svg className="w-8 h-8 text-blue-500 sm:w-10 sm:h-10" stroke="currentColor" viewBox="0 0 52 52">
                                            <polygon strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" points="29 13 14 29 25 29 23 39 38 23 27 23" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h6 className="mb-3 text-white text-xl font-bold leading-5">Instant Results</h6>
                                    <p className="text-sm text-white">
                                        Get a detailed analysis within seconds and ensure you buy only genuine products.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
             <section className="py-14 flex bg-stone-100 flex-col items-center">
                <div className="text-center w-full mb-10">
                    <span className="relative flex justify-center">
                        <div
                            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-transparent bg-gradient-to-r from-transparent via-gray-500 to-transparent opacity-75"
                        ></div>

                        <span className="relative z-10 bg-stone-100 text-green-600 px-6">Detect Fake Reviews & Ensure Authenticity</span>
                    </span>
                    <h1 className="sm:text-5xl text-2xl font-salita title-font mb-4 text-gray-950">
                        AI-Powered Fake Product Detection
                    </h1>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base font-semibold text-gray-700">
                        Uncover fake product reviews with our advanced AI-based detection system. By analyzing customer feedback, sentiment patterns, and rating inconsistencies, our model provides an accurate authenticity score—helping you make informed decisions before purchasing
                    </p>
                </div>
                {/* Tabs Section & Result Display */}
                <div className="w-full max-w-xl bg-gray-800 drop-shadow-xl p-6 rounded-2xl shadow-lg">
                    <div className="flex justify-between mb-6 border-b border-gray-300">
                        <button
                            className={`w-1/2 py-3 text-center font-medium rounded-tl-2xl ${activeTab === "csv" ? "bg-green-500 text-white border-b-4 border-green-700" : "bg-transparent text-white hover:text-green-700"}`}
                            onClick={() => setActiveTab("csv")}
                        >
                            Analyze via Scraped CSV File
                        </button>
                        <button
                            className={`w-1/2 py-3 text-center font-medium rounded-tr-2xl ${activeTab === "link" ? "bg-green-500 text-white border-b-4 border-green-700" : "bg-transparent text-white hover:text-green-700"}`}
                            onClick={() => setActiveTab("link")}
                        >
                            Analyze Product via Link
                        </button>
                    </div>

                    {/* CSV Upload Form */}
                    {activeTab === "csv" && (
                        <div className="text-center">
                            <h2 className="text-lg font-semibold text-white mb-3">Upload CSV File</h2>
                            <p className="text-white text-sm mb-4">
                                Upload a CSV file containing product reviews and ratings. The system will analyze the data to detect fake reviews and assess product authenticity.
                            </p>
                            <div className="flex justify-center items-center  space-x-2">
                                <input
                                    type="file"
                                    id="fileInput"
                                    accept=".csv"
                                    onChange={handleFileChange}
                                    className="border p-2 rounded w-3/5 bg-white"
                                />
                                <div className="flex justify-center space-x-2">
                                    <button className="text-white bg-green-500 py-3 px-5 rounded hover:bg-green-600" onClick={handleUpload} disabled={loading}>
                                        {loading ? "Uploading..." : "Upload"}
                                    </button>
                                    <button className="text-white bg-red-500 py-3 px-5 rounded hover:bg-red-600" onClick={handleReset}>
                                        Reset
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Product Link Analysis Form */}
                    {activeTab === "link" && (
                        <div className="text-left">
                            <div className="mb-5 rounded-2xl border border-white/10 bg-[#0f2535] p-5 shadow-inner shadow-black/20">
                                <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Product link</p>
                                <h2 className="mt-2 text-2xl font-semibold text-white">Paste the review page URL</h2>
                                <p className="mt-2 text-sm leading-6 text-white/65">
                                    Use a supported product reviews link and the system will extract the reviews, score them, and show the result below.
                                </p>

                                <div className="mt-5 space-y-3">
                                    <div className="rounded-2xl border border-white/10 bg-white px-3 py-3 shadow-lg shadow-black/20">
                                        <label htmlFor="productLink" className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                                            Product URL
                                        </label>
                                        <input
                                            id="productLink"
                                            type="text"
                                            placeholder="Paste the Flipkart review page link here"
                                            value={productLink}
                                            onChange={(e) => setProductLink(e.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                                        />
                                    </div>

                                    {productLink && (
                                        <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-50 break-all">
                                            <span className="font-semibold text-cyan-200">Ready:</span> {productLink}
                                        </div>
                                    )}

                                    <div className="flex flex-col gap-3 sm:flex-row">
                                        <button
                                            className="inline-flex items-center justify-center rounded-full bg-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-60"
                                            onClick={handleLinkAnalysis}
                                            disabled={loading}
                                        >
                                            {loading ? "Analyzing..." : "Analyze link"}
                                        </button>
                                        <button
                                            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                                            onClick={handleReset}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && <p className="text-red-500 mt-2 text-center">{error}</p>}

                    {/* Result Display Inside the Same Card */}
                    {result && (
                        <div className="mt-6 bg-gray-800 p-4 rounded-lg shadow-md text-white">
                            <h2 className="text-lg font-semibold underline mb-3 text-center">Analysis Result</h2>
                            <p><strong>Product ID:</strong> {result.prod_id || "N/A"}</p>
                            <p><strong>Product Name:</strong> {result.prod_name || "N/A"}</p>
                            <p><strong>Total Reviews:</strong> {result.total_reviews}</p>
                            <p><strong>Fake Reviews Count:</strong> {result.fake_reviews_count}</p>
                            <p><strong>Fake Percentage:</strong> {result.fake_percentage}%</p>
                            <p>
                                <strong>Product Status: </strong>
                                <span className={`font-bold ${result.product_status === "Fake" ? "text-red-400" : result.product_status === "Likely Fake" ? "text-yellow-400" : "text-green-400"}`}>
                                    {result.product_status}
                                </span>
                            </p>

                            {/* Gauge Meter */}
                            <div className="flex flex-col items-center justify-center mt-6">
                                <svg viewBox="0 0 100 50" className="w-64">
                                    {/* Background Arc */}
                                    <path d="M10,50 A40,40 0 1,1 90,50" fill="none" stroke="#4B5563" strokeWidth="6" />

                                    {/* Colored Progress Arc */}
                                    <path
                                        d="M10,50 A40,40 0 1,1 90,50"
                                        fill="none"
                                        stroke={result.fake_percentage > 50 ? "#FF0000" : result.fake_percentage > 25 ? "#FFA500" : "#00FF00"}
                                        strokeWidth="6"
                                        strokeDasharray={`${(result.fake_percentage / 100) * 125} 125`}
                                        strokeLinecap="round"
                                        className="transition-all duration-500 ease-in-out"
                                    />

                                    {/* Needle Indicator */}
                                    <circle cx="50" cy="50" r="4" fill="white" />
                                    <text x="50" y="45" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">
                                        {result.fake_percentage}%
                                    </text>
                                </svg>
                                <p className="mt-2 text-xl font-extrabold">
                                    <span className={`font-bold ${result.product_status === "Fake" ? "text-red-400" : result.product_status === "Likely Fake" ? "text-yellow-400" : "text-green-400"}`}>
                                        {result.product_status}
                                    </span>
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </section>

        </>

           
    );
};

export default ModelTryItOutPage;
