'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function WithdrawalPage() {
  const [amount, setAmount] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [status, setStatus] = useState('');

  const handleWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('출금 신청을 처리 중입니다... 💸');

    try {
      const res = await fetch('/api/withdrawal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, bankName, accountNumber })
      });
      const data = await res.json();

      if (data.success) {
        setStatus(`🎉 ${amount} P 출금 신청 접수 완료! (엄청난 부장 정책: 매주 수요일 일괄 정산)`);
        setAmount(''); setBankName(''); setAccountNumber('');
      } else {
        setStatus(`앗, 에러 발생: ${data.error}`);
      }
    } catch (err) {
      setStatus('서버 에러가 발생했습니다.');
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8 flex justify-center items-start pt-20">
      <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8 relative overflow-hidden">
        {/* 장식 효과 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>

        <div className="flex justify-between items-center mb-8 relative z-10">
          <h1 className="text-3xl font-bold text-blue-400">포인트 출금 신청 💸</h1>
          <Link href="/dashboard" className="text-sm text-gray-400 hover:text-white transition bg-gray-900 px-3 py-1 rounded-full border border-gray-700">
            ➔ 대시보드로
          </Link>
        </div>

        <div className="p-5 bg-gray-900/80 rounded-xl mb-8 flex justify-between items-center border border-gray-700 relative z-10">
          <span className="text-gray-400 font-medium">출금 가능 잔액</span>
          <span className="text-3xl font-bold text-white">45,000 <span className="text-blue-400 text-xl">P</span></span>
        </div>

        <form onSubmit={handleWithdrawal} className="flex flex-col gap-6 relative z-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">출금할 포인트 (최소 10,000 P)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              placeholder="예: 10000"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">입금받을 은행명</label>
            <input 
              type="text" 
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              placeholder="예: 국민은행"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">계좌번호 (숫자만 입력)</label>
            <input 
              type="text" 
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              placeholder="예: 123456789012"
              required
            />
          </div>

          <button type="submit" className="w-full py-4 mt-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-lg rounded-xl shadow-lg shadow-blue-500/30 transition active:scale-95">
            안전하게 출금 신청 완료하기
          </button>
        </form>

        {status && (
          <div className="mt-6 p-4 bg-green-900/20 border border-green-800 rounded-xl text-center text-sm font-bold text-green-400 relative z-10">
            {status}
          </div>
        )}
      </div>
    </main>
  );
}
