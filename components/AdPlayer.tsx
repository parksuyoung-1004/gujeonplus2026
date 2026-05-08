'use client';

import { useState } from 'react';

export default function AdPlayer({ userId }: { userId: string }) {
  const [status, setStatus] = useState('가입을 환영합니다! 아래 웰컴 광고를 끝까지 시청하시면 1,000 포인트를 즉시 지급해 드립니다.');
  const [isCompleted, setIsCompleted] = useState(false);

  // 엄청난 부장이 설계한 "시청 완료 시 1,000포인트씩 쫙~ 뿌려주는 로직" 실행!
  const handleAdComplete = async () => {
    setStatus('광고 시청 확인 중! 상위 조직으로 포인트를 쏘아 올립니다... 🚀');
    
    try {
      const res = await fetch('/api/points', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action: 'COMPLETE_AD_VIEW' })
      });
      
      const data = await res.json();
      
      if (data.success) {
        setStatus('🎉 완료! 본인 및 상위 9단계 부모님들께 1,000포인트씩 쫙~ 뿌렸습니다! 🎉');
        setIsCompleted(true);
      } else {
        setStatus('앗, 포인트 지급 중 에러가 발생했습니다. (하트비트 재검증 필요)');
      }
    } catch (error) {
      setStatus('서버와 통신할 수 없습니다.');
    }
  };

  return (
    <div className="p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 text-center max-w-2xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-4 text-blue-400">📺 웰컴 리워드 광고</h2>
      <p className="mb-6 text-gray-300 font-medium">{status}</p>
      
      {/* MVP 1단계 타겟: 유튜브 iframe API 연동 영역 (현재는 UI 목업) */}
      <div className="w-full aspect-video bg-black rounded-lg flex flex-col items-center justify-center mb-8 border border-gray-600 relative overflow-hidden">
        <span className="text-gray-500 text-lg mb-2">▶ 유튜브 광고 영상 재생 영역</span>
        <span className="text-sm text-gray-600">(재생 속도 조절 불가, 3초마다 하트비트 체크 중...)</span>
      </div>

      {!isCompleted && (
        <button 
          onClick={handleAdComplete}
          className="px-8 py-4 bg-green-600 hover:bg-green-500 rounded-xl font-bold text-lg transition-all w-full shadow-lg shadow-green-500/30 active:scale-95"
        >
          (MVP 테스트용) 광고 시청 100% 완료! 포인트 쏘기 💸
        </button>
      )}
    </div>
  );
}
