import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Link } from 'react-router-dom'; // React Router Link 임포트

// Supabase 설정
const supabaseUrl = 'https://khytzjktxmqdaftjfmsq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtoeXR6amt0eG1xZGFmdGpmbXNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxOTc1NTAsImV4cCI6MjA2OTc3MzU1MH0.GXMY5r3cgivmcGBRULqDB5faBUTYR9jf3MHxt4dtfBc';
const supabase = createClient(supabaseUrl, supabaseKey);

interface SupabaseFile {
  id: number;
  title: string; // 파일 제목
  body: string; // 파일 설명
  specfile: string; // 파일 공개 URL
  created_at?: string;
  uploader?: string;
}

const MediaPage: React.FC = () => {
  const [files, setFiles] = useState<SupabaseFile[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchFiles = async () => {
      // 'page' 테이블에서 모든 파일을 최신순으로 가져옵니다.
      const { data, error } = await supabase.from('page').select('*').order('id', { ascending: false });
      if (error) {
        console.error('Supabase fetch error:', error.message);
      } else {
        setFiles(data || []);
      }
    };
    fetchFiles();
  }, []);

  // 검색어에 따라 파일을 필터링합니다.
  const filteredFiles = files.filter(file =>
    file.title.toLowerCase().includes(search.toLowerCase()) ||
    file.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-12"> {/* 제목과 아이콘 정렬을 위해 div 추가 */}
        <h1 className="text-4xl font-extrabold text-gray-900 text-center flex-grow">MEDIA 자료실</h1> {/* flex-grow로 가운데 정렬 */}
        {/* 관리자 페이지로 이동하는 아이콘 */}
        <Link to="/admin-media" title="관리자 페이지로 이동"> {/* Link 컴포넌트 사용 */}
          <svg className="w-8 h-8 text-gray-600 hover:text-red-500 cursor-pointer transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
        </Link>
      </div>

      {/* 검색 입력 필드 */}
      <input
        type="text"
        placeholder="제목 또는 설명으로 검색..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-8 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFiles.map((file) => (
          <div key={file.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{file.title}</h2>
              <p className="text-gray-600 mb-4">{file.body}</p>
              {file.created_at && (
                <p className="text-xs text-gray-400 mb-4">업로드일: {new Date(file.created_at).toLocaleDateString('ko-KR')}</p>
              )}
              <a
                href={file.specfile} // Supabase에서 가져온 파일 URL
                download={file.title} // 다운로드 시 파일 이름 설정 (선택 사항)
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                다운로드
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPage;