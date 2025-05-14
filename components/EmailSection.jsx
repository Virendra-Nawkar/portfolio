"use client";
import React from "react";
import Github from "../public/github-icon.svg";
import Insta from "../public/insta.svg";
import Call from "../public/call.svg";
import Link from "next/link";
import Image from "next/image";

const EmailSection = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);
    formData.append("access_key", "7abee99c-d24f-4ed8-95c6-80d88adb9452");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setResult("Form Submitted Successfully!");
        event.target.reset();
      } else {
        setResult(`Error: ${data.message}`);
      }
    } catch (error) {
      setResult("Something went wrong. Please try again later.");
    }
  };

  return (
    <section id="contact" className="grid md:grid-cols-2 md:my-12 gap-4  p-6 relative">
      <div className="bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-300/30 to-transparent dark:from-primary-900 rounded-full h-80 w-80 z-0 blur-lg absolute top-3/4 -left-4 transform -translate-x-1/2 -translate-1/2" />

      <div>
        <h5 className="text-xl font-bold text-gray-900 dark:text-white my-2">Let's Connect</h5>
        <div className="text-gray-700 dark:text-gray-300 mb-4 max-w-md">
          Feel free to reach out if you'd like to collaborate, have any questions, or just want to connect. I'm open to new opportunities and discussions. You can contact me through any of the social links below.
          <h3 className="font-bold mt-5">
            Phone No:{" "}
            <a href="tel:+917249504669" target="_blank" className="underline text-blue-600 dark:text-blue-400">
              +91 7249504669
            </a>
          </h3>
          <h3 className="font-bold mt-1">
            Email:{" "}
            <a href="mailto:virendranawkar1@gmail.com" target="_blank" className="underline text-blue-600 dark:text-blue-400">
              virendranawkar1@gmail.com
            </a>
          </h3>
        </div>
        {/* add the icons here */}
        <div className="social flex flex-row gap-2">
          <Link
            href="https://www.linkedin.com/in/virendra-nawkar-7ab464246/"
            target="_blank"
            rel="noopener noreferrer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 text-black dark:text-white hover:text-blue-600 transition-colors"
              viewBox="0 0 24 24"
              fill="currentColor">
              <path d="M19,3H5C3.895,3,3,3.895,3,5v14c0,1.105,0.895,2,2,2h14c1.105,0,2-0.895,2-2V5C21,3.895,20.105,3,19,3z M9,17H6.477v-7H9 V17z M7.694,8.717c-0.771,0-1.286-0.514-1.286-1.2s0.514-1.2,1.371-1.2c0.771,0,1.286,0.514,1.286,1.2S8.551,8.717,7.694,8.717z M18,17h-2.442v-3.826c0-1.058-0.651-1.302-0.895-1.302s-1.058,0.163-1.058,1.302c0,0.163,0,3.826,0,3.826h-2.523v-7h2.523v0.977 C13.93,10.407,14.581,10,15.802,10C17.023,10,18,10.977,18,13.174V17z" />
            </svg>
          </Link>


          <Link
            href="https://github.com/Virendra-Nawkar"
            target="_blank"
            rel="noopener noreferrer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 text-black dark:text-white hover:text-gray-600 transition-colors"
              viewBox="0 0 24 24"
              fill="currentColor">
              <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.29 3.438 9.77 8.205 11.365.6.11.82-.26.82-.577v-2.234c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.204.085 1.838 1.236 1.838 1.236 1.07 1.832 2.809 1.302 3.495.996.108-.775.418-1.302.762-1.602-2.665-.3-5.467-1.332-5.467-5.933 0-1.31.47-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.51 11.51 0 0 1 3-.404c1.02.004 2.047.138 3.003.404 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.63-5.48 5.923.43.372.823 1.102.823 2.222v3.293c0 .32.216.694.825.576C20.565 22.266 24 17.79 24 12.5 24 5.87 18.63.5 12 .5z" />
            </svg>
          </Link>

          <Link
            href={"https://www.instagram.com/virendra_nawkar/"}
            target="_blank"
            rel="noopener noreferrer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 50 50"
              className="w-10 h-10 text-black dark:text-white"
              fill="currentColor">
              <path d="M 16 3 C 8.83 3 3 8.83 3 16 L 3 34 C 3 41.17 8.83 47 16 47 L 34 47 C 41.17 47 47 41.17 47 34 L 47 16 C 47 8.83 41.17 3 34 3 L 16 3 z M 37 11 C 38.1 11 39 11.9 39 13 C 39 14.1 38.1 15 37 15 C 35.9 15 35 14.1 35 13 C 35 11.9 35.9 11 37 11 z M 25 14 C 31.07 14 36 18.93 36 25 C 36 31.07 31.07 36 25 36 C 18.93 36 14 31.07 14 25 C 14 18.93 18.93 14 25 14 z M 25 16 C 20.04 16 16 20.04 16 25 C 16 29.96 20.04 34 25 34 C 29.96 34 34 29.96 34 25 C 34 20.04 29.96 16 25 16 z" />
            </svg>
          </Link>

          <a href="tel:+917249504669" target="_blank">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 50 50"
              className="w-10 h-10 text-black dark:text-white"
              fill="currentColor">
              <path d="M 39.03125 47 C 39.015625 47 39 47 38.984375 47 C 31.46875 46.753906 22.664063 39.46875 16.597656 33.398438 C 10.523438 27.328125 3.238281 18.519531 3.003906 11.039063 C 2.917969 8.414063 9.359375 3.746094 9.425781 3.699219 C 11.097656 2.535156 12.953125 2.949219 13.714844 4.003906 C 14.230469 4.71875 19.113281 12.117188 19.644531 12.957031 C 20.195313 13.828125 20.113281 15.125 19.425781 16.425781 C 19.046875 17.148438 17.789063 19.359375 17.199219 20.390625 C 17.835938 21.296875 19.519531 23.519531 22.996094 26.996094 C 26.476563 30.472656 28.695313 32.160156 29.605469 32.796875 C 30.636719 32.207031 32.847656 30.949219 33.570313 30.570313 C 34.851563 29.890625 36.140625 29.804688 37.019531 30.34375 C 37.917969 30.894531 45.296875 35.800781 45.976563 36.273438 C 46.546875 36.675781 46.914063 37.363281 46.988281 38.164063 C 47.058594 38.972656 46.808594 39.828125 46.289063 40.574219 C 46.246094 40.636719 41.632813 47 39.03125 47 Z" />
            </svg>
          </a>

        </div>
      </div>

      <div>
        <form onSubmit={onSubmit}>
          <div className="mb-6">
            <label htmlFor="Name" className="block text-sm mb-2 font-medium text-gray-900 dark:text-white">
              Name
            </label>
            <input
              type="text"
              name="name"
              required
              className="bg-gray-300 dark:bg-[#272150] border border-gray-300 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="Phone No" className="block text-sm mb-2 font-medium text-gray-900 dark:text-white">
              Phone No.
            </label>
            <input
              type="text"
              name="phoneno"
              required
              className="bg-gray-300 dark:bg-[#272150] border border-gray-300 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="Email" className="block text-sm mb-2 font-medium text-gray-900 dark:text-white">
              Your Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="bg-gray-300 dark:bg-[#272150] border border-gray-300 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="Message" className="block text-sm mb-2 font-medium text-gray-900 dark:text-white">
              Message
            </label>
            <textarea
              name="message"
              required
              className="bg-gray-300 dark:bg-[#272150] border border-gray-300 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white text-sm rounded-lg block w-full p-2.5"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg w-full py-2.5"
          >
            Send
          </button>
        </form>
        <span className="text-gray-900 dark:text-white mt-4 block">{result}</span>
      </div>
    </section>
  );
};

export default EmailSection;
