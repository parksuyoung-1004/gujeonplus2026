'use client';
import { supabase } from '../lib/supabase';

export default function AuthForm() {
  const handleSocialLogin = async (provider: 'kakao' | 'google') => {
    // 엄청난 부장의 간편 로그인 로직! Supabase가 OAuth 연동을 다 해줍니다.
    const { error } = await supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: 'http://localhost:3000/auth/callback',
      },
    });

    if (error) {
      console.error('로그인 에러:', error.message);
      alert('로그인 중 에러가 발생했습니다.');
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-sm mx-auto my-8 p-6 bg-gray-800 border border-gray-700 rounded-2xl shadow-xl">
      <h3 className="text-xl font-bold text-center text-white mb-2">🚀 1초 만에 회원가입 시작하기</h3>
      
      <button 
        onClick={() => handleSocialLogin('kakao')}
        className="w-full py-4 bg-[#FEE500] text-[#000000] font-bold rounded-xl shadow-md hover:bg-[#E5CF00] transition flex justify-center items-center gap-2"
      >
        <span className="text-xl">💬</span> 카카오로 1초 만에 시작하기
      </button>

      <button 
        onClick={() => handleSocialLogin('google')}
        className="w-full py-4 bg-white text-gray-800 font-bold rounded-xl shadow-md hover:bg-gray-100 transition flex justify-center items-center gap-2"
      >
        <span className="text-xl">🌐</span> Google로 안전하게 시작
      </button>

      <p className="text-sm text-gray-400 text-center mt-4">
        엄청난 부장 曰: "가입 즉시 엄청난 바이너리 트리의 최고 명당 빈자리에 자동 꽂힙니다! 😎"
      </p>
    </div>
  );
}
