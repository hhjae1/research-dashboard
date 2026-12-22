// 대시보드 기록. 새 작업이 생기면 RECORDS 맨 위에 한 줄 더하고 UPDATED·NOW 를 고친다.
// NOW 의 s 는 카드 라벨 옆 상태 배지(예: 계획됨)
// d 날짜 / t 주제(reality·alpamayo·safety·control·drone) / h 제목 / n 한두 문장 결과 / f GitHub 보고서 파일 이름(없으면 생략)
window.UPDATED = '2026-12-22';
window.REPO = 'https://github.com/hhjae1/Genesis_AI-REPORT/blob/main/';

window.NOW = [
  { k: '최근에 끝낸 일', h: 'STORM 네 조건 비교', n: '라이다 깊이와 속도 학습을 함께 적용해 차 위치 오차 14.79 → 5.52 m.' },
  { k: '지금 하는 일', h: '기존 ArtiFixer를 고정하고 적용', n: '차 모형을 보정 전에 넣자 추격 시점 상자 밖 번짐 39.0 → 12.4 %.' },
  { k: '다음 실험', s: '예정', h: '차 모형 먼저 + 최근 참고 사진', n: '차가 떠난 자리에 남는 차가 더 줄어드는지 확인하고 ArtiFixer 재학습 여부를 결정함.' }
];

window.TRACKS = {
  reality:  { h: 'Reality View', s: '2026-11-26', e: null },
  alpamayo: { h: 'Alpamayo 주행', s: '2026-09-09', e: '2026-11-25' },
  safety:   { h: '장애물과 교차 차량', s: '2026-08-10', e: '2026-08-25' },
  control:  { h: '차량 제어', s: '2025-11-17', e: '2026-08-03' },
  drone:    { h: '드론 강화학습', s: '2025-09-20', e: '2025-10-18' }
};

window.RECORDS = [
  { d: '2026-12-21', t: 'reality', h: 'ArtiFixer 없이 STORM 네 조건 비교', n: '라이다는 깊이 오차를, 속도 학습은 속도 오차를 줄임. 차 위치 오차는 둘 다 넣었을 때 가장 작음.' },
  { d: '2026-12-21', t: 'reality', h: '고정한 ArtiFixer 적용과 차 번짐', n: '과거 상자로 차를 옮기고 차 모형을 보정 전에 넣어 상자 밖 번짐 39.0 → 12.4 %. 차가 떠난 자리에 차가 조금 남음.' },
  { d: '2026-12-20', t: 'reality', h: 'STORM 라이다 입력과 물체 속도 학습', n: 'ArtiFixer로 보정하기 전 3D 맵을 먼저 정확하게 만들어 고칠 부분을 줄임.', f: '' },
  { d: '2026-12-19', t: 'reality', h: 'teacher 학습 데이터 구성 다시 설계', n: 'Alpamayo 데이터를 ArtiFixer 방식에 맞춰 다시 설계', f: '' },
  { d: '2026-12-15', t: 'reality', h: 'semantic map을 별도 토큰으로 넣는 구조로 변경', n: 'V-Tokens에 그대로 더하면 참고 사진 토큰이 오염되는 문제 → T·V-Tokens와 나란히 별도 토큰으로', f: '' },
  { d: '2026-12-14', t: 'reality', h: 'semantic map teacher 모델(S1) 학습과 중단', n: '교수님 확인 후 12.13 시작, semantic map을 넣어도 검증 결과가 같아 12.14 중단', f: '' },
  { d: '2026-12-12', t: 'reality', h: '실제 주행 영상의 semantic map 변환 확인', n: '낮·밤 20초 영상 변환 확인, 주차 차 경계 분리·밤 하늘 오분류', f: '[DIGLAB][26-12-10][허재원]Semantic_ArtiFixer_Design.md' },
  { d: '2026-12-12', t: 'reality', h: '붙어 보이는 차를 경계 채널이 갈라 주는지 주행 영상으로 확인', n: '맞닿은 차의 94~99 %가 한 덩어리 → 경계 채널로 90~95 % 분리', f: '[DIGLAB][26-12-10][허재원]Semantic_ArtiFixer_Design.md' },
  { d: '2026-12-12', t: 'reality', h: '학습 준비 마무리와 판별기 교차 확인', n: '학습·평가 스크립트 준비 완료, 두 번째 판별기로 기준 수치 재확인', f: '' },
  { d: '2026-12-11', t: 'reality', h: 'S3에서 이어 학습하는 방식 로컬 실측', n: 'S3 이어 학습 코드 작성, semantic map 쪽으로 학습 신호가 들어감을 확인', f: '' },
  { d: '2026-12-11', t: 'reality', h: 'semantic map 학습 계획 정리', n: '참고 사진에 semantic map을 넣는 구조와 두 학습 방식 정리', f: '[DIGLAB][26-12-10][허재원]Semantic_ArtiFixer_Design.md' },
  { d: '2026-12-10', t: 'reality', h: 'semantic map을 넣기 전 ArtiFixer 기준 성능 측정', n: '공개 ArtiFixer 기준 성능 측정, 밤 앞 카메라 사람 누락률 84 %', f: '[DIGLAB][26-12-10][허재원]Semantic_ArtiFixer_Design.md' },
  { d: '2026-12-03', t: 'reality', h: '3D 디코더 비교: DrivingForward와 STORM', n: 'STORM 지도는 빈자리가 적어 30 fps 보정에서 분홍 번짐 없음', f: '[DIGLAB][26-12-03][허재원]RealityView_DrivingForward_vs_STORM.md' },
  { d: '2026-12-02', t: 'reality', h: '주행 중 시점을 바꾸는 30 fps 화면', n: '차 뒤·위·옆을 도는 17.5초 영상, 빈 곳 많은 지도는 분홍 번짐' },
  { d: '2026-11-30', t: 'reality', h: 'ArtiFixer로 화면 보정', n: '과거 사진만 참고해 이어서 보정함, 사람 삭제·없는 차 생성 5건' },
  { d: '2026-11-29', t: 'reality', h: 'latent를 넣은 3D 디코더 학습', n: '처음 보는 221개 클립에서 차량 위치 오차 3.52 → 2.67 m' },
  { d: '2026-11-28', t: 'reality', h: 'latent로 만든 항공뷰 차량 지도', n: '차량 지도 IoU 0.193(DINOv2 0.165), 35 m 밖은 아직 약함' },
  { d: '2026-11-26', t: 'reality', h: 'Alpamayo latent에 3D 정보가 있는지 확인', n: '깊이 오차가 DINOv2와 비슷함(0.296 대 0.292), 4~14층이 가장 정확' },
  { d: '2026-11-25', t: 'alpamayo', h: '차선 지도를 쓰는 safety shield', n: '막힌 차로는 선을 넘어 지나가고 마주 오는 차는 기다림, 4장면 무충돌' },
  { d: '2026-11-24', t: 'alpamayo', h: '끼어드는 차 앞에서 safety shield 시험', n: 'shield를 끄면 4.98초에 충돌, 켜면 131.2 m 무충돌' },
  { d: '2026-11-20', t: 'alpamayo', h: 'Alpamayo 차 3대와 다른 차 6대가 함께 달린 장면', n: '9대 모두 무충돌, 최소 간격 0.69 m' },
  { d: '2026-11-18', t: 'alpamayo', h: '끼어드는 차와 급정거하는 앞차', n: '끼어든 차는 감속해 따라가고, 급정거한 앞차 뒤에서는 섰다가 따라 출발' },
  { d: '2026-11-16', t: 'alpamayo', h: '제어 계산 시간 단축', n: '룩업 테이블로 제어 계산을 줄임, 추종 오차는 그대로', f: '[DIGLAB][26-11-16][허재원]Nominal_SweepTable_ComputeTime.md' },
  { d: '2026-11-15', t: 'alpamayo', h: '경로 추종 제어기 비교', n: '앞 점만 따라가면 6.6초에 충돌, MPC를 넣자 끝까지 주행', f: '[DIGLAB][26-11-15][허재원]ClosedLoop_Nominal_vs_MPC.md' },
  { d: '2026-11-08', t: 'alpamayo', h: '독일 교차로 좌회전에서 판단 문장 읽기', n: '좌회전 궤적인데 문장에는 좌회전이 빠진 경우가 있음', f: '[DIGLAB][26-11-08][허재원]2DGS_OpenLoop_CoT_997bbf00.md' },
  { d: '2026-11-06', t: 'alpamayo', h: '서울 주행에서 판단 문장 읽기', n: '같은 문장에 5 km/h·63 km/h 계획 → 문장만으로 안전 판단 불가', f: '[DIGLAB][26-11-06][허재원]ADI_OpenLoop_CoT_Decisions.md' },
  { d: '2026-10-21', t: 'alpamayo', h: '서울 실차 데이터와 내비 안내', n: '내비 안내 문장을 넣자 회전 구간 경로 이탈 1.53 → 1.27 m', f: '[DIGLAB][26-10-21][허재원]ADI_RealCar_Nav_OpenLoop.md' },
  { d: '2026-10-12', t: 'alpamayo', h: 'Genesis 화면을 넣어도 Alpamayo가 같은 계획을 내는지 비교', n: '입력을 Genesis 화면으로 바꾸자 계획 오차 2.20 → 3.04 m', f: '[DIGLAB][26-10-12][허재원]Sim2Real_Render_vs_Real.md' },
  { d: '2026-09-09', t: 'alpamayo', h: 'Alpamayo, 규칙 가드, 제어기 연결', n: '계획의 66~99 %가 차선을 넘었지만 가드를 거친 차는 넘지 않음', f: '[DIGLAB][26-09-09][허재원]VLA_Nominal_Guard_Pipeline.md' },
  { d: '2026-08-25', t: 'safety', h: '안전 규칙 보완', n: '660개 상황 충돌 30 → 10건, 남은 건은 피할 수 없는 조건', f: '[DIGLAB][26-08-25][허재원]Crossing_Rule_Refinement.md' },
  { d: '2026-08-21', t: 'safety', h: '강화학습과 규칙을 넣고 빼며 비교', n: '규칙은 충돌을, 강화학습은 경로를 맡음. 서로 대신하지 못함', f: '[DIGLAB][26-08-21][허재원]4-Arm_Structure_vs_Learning.md' },
  { d: '2026-08-18', t: 'safety', h: '규칙 정지와 완화 학습 비교', n: '스스로 멈추게 한 정책은 회피의 79 %가 제동이 아닌 옆으로 비킴', f: '[DIGLAB][26-08-18][허재원]Crossing_Vehicle_Rule_vs_Relaxed.md' },
  { d: '2026-08-16', t: 'safety', h: '정지를 규칙으로 옮김', n: '동시 도착 충돌 40번 중 22 → 3번', f: '[DIGLAB][26-08-16][허재원]Crossing_Vehicle_Rule_Stop.md' },
  { d: '2026-08-14', t: 'safety', h: '가로지르는 차 앞 감속 학습', n: '거리 기반 속도 상한, 동시 도착 충돌 40번 중 14번으로 아직 많음', f: '[DIGLAB][26-08-14][허재원]Crossing_Vehicle_Yield_RL.md' },
  { d: '2026-08-10', t: 'safety', h: '정지 장애물 회피 학습', n: '회피율 57.5 → 100 %, 30 m 앞에서 보이는 장애물도 회피', f: '[DIGLAB][26-08-10][허재원]Obstacle_Avoidance_RL.md' },
  { d: '2026-08-03', t: 'control', h: '속도는 PID, 조향은 학습으로 분리', n: '처음 보는 31개 조건 모두 완주 (보정 없으면 6개)', f: '[26-08-03] Throttle_Control_BC_to_PID.md' },
  { d: '2026-07-14', t: 'control', h: '모방학습 조향에 강화학습 보정 추가', n: '20도 틀어진 출발에서 오차 5.19 → 0.25 m', f: '[26-07-14] BC_Frozen+Residual_RL_v2.md' },
  { d: '2026-06-27', t: 'control', h: '한국 도로규격에 맞춘 경로 153개', n: '가속도 한계 기준으로 경로를 만들고 경로별 정답 조향·스로틀 추출', f: '[26-06-27] Road-Standard Dataset & Golden Truth.md' },
  { d: '2026-06-01', t: 'control', h: 'Optuna로 MPPI 설정 탐색', n: '경로 오차 0.52 → 0.148 m', f: '[26-06-01] MPPI_optuna.md' },
  { d: '2026-05-24', t: 'control', h: 'genesis_vehicle SDK로 이전', n: '직접 만든 바퀴 물리를 SDK 계산으로 교체', f: '[26-05-24] Car_raywheel_api_convert.md' },
  { d: '2026-05-09', t: 'control', h: 'ray-wheel 차량 설계', n: '지면까지 거리로 힘을 넣어 바퀴 뜸 46 → 3 mm', f: '[26-05-09] car_raywheel.md' },
  { d: '2026-05-04', t: 'control', h: '브레이크를 쓰는 복구 제어', n: '밀려난 출발에서 조향·스로틀·브레이크로 경로 복귀', f: '[26-05-04] BC_Frozen+RL_BRAKE.md' },
  { d: '2026-04-27', t: 'control', h: '고정한 모방학습 모델과 강화학습 보정', n: '잘 달리는 모델은 고정하고 작은 보정값만 강화학습으로 학습', f: '[26-04-27] BC_Frozen+Residual_RL.md' },
  { d: '2026-04-27', t: 'control', h: '구동계 변화 실험 계획', n: '토크·노면 마찰이 바뀌는 상황을 단계별로 나눔', f: '[26-04-27] RL_Drivetrain_Process_Pipeline.md' },
  { d: '2026-04-13', t: 'control', h: '질량, 토크, 마찰이 주행에 주는 영향 정리', n: 'Genesis가 세 값을 계산에 쓰는 방식을 코드로 확인', f: '[26-04-13] Drivetrain_Process.md' },
  { d: '2026-04-06', t: 'control', h: '구동계 일반화 계획', n: '차 2만 대 동시 실행에서 가장 빠른 설정 확인', f: '[26-04-06] Drivetrain_Generalization_Pipeline.md' },
  { d: '2026-03-28', t: 'control', h: 'Sim2Sim 시행착오 정리, 피드백 반영', n: '두 시뮬레이터의 물리 차이를 문서·코드로 재확인', f: '[26-03-28] Sim2Sim_Review_feedback.md' },
  { d: '2026-03-15', t: 'control', h: 'Sim2Sim 시행착오 정리', n: '가속도·곡률만 맞추면 된다는 가정이 틀린 이유 정리', f: '[26-03-15] Sim2Sim_Review.md' },
  { d: '2026-03-04', t: 'control', h: 'Sim2Sim 첫 결과', n: '여섯 경로 평균 오차 0.64~1.69 m', f: '[26-03-04] Sim2Sim_result.md' },
  { d: '2026-02-23', t: 'control', h: 'MPPI 결과로 작은 신경망 학습', n: '오차·앞 곡률·속도로 조향·스로틀을 내는 입력 설계', f: '[26-02-23] Sim2Sim_Behavioral Cloning.md' },
  { d: '2026-02-18', t: 'control', h: 'MPPI로 정답 제어값 탐색', n: '매 프레임 여러 제어값을 시뮬레이션해 Blender 경로에 가장 가까운 값 선택', f: '[26-02-18] Sim2Sim_Golden Truth.md' },
  { d: '2026-02-02', t: 'control', h: 'Sim2Sim 파이프라인 구현', n: '제어 입력 대신 차의 움직임을 맞추는 방향으로 바꿈', f: '[26-02-02] Sim2Sim_Pipeline Implementation.md' },
  { d: '2026-01-25', t: 'control', h: '최적화가 안 풀린 문제', n: '구간을 나눠도 평균 85 m 벗어남, 서 있어도 27 m', f: '[26-01-25] UKMAC_optimization_problem.md' },
  { d: '2026-01-18', t: 'control', h: '경로 추종 강화학습 수정판', n: '입력에 맞춰 신경망 크기를 줄임', f: '[26-01-18] RL_Vehicle_Control_fixed_version.md' },
  { d: '2026-01-11', t: 'control', h: '강화학습 경로 추종 첫 시도', n: '드론 예제 구조로 목표점을 쫓는 차량 환경 제작', f: '[26-01-11] RL_Vehicle_Control.md' },
  { d: '2026-01-05', t: 'control', h: 'Pure Pursuit 모방학습', n: '입력에 목표점을 넣는 방법 정리', f: '[26-01-05] pure_pursuit_imitation_workflow.md' },
  { d: '2025-12-28', t: 'control', h: 'Blender 데이터 추출 정리', n: '뒷바퀴 회전 속도 부호 오류 수정', f: '[25-12-28] data_extraction.md' },
  { d: '2025-12-17', t: 'control', h: '데이터 추출 재점검', n: '추출 경로는 Blender와 거의 같음, 문제는 정답값·신경망 쪽', f: '[25-12-17] data_extraction_revision_and_issues.md' },
  { d: '2025-11-25', t: 'control', h: 'Blender 주행 데이터로 첫 모방학습', n: '위치·속도·조향각을 Genesis 좌표로 바꿔 첫 모방학습', f: '[25-11-25] blender data_genesis_mlp.md' },
  { d: '2025-11-17', t: 'control', h: '앞바퀴가 구르지 않던 문제', n: '차체 충돌 모양을 메시에서 상자로 바꿔 해결', f: '[25-11-17] urdf_collision_configuration_solution.md.md' },
  { d: '2025-10-18', t: 'drone', h: '학습 메모리 계산', n: '드론 8,192대 기록의 메모리 사용량을 항목별로 계산', f: '[25-10-18] drone_rollout_memory.md' },
  { d: '2025-10-14', t: 'drone', h: '학습 데이터가 모이는 방식', n: '환경 8,192개가 신경망 하나를 함께 쓰는 구조 정리', f: '[25-10-14] drone_training_gathering.md' },
  { d: '2025-10-14', t: 'drone', h: '시뮬레이션 시간 단위', n: '한 번 모으는 데이터 = 비행 2.27시간 분량', f: '[25-10-14] drone_time.md' },
  { d: '2025-09-30', t: 'drone', h: '보상 함수와 신경망', n: '17차원 관측 → 모터 4개 명령이 나오는 과정 확인', f: '[25-09-30] drone_mlp_reward.md' },
  { d: '2025-09-25', t: 'drone', h: '드론이 움직이는 원리', n: '네 모터 회전 속도 조합으로 기동·회전하는 원리 확인', f: '[25-09-25] drone_principle.md' },
  { d: '2025-09-22', t: 'drone', h: '드론 물리 법칙', n: '추력·공기 저항·반작용 토크를 식으로 정리', f: '[25-09-22] drone_physics.md' },
  { d: '2025-09-20', t: 'drone', h: '드론 URDF 읽기', n: '본체·프로펠러 구조가 URDF에 정의되는 방식 정리', f: '[25-09-20] drone_urdf.md' }
];
