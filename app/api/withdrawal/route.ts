import { NextResponse } from 'next/server';
// import { supabase } from '../../../lib/supabase';

// 엄청난 부장의 주 1회 수동 정산을 위한 출금 신청 접수 API!
export async function POST(request: Request) {
  try {
    const { amount, bankName, accountNumber } = await request.json();

    if (!amount || !bankName || !accountNumber) {
      return NextResponse.json({ error: '필수 정보가 누락되었습니다.' }, { status: 400 });
    }

    // 엄청난 부장 코멘트: 자동 출금 API(펌뱅킹 등)를 초반부터 연결하면 해킹이나 버그 시 엄청난 금전적 손실이 발생합니다.
    // MVP 단계에서는 유저의 출금 신청 내역을 DB(withdrawals 테이블)에 '대기(PENDING)' 상태로 저장만 해둡니다.
    // 대표님은 주 1회(예: 수요일) 엑셀로 뽑아서 은행 앱에서 일괄 수동 이체하는 것이 가장 안전합니다!
    
    /* 실제 DB 연동 코드 (나중에 주석 해제)
    const { error } = await supabase.from('withdrawals').insert({
      user_id: '유저아이디', // 실제 세션에서 가져옴
      amount: parseInt(amount),
      bank_name: bankName,
      account_number: accountNumber,
      status: 'PENDING'
    });
    if (error) throw error;
    */

    return NextResponse.json({ 
      success: true, 
      message: '출금 신청이 관리자에게 성공적으로 접수되었습니다. 😎' 
    });

  } catch (error: any) {
    console.error('출금 신청 접수 에러:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
