import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Link } from 'react-router-dom'; // Link 컴포넌트 임포트

const supabaseUrl = 'https://khytzjktxmqdaftjfmsq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtoeXR6amt0eG1xZGFmdGpmbXNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxOTc1NTAsImV4cCI6MjA2OTc3MzU1MH0.GXMY5r3cgivmcGBRULqDB5faBUTYR9jf3MHxt4dtfBc';
const supabase = createClient(supabaseUrl, supabaseKey);

interface SupabaseFile {
  id: number;
  title: string;
  body: string;
  specfile: string;
  created_at: string;
  uploader: string;
}

const MediaPage0: React.FC = () => { {/* 컴포넌트 이름 MediaPage0으로 변경 */}
  const [files, setFiles] = useState<SupabaseFile[]>([]); // Supabase에서 가져온 파일 목록을 저장
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({ title: '', body: '', file: null as File | null });
  
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [isAdmin, setIsAdmin] = useState(false); // 관리자 권한 상태

  const CORRECT_ADMIN_PASSWORD = 'jj@23455'; // 관리자 비밀번호

  // 컴포넌트가 마운트될 때 Supabase에서 파일 목록을 가져옴
  useEffect(() => {
    const fetchFiles = async () => {
      // 'page' 테이블에서 모든 데이터를 최신순으로 가져옴
      const { data, error } = await supabase.from('page').select('*').order('id', { ascending: false });
      if (error) {
        console.error('Supabase fetch error:', error.message);
      } else {
        setFiles(data || []); // 가져온 데이터를 files 상태에 저장
      }
    };
    fetchFiles();
  }, []); // 빈 배열은 컴포넌트가 처음 렌더링될 때 한 번만 실행되도록 함

  // 관리자 비밀번호 입력 처리
  const handleAdminPasswordSubmit = () => {
    if (adminPasswordInput === CORRECT_ADMIN_PASSWORD) {
      setIsAdmin(true);
      alert('관리자 권한이 부여되었습니다.');
    } else {
      setIsAdmin(false);
      alert('관리자 비밀번호가 틀렸습니다.');
    }
    setAdminPasswordInput(''); // 입력 필드 초기화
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
    if (!uploadForm.title || !uploadForm.file) return alert('제목과 파일을 입력해주세요.');
    
    setUploading(true);
    const fileExt = uploadForm.file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage.from('downfiles').upload(fileName, uploadForm.file);
    if (error) {
      alert('업로드 실패: ' + error.message);
      setUploading(false);
      return;
    }

    const publicUrl = supabase.storage.from('downfiles').getPublicUrl(fileName).data.publicUrl;

    await supabase.from('page').insert({
      title: uploadForm.title,
      body: uploadForm.body,
      specfile: publicUrl,
    });

    setUploadForm({ title: '', body: '', file: null });
    setUploading(false);
    window.location.reload();
  };

  const handleDelete = async (file: SupabaseFile) => {
    if (!isAdmin) {
      alert('관리자 권한이 필요합니다.');
      return;
    }
    if (!window.confirm(`'${file.title}' 파일을 삭제하시겠습니까?`)) return;
    const filePath = file.specfile.split('/').pop();
    await supabase.storage.from('downfiles').remove([filePath || '']);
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
        <h1 className="text-4xl font-extrabold text-gray-900">관리자 MEDIA 자료실</h1> {/* 제목 변경 */}
        {/* 일반 MediaPage로 돌아가는 아이콘 추가 */}
        <Link to="/media" title="일반 자료실로 돌아가기">
          <svg className="w-8 h-8 text-gray-600 hover:text-blue-500 cursor-pointer transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z"></path>
          </svg>
        </Link>
      </div>

      {/* 우측 상단 관리자 비밀번호 입력란 */}
      <div className="flex items-center space-x-2 mb-8 justify-end"> {/* 위치 조정을 위해 justify-end 추가 및 mb-8 추가 */}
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