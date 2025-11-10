import { useState } from 'react';

export default function Herosection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoClick = () => {
    const video = document.getElementById('hero-video') as HTMLVideoElement;
    if (video) {
      if (isPlaying) {
        video.pause();
        setIsPlaying(false);
      } else {
        video.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <section id="home" className="min-h-screen bg-[#f5f5f5] relative overflow-hidden pt-20 md:pt-24">
      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-8 md:pt-14">
        {/* Decorative star */}
        <div className="hidden lg:block absolute left-24 top-80 text-4xl opacity-30">✦</div>
        
        {/* Main Heading */}
        <div className="text-center mb-2">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black leading-tight mb-2 md:mb-4">
            Turning Data Into Actionable
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 text-3xl md:text-4xl lg:text-5xl font-bold">
            {/* Pill image 1 */}
            <div className="hidden md:flex w-32 h-12 md:w-40 md:h-14 lg:w-48 lg:h-16 rounded-full overflow-hidden bg-gradient-to-r from-orange-300 to-teal-400">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop" 
                alt="Data visualization" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative">
              <span className="text-black">Insights</span>
              <span className="absolute left-1 top-1 text-gray-300 -z-10">Insights</span>
            </div>
            {/* Pill image 2 */}
            <div className="w-32 h-12 md:w-40 md:h-14 lg:w-48 lg:h-16 rounded-full overflow-hidden bg-gradient-to-r from-purple-300 to-pink-400">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop" 
                alt="Analytics dashboard" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="relative inline-block">
            <svg className="w-48 md:w-64 mx-auto" height="20" viewBox="0 0 300 20">
              <path d="M0 10 Q 150 20 300 10" stroke="#666" strokeWidth="2" fill="none"/>
            </svg>
          </div>
        </div>

        {/* Description */}
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-1 text-sm md:text-base lg:text-lg px-4">
          Data Analyst with 4+ years of specialized expertise in transforming complex datasets into strategic business intelligence solutions across healthcare, financial services, and insurance sectors.
        </p>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button className="bg-black border-4 md:border-8 z-10 text-white px-6 md:px-8 py-3 md:py-4 border-gray-100 rounded-full text-sm md:text-base transition">
            Why you should hire me!
          </button>
        </div>

        {/* Main Video */}
        <div className="relative max-w-4xl mx-auto mb-12 md:mb-16 -mt-6 md:-mt-8">
          <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl relative cursor-pointer" onClick={handleVideoClick}>
            <video 
              id="hero-video"
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              className="w-full h-[250px] md:h-[350px] lg:h-[400px] object-cover"
              poster="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop"
            />
            {/* Play/Pause Button Overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 transition-opacity">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all">
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            )}
          </div>
          {/* Decorative star */}
          <div className="hidden lg:block absolute -right-12 bottom-32 text-4xl opacity-30">✦</div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto pb-12 md:pb-20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-2">4+</div>
            <div className="text-gray-500 text-xs md:text-sm">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-2">2M+</div>
            <div className="text-gray-500 text-xs md:text-sm">Daily Transactions</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-2">$18M+</div>
            <div className="text-gray-500 text-xs md:text-sm">Cost Savings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-2">99.8%</div>
            <div className="text-gray-500 text-xs md:text-sm">Data Accuracy</div>
          </div>
        </div>
      </div>

    </section>
  )
}
