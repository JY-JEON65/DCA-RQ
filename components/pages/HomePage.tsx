import React, { useEffect, useState } from 'react';

const HomePage: React.FC = () => {
  const images = [
    '/caf-website/batang00.jpg',
    '/caf-website/batang01.jpg',
    '/caf-website/batang02.jpg',
    '/caf-website/batang03.jpg',
    '/caf-website/batang04.jpg',
    '/caf-website/batang05.jpg',
    '/caf-website/batang06.jpg',
    '/caf-website/batang07.jpg',
  
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  // 애니메이션 트리거 상태
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);
      setTimeout(() => setAnimate(true), 50); // 클래스 제거 후 다시 추가
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
      {/* Hero Section */}
      <style>
{`
@keyframes fly-in {
  0% { opacity: 0; transform: translateX(-60px) scale(0.95);}
  80% { opacity: 1; transform: translateX(8px) scale(1.02);}
  100% { opacity: 1; transform: translateX(0) scale(1);}
}
.fly-in {
  animation: fly-in 1s cubic-bezier(.7,.2,.3,1) both;
}
.fly-in-delay {
  animation: fly-in 1s cubic-bezier(.7,.2,.3,1) both;
  animation-delay: 0.5s;
}
`}
</style>
<section className="relative bg-slate-900">
        <div className="absolute inset-0 overflow-hidden">
          {images.map((img, index) => (
            <img
              key={index}
              className={`slideshow-img w-full h-full object-cover absolute top-0 left-0 transition-all duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
              src={img}
              alt={`슬라이드 ${index + 1}`}
              loading="lazy"
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-500 via-gray-400 to-gray-500 opacity-60 mix-blend-overlay" />
        </div>
        <div className="relative max-w-7xl mx-auto py-28 px-4 sm:py-36 sm:px-6 lg:px-8 text-white text-center z-10">
          <h1 className={`${animate ? 'fly-in' : ''} text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-shadow:_2px_2px_4px_rgba(0,0,0,0.6)]`}>
            최고의 품질을 위한 CaF HybridCA Technology
          </h1>
          <p className={`${animate ? 'fly-in-delay' : ''} mt-6 max-w-3xl mx-auto text-xl sm:text-2xl text-white font-semibold [text-shadow:_1px_1px_3px_rgba(0,0,0,0.7)]`}>
            완벽하게 제어된 공기저장을 위한 완전하고 혁신적인 솔루션
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-lg sm:text-xl font-semibold text-red-600 uppercase tracking-wide">OUR MISSION</h2>
          <h3 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900">
            신선함을 넘어, <span className="text-red-500">가치를 보관합니다</span>
          </h3>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            CaF는 과일 및 채소 보관을 위한 <span className="font-medium text-gray-800">Unique 솔루션</span>을 제공하며,
            <br className="hidden sm:block" />
            DCA, ULO, PUCA, MA 기술을 접목한 HybridCA 분야의 세계 최고 리더로 발돋움하고 있습니다.

          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Apple Card */}
          <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden">
            <img src="/caf-website/image2.jpg" alt="사과 이미지" className="h-60 w-full object-cover" />
            <div className="p-8">
              <div className="flex items-center justify-center w-12 h-12 bg-red-500 text-white rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="mt-6 text-2xl font-semibold text-gray-900">사과 12개월 보관</h4>
              <p className="mt-4 text-gray-600 text-base leading-relaxed">
                최첨단 <strong>DCA 기술</strong>을 통해 사과의 아삭함과 신선함을 최대 <strong>12개월</strong>까지 유지하여,
                언제나 최상의 맛을 즐길 수 있습니다.
              </p>
            </div>
          </div>

          {/* Cabbage Card */}
          <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden">
            <img src="/caf-website/image3.jpg" alt="배추 이미지" className="h-60 w-full object-cover" />
            <div className="p-8">
              <div className="flex items-center justify-center w-12 h-12 bg-red-500 text-white rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="mt-6 text-2xl font-semibold text-gray-900">배추 8개월 보관</h4>
              <p className="mt-4 text-gray-600 text-base leading-relaxed">
                김장철이 아니더라도 신선한 배추를 공급할 수 있도록, 최대 8개월중 <strong>6개월</strong>은 초기 품질 저하 없이 보관하는 기술을 보유하고 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;