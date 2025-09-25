import React, { useEffect, useState, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Link } from 'react-router-dom';

// Vite 환경 변수 설정
// .env 파일에 정의된 변수를 불러와 사용합니다.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

// 환경 변수가 유효한지 확인하는 로직 추가 (선택 사항)
if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase URL or Key is not defined in the .env file.');
}

// Supabase 클라이언트 생성
const supabase = createClient(supabaseUrl, supabaseKey);

// 관리자 비밀번호를 환경 변수에서 가져옵니다. (보안 강화)
const CORRECT_ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

interface SupabaseFile {
  id: number;
  title: string;
  body: string;
  specfile: string;
  created_at: string;
  uploader: string;
  // ✨ 추가: 원래 파일명을 저장할 필드
  original_file_name: string; 
}

const MediaPage: React.FC = () => {
  const [files, setFiles] = useState<SupabaseFile[]>([]);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({ title: '', body: '', file: null as File | null });
  
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  // 파일 목록을 가져오는 함수를 useCallback으로 감싸 재사용 가능하게 변경
  const fetchFiles = useCallback(async () => {
    // DB의 'page' 테이블에서 'original_file_name' 필드를 포함하여 모든 필드를 가져옴
    const { data, error } = await supabase.from('page').select('*').order('id', { ascending: false });
    if (error) {
      console.error('Supabase fetch error:', error.message);
    } else {
      setFiles(data || []);
    }
  }, []);

  // 컴포넌트가 마운트될 때 파일 목록을 가져옴
  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput === CORRECT_ADMIN_PASSWORD) {
      setIsAdmin(true);
      alert('관리자 권한이 부여되었습니다.');
    } else {
      alert('비밀번호가 올바르지 않습니다.');
    }
    setAdminPasswordInput(''); // 입력 필드 초기화
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadForm({ ...uploadForm, file: e.target.files[0] });
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.file) return;

    setUploading(true);

    const file = uploadForm.file;
    
    // ✨ 변경: 원래 파일명을 추출하여 변수에 저장
    const originalFileName = file.name;
    
    // 타임스탬프를 붙여 고유한 파일명 생성 (Supabase Storage에 저장될 이름)
    const fileNameForStorage = `${Date.now()}_${originalFileName}`;
    const filePath = `public/${fileNameForStorage}`; // 파일을 저장할 경로

    // Supabase Storage에 파일 업로드
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('downfiles') // 'downfiles' 버킷
      .upload(filePath, file);

    if (uploadError) {
      console.error('파일 업로드 오류:', uploadError);
      setUploading(false);
      return;
    }

    // 업로드된 파일의 공개 URL 가져오기
    const { data: publicURLData } = supabase.storage
      .from('downfiles')
      .getPublicUrl(filePath);
    
    // DB에 파일 정보 저장
    const { data: dbData, error: dbError } = await supabase.from('page').insert([
      {
        title: uploadForm.title,
        body: uploadForm.body,
        specfile: publicURLData.publicUrl,
        // ✨ 추가: DB에 원래 파일명을 저장
        original_file_name: originalFileName, 
      },
    ]);

    if (dbError) {
      console.error('DB 저장 오류:', dbError);
    } else {
      alert('파일이 성공적으로 업로드되었습니다.');
      // 업로드 후 상태 초기화 및 파일 목록 새로고침
      setUploadForm({ title: '', body: '', file: null });
      fetchFiles();
    }

    setUploading(false);
  };

  const handleDelete = async (file: SupabaseFile) => {
    if (!window.confirm('정말로 이 파일을 삭제하시겠습니까?')) return;

    // Supabase Storage에서 파일 삭제
    // 파일 URL에서 타임스탬프가 붙은 스토리지 파일 이름을 추출해야 합니다.
    const urlParts = file.specfile.split('/downfiles/');
    const filePath = urlParts.length > 1 ? urlParts[1] : null;

    if (!filePath) {
      console.error('스토리지 파일 경로 추출 오류:', file.specfile);
      alert('파일 삭제에 실패했습니다: 스토리지 경로를 찾을 수 없습니다.');
      return;
    }
    
    const { error: storageError } = await supabase.storage
      .from('downfiles')
      // 스토리지에 저장된 실제 경로(타임스탬프 포함)를 사용하여 삭제
      .remove([filePath]); 

    if (storageError) {
      console.error('스토리지 삭제 오류:', storageError);
      alert('파일 삭제에 실패했습니다.');
      return;
    }

    // DB에서 파일 정보 삭제
    const { error: dbError } = await supabase.from('page').delete().eq('id', file.id);

    if (dbError) {
      console.error('DB 삭제 오류:', dbError);
      alert('데이터베이스에서 파일 정보 삭제에 실패했습니다.');
    } else {
      alert('파일이 성공적으로 삭제되었습니다.');
      fetchFiles(); // 삭제 후 목록 새로고침
    }
  };

  // 검색어에 따라 파일을 필터링합니다.
  const filteredFiles = files.filter(file =>
    file.title.toLowerCase().includes(search.toLowerCase()) ||
    file.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* 관리자 권한 확인 섹션 */}
        {!isAdmin && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">관리자 로그인</h2>
            <form onSubmit={handlePasswordSubmit} className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <input
                type="password"
                value={adminPasswordInput}
                onChange={(e) => setAdminPasswordInput(e.target.value)}
                placeholder="관리자 비밀번호를 입력하세요."
                className="flex-grow p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                확인
              </button>
            </form>
          </div>
        )}

        {/* 파일 업로드 폼 (관리자만 보임) */}
        {isAdmin && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">파일 업로드</h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <input
                type="text"
                placeholder="제목"
                value={uploadForm.title}
                onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <textarea
                placeholder="설명"
                value={uploadForm.body}
                onChange={(e) => setUploadForm({ ...uploadForm, body: e.target.value })}
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows={4}
              ></textarea>
              <input
                type="file"
                onChange={handleFileChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={uploading}
                className="w-full px-6 py-3 text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {uploading ? '업로드 중...' : '업로드'}
              </button>
            </form>
          </div>
        )}

        {/* 검색창 */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="파일 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-4 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* 파일 목록 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFiles.map((file) => (
            <div key={file.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{file.title}</h2>
                <p className="text-gray-600 mb-4">{file.body}</p>
                {file.created_at && (
                  <p className="text-xs text-gray-400 mb-4">업로드일: {new Date(file.created_at).toLocaleDateString('ko-KR')}</p>
                )}
                <a
                  href={file.specfile}
                  // ✨ 변경: DB에 저장된 'original_file_name'을 다운로드 파일명으로 사용합니다.
                  download={file.original_file_name} 
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.707-8.707a1 1 0 011.414 0L10 10.586l1.879-1.879a1 1 0 111.414 1.414l-2.5 2.5a1 1 0 01-1.414 0l-2.5-2.5a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  다운로드
                </a>
                {isAdmin && (
                  <button
                    onClick={() => handleDelete(file)}
                    className="ml-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    삭제
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaPage;