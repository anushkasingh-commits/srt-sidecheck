# Contributing

Try the overlap demo or run the examples in the README. A report about a real export is useful even if you cannot submit code. Please share only invented cue text and timestamps.

1. Read the open issues and mention which one you are tackling to avoid duplicate work.
2. Fork the project and work on a branch. Use Node.js 22 or newer.
3. Edit validation rules in sidecheck.mjs and add a regression case in sidecheck.test.mjs. Edit the browser UI in page.template.html. Run node build.mjs to regenerate docs/index.html and include the result.
4. Run node --test sidecheck.test.mjs. For UI changes, open docs/index.html locally and check both languages, the sample and a real file.
5. In your pull request, describe the original behavior, your change, and how you tested it. Keep each pull request focused on one user problem.

Please avoid uploading third-party subtitles, personal files or secrets. Contributions use the MIT license.

## 한국어 안내

이슈에서 작업할 내용을 골라 댓글을 남기고 포크한 저장소의 새 브랜치에서 작업해 주세요. 검사 규칙은 sidecheck.mjs에서, 웹 화면은 page.template.html에서 수정합니다. node build.mjs로 웹 파일을 다시 만들고 node --test sidecheck.test.mjs로 테스트한 후 변경 이유와 검증 방법을 적어 PR을 보내 주세요. 오류 예제에는 직접 만든 자막을 사용해 주세요.
