import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, subject, problemCount } = await req.json();

    if (!imageBase64 || !subject) {
      return NextResponse.json({ error: '이미지와 과목을 선택해주세요.' }, { status: 400 });
    }

    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    const systemPrompt = `당신은 중학교 ${subject} 전문 교사입니다.
학생이 업로드한 문제 사진을 분석하고, 관련 개념을 설명하며, 유사한 연습 문제를 만들어줍니다.
반드시 아래 JSON 형식으로만 응답하세요. 다른 텍스트는 포함하지 마세요.`;

    const userPrompt = `이 ${subject} 문제 사진을 분석해주세요.

다음 JSON 형식으로 응답해주세요:
{
  "topic": "문제의 주제/단원명",
  "concepts": ["핵심 개념 1", "핵심 개념 2", "핵심 개념 3"],
  "conceptSummary": "해당 단원의 중점 개념 요약 (3-5문장, 학생이 이해하기 쉽게)",
  "fillInBlanks": [
    {"question": "빈칸 문제 (___에 알맞은 말을 쓰시오)", "answer": "정답"},
    ... (10개)
  ],
  "similarProblems": [
    {
      "question": "유사 문제 내용",
      "options": ["선택지1", "선택지2", "선택지3", "선택지4"],
      "answer": "정답 (선택지 번호 또는 단답형)",
      "explanation": "해설"
    },
    ... (${problemCount}개)
  ]
}

주의:
- fillInBlanks는 반드시 10개
- similarProblems는 반드시 ${problemCount}개
- 업로드한 문제와 동일한 유형/난이도로 출제
- 중학교 수준에 맞게 작성`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:image/jpeg;base64,${base64Data}`, detail: 'high' },
            },
            { type: 'text', text: userPrompt },
          ],
        },
      ],
      max_tokens: 4000,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('응답이 없습니다.');

    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : '알 수 없는 오류';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
