import React from 'react';

const mediaFiles = [
  { name: 'HybridCA_brochure_CaF', fileName: 'HybridCA_brochure_CaF.pdf' },
  { name: '新한국형Ai-HybridCA장기비축저장기술_v3.0', fileName: '新한국형Ai-HybridCA장기비축저장기술_v3.0.pdf' },
  { name: '장기비축저장기술_요약서', fileName: '장기비축저장기술_요약서.pdf' },
];

const MediaPage: React.FC = () => {
  // PDF 다운로드 핸들러 함수
  const handleDownload = async (fileName: string) => {
    try {
      const response = await fetch(`MEDIA/${fileName}`);
      
      if (!response.ok) {
        throw new Error(`파일을 찾을 수 없습니다: ${response.status}`);
      }
      
      // ArrayBuffer로 응답을 받아서 Blob 생성
      const blob = await response.blob();
      
      // Blob이 비어있는지 확인
      if (blob.size === 0) {
        throw new Error('파일이 비어있습니다.');
      }
      
      // 올바른 MIME 타입으로 새 Blob 생성
      const pdfBlob = new Blob([blob], { type: 'application/pdf' });
      
      // 다운로드 링크 생성
      const url = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      
      // 링크를 DOM에 추가하고 클릭 후 제거
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // 메모리 정리
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('다운로드 중 오류 발생:', error);
      alert(`파일 다운로드 중 오류가 발생했습니다: ${error.message}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-12">MEDIA 자료실</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mediaFiles.map((file, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{file.name}</h2>
              <p className="text-gray-600 mb-4">파일: {file.fileName}</p>
              <button
                onClick={() => handleDownload(file.fileName)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                다운로드
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPage;