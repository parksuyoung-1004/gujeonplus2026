import { supabase } from '../lib/supabase';
import AdPlayer from '../components/AdPlayer';
import AuthForm from '../components/AuthForm';
import Link from 'next/link';

export default async function Home() {
  // 예시: 엄청난 부장이 짠 트리 빈자리 찾기 로직 뼈대!
  // 실제 연동 시 아래 주석을 풀고 사용합니다.
  // const { data: emptySlot } = await supabase.rpc('find_empty_slot');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-6 text-blue-400">RewardClick 🚀</h1>
        <div className="flex gap-4 justify-center mb-10">
          <Link href="/dashboard" className="px-6 py-3 bg-gray-700 rounded-lg font-bold hover:bg-gray-600 transition shadow-lg inline-flex items-center">
            📊 내 수익 대시보드 입장하기
          </Link>
        </div>
        <p className="text-xl mb-8">
          초고속 수익화 리워드 플랫폼, <br/>
          엄청난 부장이 기본 뼈대를 세팅 완료했습니다! 😎
        </p>
        
        {/* 엄청난 부장이 꽂아 넣은 찐 소셜 로그인 폼! */}
        <div className="w-full">
          <AuthForm />
        </div>
        
        {/* 엄청난 부장이 추가한 가입 직후 웰컴 광고 영역! */}
        <div className="w-full">
          <AdPlayer userId="test-user-uuid" />
        </div>
      </div>
    </main>
  );
}
