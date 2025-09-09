import React from 'react';

const ResearchPage: React.FC = () => {
  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            연구 및 개발 (R&D)
          </h2>
          <p className="mt-5 text-xl text-gray-600">
            혁신을 향한 끊임없는 노력
          </p>
        </div>

        <div className="mt-14 bg-white rounded-2xl shadow-lg overflow-hidden transition-transform transform hover:scale-105 max-w-4xl mx-auto">
          <div className="relative h-68 w-full">
            <img
              className="h-full w-full object-cover"
              src="/caf-website/image51.jpg"
              alt="Laboratory research"
            />
          </div>
          <div className="mt-14 text-center">
            <h3 className="text-2xl font-bold text-red-600">우리의 사명</h3>
            <blockquote className="mt-6">
              <p className="mt-5 max-w-4xl mx-auto text-base text-gray-500">
                "혁신적인 제품과 보관 방법을 연구하고 구현하여 HybridCA 보관 기술 분야에서 귀사의 최고 파트너가 되는 것입니다."
              </p>
              <div className="mb-6"></div>
            </blockquote>
          </div>
        </div>

        <div className="mt-14 text-center">
          <h3 className="text-3xl font-bold text-gray-800">공동 연구개발 파트너십</h3>
          <p className="mt-5 max-w-3xl mx-auto text-base text-gray-600">
            CaF는 최고의 기술력을 유지하고 새로운 보관 솔루션을 개발하기 위해 유수의 기관과 협력합니다.<br />
            국립 농업진흥청과의 공동 실증연구를 통해 과학적 근거에 기반한 최첨단 기술을 고객에게 제공합니다.
          </p>

          {/* 좁은 이미지 그리드 영역 */}
          <div className="mt-6 max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-1 items-center justify-items-center">
            <img
              src="/caf-website/image52.jpg"
              alt="농촌진흥청 국립농업과학원"
              className="max-h-16 w-auto object-contain"
            />
            <img
              src="/caf-website/image53.jpg"
              alt="농촌진흥청 국립원예특작과학원"
              className="max-h-16 w-auto object-contain"
            />
            <img
              src="/caf-website/image54.jpg"
              alt="Van Amerongen CA techniek"
              className="max-h-16 w-auto object-contain"
            />
            <img
              src="/caf-website/image55.jpg"
              alt="CaF Cold&Fresh"
              className="max-h-16 w-auto object-contain"
            />
          </div>

          <p className="mt-5 text-base text-gray-600">
            CaF와 농업진흥청의 국립농업과학원, 국립원예특작과학원, 그리고 네덜란드의 Van Amerongen 이 만났습니다.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResearchPage;