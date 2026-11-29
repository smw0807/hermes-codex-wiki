# -*- coding: utf-8 -*-
import sys
import os
import io
from openai import OpenAI

# UTF-8 인코딩 강제 설정 (Windows 콘솔 문제 해결)
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

def transcribe_audio(api_key, audio_file_path, language="ko"):
    """
    OpenAI Whisper API를 사용하여 오디오 파일을 텍스트로 변환
    """
    try:
        # OpenAI 클라이언트 초기화
        client = OpenAI(api_key=api_key)

        # 오디오 파일 열기
        with open(audio_file_path, "rb") as audio_file:
            # Whisper API 호출
            transcript = client.audio.transcriptions.create(
                model="whisper-1",
                file=audio_file,
                language=language,
                response_format="text"
            )

        return transcript

    except Exception as e:
        return f"Error: {str(e)}"

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python whisper_api.py <API_KEY> <AUDIO_FILE_PATH> [LANGUAGE]")
        sys.exit(1)

    api_key = sys.argv[1]
    audio_file_path = sys.argv[2]
    language = sys.argv[3] if len(sys.argv) > 3 else "ko"

    result = transcribe_audio(api_key, audio_file_path, language)
    print(result)