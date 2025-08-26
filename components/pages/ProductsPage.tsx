// src/components/pages/ProductsPage.tsx
import React from 'react';
import Card from '../ui/Card';
import { CheckIcon } from '../ui/Icon';

const ProductListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start">
    <CheckIcon className="flex-shrink-0 h-5 w-5 text-red-500 mt-1" />
    <span className="ml-2 text-slate-600">{children}</span>
  </li>
);

const ProductsPage: React.FC = () => {
  return (
    <div className="bg-slate-100">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            최적의 저장을 위한 HybridCA HardWare
          </h2>
          <p className="mt-4 text-xl text-slate-500">
            세계적으로 입증된 CaF의 혁신적인 제품 라인업을 만나보세요.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <Card title="CO2 SCRUBBERS" imageUrl="/caf-website/image11.jpg"> {/* 경로 수정 */}
            <ul className="space-y-3">
              <ProductListItem>CO2 제거, 산소 안정화, 에틸렌 제거 기능 동시 제공</ProductListItem>
              <ProductListItem>완전 자동화 시스템으로 최적의 CA 환경 유지</ProductListItem>
              <ProductListItem>저전력 소모와 낮은 유지 보수 비용</ProductListItem>
              <ProductListItem>모든 종류의 CA 저장고에 적용 가능</ProductListItem>
            </ul>
          </Card>
          <Card title="N2-PSA GENERATORS" imageUrl="/caf-website/image12.jpg"> {/* 경로 수정 */}
            <ul className="space-y-3">
              <ProductListItem>에너지 효율성 극대화 (최대 30% 절약)</ProductListItem>
              <ProductListItem>낮은 유지 보수 비용</ProductListItem>
              <ProductListItem>2개의 CMS 활성탄 통을 이용한 안정적 작동</ProductListItem>
              <ProductListItem>저압 블로워 및 진공 사용으로 안전성 확보</ProductListItem>
            </ul>
          </Card>
          <Card title="ETHYLENE REMOVAL (CEC)" imageUrl="/caf-website/image13.jpg"> {/* 경로 수정 */}
            <p className="mb-4">촉매 에틸렌 변환기(CEC)는 과일 숙성 및 곰팡이 성장을 억제하여 보관 품질을 극대화합니다.</p>
             <ul className="space-y-3">
              <ProductListItem>250°C 가열을 통한 효율적인 에틸렌 전환</ProductListItem>
              <ProductListItem>에너지 스윙 원리 적용으로 낮은 에너지 소모</ProductListItem>
              <ProductListItem>필터 소재 교체 불필요</ProductListItem>
            </ul>
          </Card>
          <Card title="CA STORAGE ACCESSORIES" imageUrl="/caf-website/image14.jpg"> {/* 경로 수정 */}
            <p className="mb-4">완벽한 CA 환경 구축을 위한 필수 부속품들을 제공합니다.</p>
             <ul className="space-y-3 text-sm">
                <ProductListItem>Combi/Hand meters, Flexible air buffers (‘lungs’)</ProductListItem>
                <ProductListItem>Pressure Relief Valve, CO2/O2 Analyzers</ProductListItem>
                <ProductListItem>Controlled Atmosphere Doors and Windows</ProductListItem>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;