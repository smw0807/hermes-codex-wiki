function cmd_exec(params) {
    const { execSync } = require('child_process');

    try {
        // params.Cmd에서 명령어 가져오기
        const command = params.Cmd;

        if (!command) {
            throw new Error("명령어가 제공되지 않았습니다.");
        }

        // 명령어 실행 (UTF-8 인코딩 강제 설정)
        const output = execSync(command, {
            encoding: 'utf-8',
            maxBuffer: 10 * 1024 * 1024, // 10MB
            timeout: 600000, // 10분
            windowsHide: true,
            env: { ...process.env, PYTHONIOENCODING: 'utf-8' } // Python UTF-8 출력 강제
        });

        return output;
    } catch (error) {
        console.error('cmd_exec Error:', error);
        throw new Error(`명령어 실행 실패: ${error.message}`);
    }
}

module.exports = cmd_exec;