import { supabase } from '../../lib/supabase';
import Link from 'next/link';

export default async function DashboardPage() {
  // 예시: 로그인한 유저 정보를 가져오고 포인트 내역을 조회하는 로직 (엄청난 부장 뼈대)
  // const { data: user } = await supabase.auth.getUser();
  // const { data: points } = await supabase.from('users').select('point_balance').eq('id', user.id).single();

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-700">
          <h1 className="text-3xl font-bold text-blue-400">내 수익 대시보드 💰</h1>
          <Link href="/" className="px-5 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition font-medium border border-gray-600">
            홈으로 돌아가기
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* 내 정보 카드 */}
          <div className="p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 flex flex-col justify-center">
            <p className="text-gray-400 text-sm mb-1">회원 코드</p>
            <p className="text-2xl font-bold mb-4 text-white">USER-240508-143000</p>
            <p className="text-gray-400 text-sm mb-1">가입 상태</p>
            <p className="text-green-400 font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              활성 (웰컴 시청 완료)
            </p>
          </div>

          {/* 포인트 카드 */}
          <div className="p-8 bg-gradient-to-br from-blue-900/50 to-gray-800 rounded-2xl shadow-xl border border-blue-800/50 md:col-span-2 flex flex-col justify-between relative overflow-hidden">
            {/* 장식용 빛 효과 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
            
            <div className="relative z-10">
              <p className="text-blue-300 text-sm font-medium mb-2">출금 가능 총 포인트</p>
              <h2 className="text-5xl font-extrabold text-white">45,000 <span className="text-2xl font-medium text-blue-200">P</span></h2>
            </div>
            <div className="flex justify-end mt-6 relative z-10">
              <Link href="/withdrawal" className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition shadow-lg shadow-blue-500/30 active:scale-95 inline-block">
                포인트 출금 신청하기 💸
              </Link>
            </div>
          </div>
        </div>

        {/* 수익 발생 내역 (포인트 합계만 표기) */}
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-200">
          <span>📈</span> 나의 수익 내역 요약
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-8 bg-gray-800 rounded-2xl border border-gray-700 shadow-xl flex flex-col items-center justify-center">
            <p className="text-gray-400 font-medium mb-2">오늘 발생한 수익 합계</p>
            <p className="text-4xl font-extrabold text-green-400">+ 3,000 P</p>
          </div>
          <div className="p-8 bg-gray-800 rounded-2xl border border-gray-700 shadow-xl flex flex-col items-center justify-center">
            <p className="text-gray-400 font-medium mb-2">총 누적 수익 합계</p>
            <p className="text-4xl font-extrabold text-blue-400">+ 45,000 P</p>
          </div>
        </div>
      </div>
    </main>
  );
}
