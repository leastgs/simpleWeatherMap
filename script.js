// OpenWeatherMap API 설정
// TODO: 아래 URL과 API_KEY를 실제 값으로 교체하세요
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = 'YOUR_API_KEY_HERE';

// 오류 처리 함수
function handleError(error) {
    console.error('날씨 정보를 가져오는 중 오류가 발생했습니다:', error);
    document.getElementById('temp').textContent = '--';
    document.getElementById('description').textContent = '오류가 발생했습니다. 콘솔을 확인해주세요.';
}

// 날씨 정보 가져오기 함수
async function getWeather(city) {
    if (!city || city.trim() === '') {
        console.error('도시 이름을 입력해주세요.');
        document.getElementById('description').textContent = '도시 이름을 입력해주세요.';
        return;
    }

    try {
        // OpenWeatherMap API 호출
        const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=kr`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // 온도 표시 (소수점 첫째 자리까지)
        const temperature = Math.round(data.main.temp);
        document.getElementById('temp').textContent = `${temperature}°C`;

        // 날씨 상태 표시
        const description = data.weather[0].description;
        document.getElementById('description').textContent = description;

    } catch (error) {
        handleError(error);
    }
}

// 검색 버튼 클릭 이벤트 리스너
document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('searchBtn');
    const cityInput = document.getElementById('cityInput');

    // 검색 버튼 클릭 시
    searchBtn.addEventListener('click', function() {
        const city = cityInput.value.trim();
        getWeather(city);
    });

    // Enter 키 입력 시 검색
    cityInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            const city = cityInput.value.trim();
            getWeather(city);
        }
    });
});

