import React, { useEffect, useState, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';

// Vite 환경 변수 설정
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase URL or Key is not defined in the .env file.');
}

const supabase = createClient(supabaseUrl, supabaseKey);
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

const MediaPage: React.FC = () => {
  const [files, setFiles] = useState<SupabaseFile[]>([]);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({ title: '', body: '', file: null as File | null });
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const fetchFiles = useCallback(async () => {
    const { data, error } = await supabase.from('page').select('*').order('id', { ascending: false });
    if (error) {
      console.error('Supabase fetch error:', error.message);
    } else {
      setFiles(data || []);
    }
  }, []);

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
    setAdminPasswordInput('');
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

    try {
      const file = uploadForm.file;
      const originalFileName = file.name;
      // 강화된 파일명 정리 함수 사용
      const sanitizedFileName = sanitizeFileName(originalFileName);
      const fileNameForStorage = `${Date.now()}_${sanitizedFileName}`;
      const filePath = `public/${fileNameForStorage}`; // 'public/' prefix는 그대로 유지

      const { error: uploadError } = await supabase.storage
        .from('downfiles')
        .upload(filePath, file);

      if (uploadError) {
        throw new Error(`파일 업로드 오류: ${uploadError.message}`);
      }

      const { data: publicURLData } = supabase.storage
        .from('downfiles')
        .getPublicUrl(filePath);
      
      const { error: dbError } = await supabase.from('page').insert([
        {
          title: uploadForm.title,
          body: uploadForm.body,
          specfile: publicURLData.publicUrl,
          original_file_name: originalFileName,
        },
      ]);

      if (dbError) {
        await supabase.storage.from('downfiles').remove([filePath]);
        throw new Error(`DB 저장 오류: ${dbError.message}`);
      }

      alert('파일이 성공적으로 업로드되었습니다.');
      setUploadForm({ title: '', body: '', file: null });
      fetchFiles();
    } catch (error: any) {
      console.error('Upload error:', error);
      alert(error.message || '업로드 중 오류가 발생했습니다.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (file: SupabaseFile) => {
    if (!window.confirm('정말로 이 파일을 삭제하시겠습니까?')) return;

    try {
      // Supabase public URL에서 파일 경로 추출 (예: .../storage/v1/object/public/downfiles/public/1678888888_filename.ext)
      const urlParts = file.specfile.split('/downfiles/');
      
      // 파일 경로가 'public/1678888888_filename.ext' 형식이라고 가정하고 디코딩
      // Supabase storage remove API는 bucket path를 제외한 경로를 요구합니다.
      const filePath = urlParts.length > 1 ? decodeURIComponent(urlParts[1]) : null;

      if (!filePath) {
        throw new Error('스토리지 파일 경로를 찾을 수 없습니다. URL 형식 확인 필요.');
      }
      
      const { error: storageError } = await supabase.storage
        .from('downfiles')
        .remove([filePath]); 

      if (storageError) {
        // 스토리지에 파일이 이미 없더라도 DB에서 삭제를 계속하기 위해 에러를 throw하지 않고 로그만 남깁니다.
        console.warn('스토리지 삭제 오류 (파일이 이미 삭제되었을 수 있음):', storageError);
      }

      const { error: dbError } = await supabase.from('page').delete().eq('id', file.id);

      if (dbError) {
        throw new Error(`DB 삭제 오류: ${dbError.message}`);
      }

      alert('파일이 성공적으로 삭제되었습니다.');
      fetchFiles();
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
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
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
              {uploadForm.file && (
                <p className="text-sm text-gray-600">선택된 파일: {uploadForm.file.name}</p>
              )}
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

        <div className="mb-8">
          <input
            type="text"
            placeholder="파일 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-4 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFiles.map((file) => (
            <div key={file.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{file.title}</h2>
                <p className="text-gray-600 mb-4">{file.body}</p>
                {file.created_at && (
                  <p className="text-xs text-gray-400 mb-4">
                    업로드일: {new Date(file.created_at).toLocaleDateString('ko-KR')}
                  </p>
                )}
                {file.uploader && (
                  <p className="text-xs text-gray-400 mb-4">
                    업로더: {file.uploader}
                  </p>
                )}
                <div className="flex gap-2">
                  <a // <-- 이 부분이 누락되어 있던 것을 추가했습니다.
                    href={file.specfile}
                    download={file.original_file_name}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    다운로드
                  </a>
                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(file)}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      삭제
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaPage;