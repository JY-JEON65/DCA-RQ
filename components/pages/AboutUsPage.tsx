import React from 'react';

const AboutUsPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* 회사 소개 헤더 */}
        <header className="mb-16 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">
            About Us
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            농산물 고품질 장기 비축 보관 전문 기업, CaF의 이야기를 만나보세요.
          </p>
        </header>

        {/* 회사 프로필 섹션 */}
        <section className="mb-16 bg-white p-8 rounded-xl shadow-lg flex flex-col md:flex-row items-center gap-8">
          <img
            src="/caf-website/image81.jpg"
            alt="CaF Facility Overview"
            className="w-full md:w-1/2 h-64 object-cover rounded-lg shadow-md"
          />
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-6">회사 프로필</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              CaF(Cold & Fresh)는 농산물의 고품질 장기 비축 보관을 전문으로 하는 선도 기업입니다.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              2012년부터 CJ 비비고 김치와 대상 종가집에 절임배추를 OEM 납품하며, 화학적 보관 기술이 아닌 공기 조절 방식의 혁신적인 보관 프로젝트를 다년간 연구해 왔습니다.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              CaF는 “HybridCA” 기술을 바탕으로 세계 표준에 맞춘 DCA,ULO,PUCA,MA 장기 보관 프로젝트를 실현하며, 지속 가능한 농산물 보관 솔루션을 제공합니다.
            </p>
          </div>
        </section>

        {/* HybridCA 저장고 섹션 */}
        <section className="mb-16 bg-gradient-to-r from-blue-50 to-white p-8 rounded-xl shadow-lg flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-red-700 mb-6">세계 최고의 HybridCA 저장고</h2>
            <ul className="list-disc list-inside text-lg text-gray-600 space-y-3">
              <li>10년 이상의 풍부한 경험</li>
              <li>공기 조절 기술의 혁신으로 시장 선도</li>
              <li>국내외 프로젝트 수행</li>
              <li>HybridCA STORAGE SYSTEM 맞춤형 솔루션 제공</li>
            </ul>
          </div>
          <img
            src="/caf-website/image83.jpg"
            alt="HybridCA Storage"
            className="w-full md:w-1/2 h-64 object-cover rounded-lg shadow-md"
          />
        </section>

        {/* 당사의 사명 섹션 */}
        <section className="mb-16 bg-white p-8 rounded-xl shadow-lg flex flex-col md:flex-row items-center gap-8">
          <img
            src="/caf-website/kimchi.png"
            alt="CaF Vision Illustration"
            className="w-full md:w-1/2 h-64 object-cover rounded-lg shadow-md"
          />
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-6">당사의 사명</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              CaF는 혁신적인 보관 기술과 솔루션을 통해 DCA,ULO,PUCA,MA 보관 분야에서 최고의 파트너가 되는 것을 목표로 합니다.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              공기 조절 창고에서 제품을 보관하기 위한 최적의 장비 세트를 제공하며, 고객의 제품을 고품질로 유지합니다.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              유럽과 국내 연구기관들과의 공동기술로 과일과 채소의 장기 보관을 위한 저장고 구축, 장비 설치, 운영 및 유지보수에 대한 최고 수준의 지원을 제공합니다.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              CaF는 최신 기술을 활용한 장비와 신뢰성 있는 유지보수 서비스를 통해 장기 비축 보관의 새로운 기준을 제시합니다.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              질소 발생기, CO2 스크러버, 에틸렌 변환기, 기밀화 솔루션, 동적 제어 시스템(DCS), 그리고 HybridCA 기술을 접목한 저장창고 건설 및 재건축 서비스를 제공합니다.
            </p>
          </div>
        </section>

        {/* 저장 시설 현황 섹션 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">저장 시설 현황</h2>
          <img
            src="/caf-website/image82.jpg"
            alt="CaF Storage Facility Layout"
            className="w-full h-auto max-h-96 object-cover rounded-lg shadow-md mb-6"
          />
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
              <thead>
                <tr className="bg-blue-50">
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">대지</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">건축면적</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">7780.9m²</td>
                  <td className="px-6 py-4 text-sm text-gray-600">3864.24m²</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-8 w-full">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
              <thead>
                <tr className="bg-blue-50">
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">작업장</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">저온창고</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">숙성실</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">폐수처리</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">사무실</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">1822m²</td>
                  <td className="px-6 py-4 text-sm text-gray-600">1468m²</td>
                  <td className="px-6 py-4 text-sm text-gray-600">430m²</td>
                  <td className="px-6 py-4 text-sm text-gray-600">1일 70t</td>
                  <td className="px-6 py-4 text-sm text-gray-600">128m²</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-center items-center gap-4">
            <img src="/caf-website/haccp.png" alt="HACCP 인증" className="h-20" />
            <p className="text-xl font-semibold text-blue-900">식약처 HACCP 지정업소</p>
          </div>
        </section>

        {/* 인원 및 차량 현황 섹션 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">인원 및 차량 현황</h2>
          <div className="overflow-x-auto w-full mb-4">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
              <thead>
                <tr className="bg-blue-50">
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">관리</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">생산</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">품질</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">운송</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">계</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">비고</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">5</td>
                  <td className="px-6 py-4 text-sm text-gray-600">21</td>
                  <td className="px-6 py-4 text-sm text-gray-600">2</td>
                  <td className="px-6 py-4 text-sm text-gray-600">2</td>
                  <td className="px-6 py-4 text-sm text-gray-600">30</td>
                  <td className="px-6 py-4 text-sm text-gray-600">비정규 40</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
              <thead>
                <tr className="bg-blue-50">
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">냉동탑차</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">수량</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">승합차</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-blue-900 uppercase tracking-wider">수량</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">2</td>
                  <td className="px-6 py-4 text-sm text-gray-600">2</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">2</td>
                  <td className="px-6 py-4 text-sm text-gray-600">2</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 3개년 매출 섹션 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">3개년 매출 현황</h2>
          <p className="mt-4 text-xl font-semibold text-gray-600 text-center">
            2022년 120억 / 2023년 100억 / 2024년 105억
          </p>
        </section>

        {/* Name Card 섹션 */}
        <section className="mb-16 text-center">
          <img
            src="/caf-website/namecard.jpg"
            alt="Contact Information"
            className="w-full max-w-md mx-auto rounded-lg shadow-md"
          />
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;