import React, { useEffect, useState, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Link } from 'react-router-dom';

// Vite 환경 변수 설정
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase URL or Key is not defined in the .env file.');
}

// Supabase 클라이언트 생성
const supabase = createClient(supabaseUrl, supabaseKey);

// 관리자 비밀번호
const CORRECT_ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

interface SupabaseFile {
  id: number;
  title: string;
  body: string;
  specfile: string;
  created_at: string;
  uploader: string;
  original_file_name: string;
}

// 파일명 안전하게 변환하는 함수 (한글 및 특수문자 대응 강화)
const sanitizeFileName = (fileName: string): string => {
  const lastDotIndex = fileName.lastIndexOf('.');
  const name = lastDotIndex > 0 ? fileName.substring(0, lastDotIndex) : fileName;
  const extension = lastDotIndex > 0 ? fileName.substring(lastDotIndex) : '';
  
  const sanitizedName = name
    .replace(/[&<>"'\/\\|?*:#]/g, '') // (기존) 특수문자 제거
    // 영문, 숫자, 하이픈(-), 언더스코어(_), 마침표(.)를 제외한 모든 문자를 _로 대체 (한글 포함)
    .replace(/[^a-zA-Z0-9.\-_]/g, '_') 
    .replace(/\s+/g, '_') // 공백을 언더스코어로
    .replace(/_{2,}/g, '_') // 연속 언더스코어 제거
    .replace(/^_|_$/g, ''); // 앞뒤 언더스코어 제거
  
  return sanitizedName + extension;
};

const MediaPage0: React.FC = () => {
  const [files, setFiles] = useState<SupabaseFile[]>([]);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({ title: '', body: '', file: null as File | null });
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  // 파일 목록을 가져오는 함수
  const fetchFiles = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('page')
        .select('*')
        .order('id', { ascending: false });
      
      if (error) {
        console.error('Supabase fetch error:', error.message);
        alert(`파일 목록 불러오기 실패: ${error.message}`);
      } else {
        setFiles(data || []);
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      alert('파일 목록을 불러오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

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

    try {
      const file = uploadForm.file;
      const originalFileName = file.name;
      
      // 강화된 파일명 정리 함수 사용
      const sanitizedFileName = sanitizeFileName(originalFileName);
      // MediaPage0.tsx는 'public/' prefix를 사용하지 않고 바로 파일명을 사용합니다.
      const fileNameForStorage = `${Date.now()}_${sanitizedFileName}`; 
      const filePath = fileNameForStorage;

      // Supabase Storage에 파일 업로드
      // MediaPage0.tsx는 'public/' prefix 없이 파일 경로를 업로드합니다.
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('downfiles')
        .upload(filePath, file);

      if (uploadError) {
        throw new Error(`파일 업로드 실패: ${uploadError.message}`);
      }

      // 업로드된 파일의 공개 URL 가져오기
      const { data: { publicUrl } } = supabase.storage
        .from('downfiles')
        .getPublicUrl(filePath);

      // DB에 파일 정보 저장
      const { data: insertData, error: insertError } = await supabase
        .from('page')
        .insert({
          title: uploadForm.title,
          body: uploadForm.body,
          specfile: publicUrl,
          original_file_name: originalFileName,
          uploader: 'admin'
        })
        .select();

      if (insertError) {
        // DB 저장 실패 시 업로드된 파일 삭제
        await supabase.storage.from('downfiles').remove([filePath]);
        throw new Error(`DB 저장 실패: ${insertError.message}`);
      }

      alert('파일이 성공적으로 업로드되었습니다.');
      setUploadForm({ title: '', body: '', file: null });
      
      // 파일 목록 새로고침
      await fetchFiles();
    } catch (error: any) {
      console.error('Upload error:', error);
      alert(error.message || '업로드 중 오류가 발생했습니다.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (file: SupabaseFile) => {
    if (!isAdmin) {
      alert('관리자 권한이 필요합니다.');
      return;
    }
    if (!window.confirm(`'${file.title}' 파일을 삭제하시겠습니까?`)) {
      return;
    }

    try {
      // specfile URL에서 파일 경로 추출
      const urlParts = file.specfile.split('/downfiles/');
      const filePath = urlParts.length > 1 ? decodeURIComponent(urlParts[1]) : null;

      if (!filePath) {
        throw new Error('스토리지 파일 경로를 찾을 수 없습니다.');
      }

      // Supabase Storage에서 파일 삭제
      const { error: storageError } = await supabase.storage
        .from('downfiles')
        .remove([filePath]);

      if (storageError) {
        console.error('스토리지 삭제 오류:', storageError);
        // 스토리지 삭제 실패해도 DB는 삭제 진행
      }

      // DB에서 파일 정보 삭제
      const { error: deleteError } = await supabase
        .from('page')
        .delete()
        .eq('id', file.id);

      if (deleteError) {
        throw new Error(`DB 삭제 실패: ${deleteError.message}`);
      }

      alert('파일이 성공적으로 삭제되었습니다.');
      setFiles(prev => prev.filter(f => f.id !== file.id));
    } catch (error: any) {
      console.error('Delete error:', error);
      alert(error.message || '삭제 중 오류가 발생했습니다.');
    }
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

      {/* 관리자 비밀번호 입력란 */}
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
        {isAdmin && (
          <span className="ml-2 text-sm text-green-600 font-semibold">✓ 관리자 모드</span>
        )}
      </div>

      {/* 파일 업로드 섹션 */}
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
          {uploadForm.file && (
            <p className="text-sm text-gray-600 mb-3">선택된 파일: {uploadForm.file.name}</p>
          )}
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

      {/* 로딩 상태 */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">파일 목록을 불러오는 중...</p>
        </div>
      )}

      {/* 파일 리스트 */}
      {!loading && filteredFiles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {search ? '검색 결과가 없습니다.' : '등록된 파일이 없습니다.'}
          </p>
        </div>
      )}

      {!loading && filteredFiles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFiles.map((file) => (
            <div key={file.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 ease-in-out">
              <div className="p-7">
                <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
                  <span className="mr-3 text-3xl">{getFileIcon(file.specfile)}</span>
                  {file.title}
                </h2>
                <p className="text-gray-600 mb-4 text-base leading-relaxed">{file.body}</p>
                {file.created_at && (
                  <p className="text-sm text-gray-400 mb-2">
                    업로드일: {new Date(file.created_at).toLocaleDateString('ko-KR')}
                  </p>
                )}
                {file.uploader && (
                  <p className="text-sm text-gray-400 mb-5">
                    업로더: {file.uploader}
                  </p>
                )}
                <div className="flex space-x-4">
                  <a
                    href={file.specfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={file.original_file_name || file.title}
                    className="inline-flex items-center px-5 py-2.5 text-base font-medium rounded-lg shadow-md text-white bg-indigo-600 hover:bg-indigo-700 transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                    </svg>
                    다운로드
                  </a>
                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(file)}
                      className="inline-flex items-center px-5 py-2.5 text-base font-medium rounded-lg shadow-md text-white bg-red-600 hover:bg-red-700 transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                      삭제
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MediaPage0;