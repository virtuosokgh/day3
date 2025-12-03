const API_KEY = 'db11fe308431d1fc3c8fb9ca70b9bb9a';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;

const moviesContainer = document.getElementById('moviesContainer');
const loading = document.getElementById('loading');

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        loading.classList.add('active');
        moviesContainer.innerHTML = '';
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            showError('현재 상영 중인 영화를 찾을 수 없습니다.');
        }
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        showError('영화 정보를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
        loading.classList.remove('active');
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    moviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/1a1a2e/ffffff?text=No+Poster';
    
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    
    card.innerHTML = `
        <img src="${posterPath}" 
             alt="${movie.title}" 
             class="movie-poster"
             onerror="this.src='https://via.placeholder.com/500x750/1a1a2e/ffffff?text=No+Poster'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-rating">
                <span class="star">⭐</span>
                <span>${rating}</span>
            </div>
        </div>
    `;
    
    return card;
}

// 에러 메시지 표시
function showError(message) {
    moviesContainer.innerHTML = `
        <div class="error-message">
            <p>${message}</p>
        </div>
    `;
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});

