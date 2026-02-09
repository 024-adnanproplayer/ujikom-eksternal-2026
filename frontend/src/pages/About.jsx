import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
    <div id='about' className='bg-slate-950 p-10 text-white'>
      <div className="flex flex-col lg:flex-row items-center gap-10">
        <div className="w-full lg:w-1/2">
      <img
              src="/photos/homepage.avif"
              className="shadow-2xl rounded-2xl object-cover w-full h-auto"
              width={600}
              height={400}
              alt="foto"
              />
              </div>
              {/* Text Paragraph */}
      <div className="font-semibold w-full lg:w-1/2">
        <h1 className='text-3xl mb-4 text'>About Me</h1>
        <p className='mb-5'>
I am an aspiring Frontend Developer and UI/UX Designer who is passionate about creating intuitive and visually appealing digital experiences. Although I am still in the early stages of my professional journey, I have completed several small-scale projects, including personal websites, landing pages, and UI prototypes using tools such as React, Tailwind CSS, and Figma.</p>
        <p className='mb-5'>
          My focus lies in building responsive, user-centered interfaces while continuously improving my technical skills and design sense. I am eager to learn, open to feedback, and always striving to stay updated with current trends and best practices in both frontend development and UI/UX design.</p>
        <p>Currently, I am actively working on personal projects and collaborating on small freelance tasks to further develop my portfolio and gain practical experience in the field.</p>
      </div>
      </div>

      </div>
      <div className="bg-slate-950">
        <div className="text-gray-500 font-semibold flex gap-5 items-center justify-center p-20">
    <h1>©2025</h1>
    <h1>Contact</h1>
    <h1>Privacy & Legal</h1>
    </div>
        </div>
        </>
     ); 
}
