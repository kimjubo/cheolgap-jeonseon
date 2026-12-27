# 순위표

Supabase의 `game3d_rankings` 테이블과 `rankings-3d` 함수를 쓴다.

- 난이도마다 상위 10개. 일반은 남은 광물 순, 무제한은 도달 파도 순이고 같으면 남은 광물, 그다음 먼저 등록한 기록이 앞선다.
- 일반은 30파도 클리어, 무제한은 게임 오버 뒤에만 등록할 수 있다. 점수는 클라이언트 자기 보고 방식이다.

활성화:

1. `supabase/schema-3d.sql`을 SQL Editor에서 실행한다. 여러 번 실행해도 된다.
2. `supabase/functions/rankings-3d/index.ts`를 `rankings-3d` 이름으로 배포하고 JWT 검증을 끈다.
3. 주소가 `data/rankings-3d-config.json`의 endpoint와 같은지 확인한다.

서버가 응답하지 않아도 게임과 이 기기 기록은 그대로 동작한다.
