
import React from 'react'
import 'typeface-roboto';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { Rajdhani } from 'next/font/google';
import Link from 'next/link';

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['600', '700'],
});
const WithOutLogged = () => {
  return (
     <div>
      <section className="py-20 px-6">
        <div className='flex flex-col sm:flex-row items-center text-center'>
          <h1 className={`${rajdhani.className} text-6xl font-extrabold text-[#5AE4A8] mb-4`}>
            What gets <br />measured gets managed.
          </h1>
          <img src="./img/hbg.png" alt="" />
        </div>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-lg text-[#5AE4A8] mb-10">
            Empower your thoughts and stay mentally resilient in a world full of distractions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-2xl shadow-2xl hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-green-500 mb-2">🧘 Mindfulness Training</h3>
              <p className="text-sm text-gray-600">Learn techniques to stay present and reduce mental noise.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-pink-500 mb-2">🧠 Focus Exercises</h3>
              <p className="text-sm text-gray-600">Practice short sessions to boost attention and clarity.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-sky-500 mb-2">📴 Digital Detox</h3>
              <p className="text-sm text-gray-600">Limit screen time and reduce mental fatigue.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-600 mb-2">📓 Thought Journaling</h3>
              <p className="text-sm text-gray-600">Track patterns, reflect deeply, and declutter your mind.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-green-700 mb-2">🎯 Goals & Productivity</h3>
              <p className="text-sm text-gray-600">Set clear objectives, stay focused, and achieve milestones faster.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-pink-700 mb-2">❤️ Relationships & Social</h3>
              <p className="text-sm text-gray-600">Build stronger bonds, nurture friendships, and create lasting memories.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">🎨 Creativity & Joy</h3>
              <p className="text-sm text-gray-600">Explore new ideas, express yourself, and find happiness in creation.</p>
            </div>

          </div>
          <div className="mt-12">
            <Link href='/signup'>
              <button className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition">
                Start Your Journey <ArrowRightAltIcon />
              </button>
            </Link>
          </div>
        </div>
      </section>
     </div>
  )
}

export default WithOutLogged;

export const WithLogged = () => {
  return (
    <div>page</div>
  )
}
