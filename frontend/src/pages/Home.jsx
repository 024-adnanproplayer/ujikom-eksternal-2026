import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
    <div id="hero" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      
      <div className="z-10" />

      {/* Background Video */}
      <video
        src="/videos/background.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        ></video>

      {/* Content */}
      <div
        className="relative z-20 w-full max-w-5xl px-6 py-12 md:py-20 text-center text-white"
        >
        <h1 className="text-xl mb-2">Hello, I'm</h1>
        <h1 className="font-semibold text-2xl md:text-3xl lg:text-4xl mb-3">
          Muhammad Adnan
        </h1>
        <p className="text-sm md:text-base lg:text-lg leading-relaxed mb-5">
          UI UX & Web Developer
        </p>

        <div className="flex gap-5 justify-center items-center">
        <Link to="/orders">
          <button className="bg-[#00098a] hover:bg-white text-white hover:text-[#948f8f] border-4 border-transparent  py-2 px-8 md:px-10 lg:px-20 rounded-2xl text-sm md:text-base transition duration-300">
            Order Now
          </button>
        </Link>
        <Link to="/">
          <button className="bg-white hover:bg-white text-gray-600 hover:text-[#AA4848] border-4 border-transparent py-2 px-8 md:px-10 lg:px-20 rounded-2xl text-sm md:text-base transition duration-300">
            View Inventory
          </button>
        </Link>
        </div>
      </div>
    </div>

    {/* slide kedua */}

    <div id='about' className='bg-white w-full p-10 py-10 pt-30 text-black'>
      <div className="flex flex-col lg:flex-row items-center gap-10">
        <div className="w-full lg:w-1/2">
      <img
              src="/photos/homepage.avif"
              className="scale-100 hover:scale-105 duration-300 relative shadow-2xl rounded-2xl object-cover w-full h-auto"
              width={600}
              height={400}
              alt="foto"
              />
              
              </div>
              {/* Text Paragraph */}
      <div className="font-semibold w-full lg:w-1/2 ">
        <img
              src="/photos/cybertruck.avif"
              className="scale-100 hover:scale-105 duration-300 shadow-2xl rounded-2xl object-cover w-full h-auto"
              width={600}
              height={400}
              alt="foto"
              />
      </div>
      </div>

      </div>
      <div id='about' className='bg-white w-full p-10 py-10 text-black'>
      <div className="flex flex-col lg:flex-row items-center gap-10">
        <div className="w-full lg:w-1/2">
      <img
              src="/photos/Mobil-Merah.jpg"
              className="scale-100 hover:scale-105 duration-300 relative shadow-2xl rounded-2xl object-cover w-full h-auto"
              width={600}
              height={400}
              alt="foto"
              />
              <h1 className="absolute font-bold">TESS</h1>
              </div>
              {/* Text Paragraph */}
      <div className="font-semibold w-full lg:w-1/2 ">
        <img
              src="/photos/Model-X.jpg"
              className="scale-100 hover:scale-105 duration-300 shadow-2xl rounded-2xl object-cover w-full h-auto"
              width={600}
              height={400}
              alt="foto"
              />
      </div>
      </div>
      
      </div>
      <div className="bg-white">
        <div className="text-gray-500 font-semibold flex gap-5 items-center justify-center p-10">
    <h1>©2025</h1>
    <h1>Contact</h1>
    <h1>Privacy & Legal</h1>
    </div>
        </div>
        </>
     ); 
}
