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

const MediaPage0: React.FC = () => {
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

  // 컴포넌트가 처음 마운트되거나 isAdmin 상태가 변경될 때 파일 목록을 가져옴
  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]); // fetchFiles 함수를 의존성 배열에 추가

  const handleAdminPasswordSubmit = () => {
    if (adminPasswordInput === CORRECT_ADMIN_PASSWORD) {
      setIsAdmin(true);
      alert('관리자 권한이 부여되었습니다.');
    } else {
      setIsAdmin(false);
      alert('관리자 비밀번호가 틀렸습니다.');
    }
    setAdminPasswordInput('');
  };

  const getFileIcon = (filePath: string) => {
    const ext = filePath.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf': return '📄';
      case 'doc':
      case 'docx': return '📝';
      case 'ppt':
      case 'pptx': return '📊';
      case 'xls':
      case 'xlsx': return '📈';
      case 'zip':
      case 'rar': return '🗜️';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif': return '🖼️';
      default: return '📁';
    }
  };

  const handleUpload = async () => {
    if (!isAdmin) {
      alert('관리자 권한이 필요합니다.');
      return;
    }
    if (!uploadForm.title || !uploadForm.file) {
      alert('제목과 파일을 입력해주세요.');
      return;
    }
    
    setUploading(true);
    
    const file = uploadForm.file;
    // ✨ 변경: 원래 파일명 추출
    const originalFileName = file.name;
    
    // ✨ 변경: Supabase Storage에 저장될 고유한 파일명 생성 (타임스탬프와 원본 파일명 사용)
    const fileNameForStorage = `${Date.now()}_${originalFileName}`;
    const filePath = fileNameForStorage; 

    // Supabase Storage에 파일 업로드
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('downfiles')
      .upload(filePath, file);

    if (uploadError) {
      alert('업로드 실패: ' + uploadError.message);
      setUploading(false);
      return;
    }

    // 업로드된 파일의 공개 URL 가져오기
    const publicUrl = supabase.storage
      .from('downfiles')
      .getPublicUrl(filePath).data.publicUrl;

    // DB에 파일 정보 저장 시 original_file_name 필드 추가
    await supabase.from('page').insert({
      title: uploadForm.title,
      body: uploadForm.body,
      specfile: publicUrl,
      // ✨ 추가: DB에 원래 파일명을 저장
      original_file_name: originalFileName, 
    });

    setUploadForm({ title: '', body: '', file: null });
    setUploading(false);
    
    // 파일 목록을 업데이트
    await fetchFiles();
  };

  const handleDelete = async (file: SupabaseFile) => {
    if (!isAdmin) {
      alert('관리자 권한이 필요합니다.');
      return;
    }
    if (!window.confirm(`'${file.title}' 파일을 삭제하시겠습니까?`)) return;
    
    // specfile URL에서 스토리지에 저장된 파일명을 추출합니다.
    const urlParts = file.specfile.split('/downfiles/');
    const filePath = urlParts.length > 1 ? urlParts[1] : null;

    if (!filePath) {
        console.error('스토리지 파일 경로 추출 오류:', file.specfile);
        alert('파일 삭제에 실패했습니다: 스토리지 경로를 찾을 수 없습니다.');
        return;
    }

    // Supabase Storage에서 파일 삭제
    const { error: storageError } = await supabase.storage
      .from('downfiles')
      .remove([filePath]);
      
    if (storageError) {
      console.error('스토리지 삭제 오류:', storageError);
      alert('파일 삭제에 실패했습니다.');
      return;
    }

    // DB에서 파일 정보 삭제
    await supabase.from('page').delete().eq('id', file.id);
    setFiles(prev => prev.filter(f => f.id !== file.id));
  };

  const filteredFiles = files.filter(file =>
    file.title.toLowerCase().includes(search.toLowerCase()) ||
    file.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">관리자 MEDIA 자료실</h1>
        <Link to="/media" title="일반 자료실로 돌아가기">
          <svg className="w-8 h-8 text-gray-600 hover:text-blue-500 cursor-pointer transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z"></path>
          </svg>
        </Link>
      </div>

      {/* 우측 상단 관리자 비밀번호 입력란 */}
      <div className="flex items-center space-x-2 mb-8 justify-end">
        <input
          type="password"
          placeholder="관리자 비밀번호"
          value={adminPasswordInput}
          onChange={e => setAdminPasswordInput(e.target.value)}
          onKeyPress={(e) => {
              if (e.key === 'Enter') {
                  handleAdminPasswordSubmit();
              }
          }}
          className="px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAdminPasswordSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-semibold transition duration-300"
        >
          확인
        </button>
      </div>

      {/* 파일 업로드 섹션 - isAdmin이 true일 때만 보임 */}
      {isAdmin && (
        <div className="bg-gray-100 p-6 rounded-lg mb-8 shadow-inner">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">새 파일 업로드</h2>
          <input
            type="text"
            placeholder="제목을 입력하세요"
            value={uploadForm.title}
            onChange={e => setUploadForm({ ...uploadForm, title: e.target.value })}
            className="w-full mb-3 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="파일 설명을 입력하세요"
            value={uploadForm.body}
            onChange={e => setUploadForm({ ...uploadForm, body: e.target.value })}
            rows={4}
            className="w-full mb-3 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
          ></textarea>
          <input
            type="file"
            onChange={e => setUploadForm({ ...uploadForm, file: e.target.files?.[0] || null })}
            className="mb-4 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-semibold shadow-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? '업로드 중...' : '파일 업로드'}
          </button>
        </div>
      )}

      {/* 검색 입력 필드 */}
      <input
        type="text"
        placeholder="제목 또는 설명으로 검색..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-8 px-5 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
      />

      {/* 파일 리스트업 섹션 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFiles.map((file) => (
          <div key={file.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 ease-in-out">
            <div className="p-7">
              <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
                <span className="mr-3 text-3xl">{getFileIcon(file.specfile)}</span> {file.title}
              </h2>
              <p className="text-gray-600 mb-4 text-base leading-relaxed">{file.body}</p>
              {file.created_at && (
                <p className="text-sm text-gray-400 mb-5">업로드일: {new Date(file.created_at).toLocaleDateString('ko-KR')}</p>
              )}
              <div className="flex space-x-4">
                <a
                  href={file.specfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  // ✨ 변경: DB에 저장된 'original_file_name'을 다운로드 파일명으로 사용합니다.
                  download={file.original_file_name} 
                  className="inline-flex items-center px-5 py-2.5 text-base font-medium rounded-lg shadow-md text-white bg-indigo-600 hover:bg-indigo-700 transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  다운로드
                </a>
                {/* 삭제 버튼 - isAdmin이 true일 때만 보임 */}
                {isAdmin && (
                  <button
                    onClick={() => handleDelete(file)}
                    className="inline-flex items-center px-5 py-2.5 text-base font-medium rounded-lg shadow-md text-white bg-red-600 hover:bg-red-700 transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    삭제
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPage0;