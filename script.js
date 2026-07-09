const defaultRoutine = {
  wake: '08:30 기상',
  breakfast: '08:30~09:00 아침 식사',
  workout: '09:00~10:30 헬스장 또는 런닝',
  clean: '10:30~11:00 집 도착 후 샤워',
  study1: '11:00~12:00 공부',
  lunch: '12:00 점심 식사',
  treadmill1: '13:00~14:00 런닝머신',
  study2: '14:00~17:30 공부',
  dinner: '17:30 저녁 식사',
  treadmill2: '18:00~19:00 런닝머신',
  study3: '19:00~23:00 공부',
  sleep: '23:30 취침'
};

const form = document.getElementById('routine-form');
const previewList = document.getElementById('preview-list');
const resetBtn = document.getElementById('reset-btn');
const saveStatus = document.getElementById('save-status');

function loadRoutine() {
  const saved = localStorage.getItem('my-routine');
  if (!saved) {
    return defaultRoutine;
  }

  try {
    return { ...defaultRoutine, ...JSON.parse(saved) };
  } catch (error) {
    console.error('저장된 루틴을 불러오지 못했습니다.', error);
    return defaultRoutine;
  }
}

function renderRoutine(routine) {
  const items = [
    ['기상', routine.wake],
    ['아침 식사', routine.breakfast],
    ['운동', routine.workout],
    ['샤워 / 정리', routine.clean],
    ['공부 1', routine.study1],
    ['점심 식사', routine.lunch],
    ['런닝머신', routine.treadmill1],
    ['공부 2', routine.study2],
    ['저녁 식사', routine.dinner],
    ['런닝머신 2', routine.treadmill2],
    ['공부 3', routine.study3],
    ['취침', routine.sleep]
  ];

  previewList.innerHTML = items
    .map(([label, value]) => `<li><strong>${label}</strong>: ${value}</li>`)
    .join('');
}

function populateForm(routine) {
  Object.entries(routine).forEach(([key, value]) => {
    const input = document.getElementById(key);
    if (input) {
      input.value = value;
    }
  });
}

function showStatus(message) {
  saveStatus.textContent = message;
}

function saveRoutine(event) {
  event.preventDefault();
  const formData = new FormData(form);
  const routine = Object.fromEntries(formData.entries());
  localStorage.setItem('my-routine', JSON.stringify(routine));
  renderRoutine(routine);
  showStatus('루틴이 저장되었습니다.');
}

function resetRoutine() {
  localStorage.removeItem('my-routine');
  populateForm(defaultRoutine);
  renderRoutine(defaultRoutine);
  showStatus('기본 루틴으로 초기화되었습니다.');
}

const routine = loadRoutine();
populateForm(routine);
renderRoutine(routine);
showStatus('수정한 내용은 자동으로 저장됩니다.');

form.addEventListener('submit', saveRoutine);
resetBtn.addEventListener('click', resetRoutine);
