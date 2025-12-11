// 音乐数据
const songs = [
    {
        title: "夜曲",
        artist: "周杰伦",
        src: "/mp3/music1.mp3",
        cover: "https://picsum.photos/300/300?random=1",
        duration: "3:45"
    },
    {
        title: "七里香",
        artist: "周杰伦",
        src: "/mp3/music2mp3",
        cover: "https://picsum.photos/300/300?random=2",
        duration: "4:12"
    },
    {
        title: "晴天",
        artist: "周杰伦",
        src: "/mp3/music3.mp3",
        cover: "https://picsum.photos/300/300?random=3",
        duration: "4:29"
    },
    {
        title: "稻香",
        artist: "周杰伦",
        src: "/mp3/music0.mp3",
        cover: "https://picsum.photos/300/300?random=4",
        duration: "3:58"
    },
    {
        title: "青花瓷",
        artist: "周杰伦",
        src: "/mp3/music2.mp3",
        cover: "https://picsum.photos/300/300?random=5",
        duration: "4:02"
    }
];

// 获取DOM元素
const audioPlayer = new Audio();
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeSlider = document.getElementById('volume-slider');
const songTitle = document.getElementById('song-title');
const songArtist = document.getElementById('song-artist');
const albumArt = document.getElementById('album-art');
const playlist = document.getElementById('playlist');

let currentSongIndex = 0;
let isPlaying = false;

// 初始化播放器
function initPlayer() {
    // 设置第一首歌
    loadSong(currentSongIndex);
    
    // 生成播放列表
    renderPlaylist();
    
    // 设置音量
    audioPlayer.volume = volumeSlider.value / 100;
    
    // 事件监听
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    progressBar.addEventListener('click', setProgress);
    volumeSlider.addEventListener('input', setVolume);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', nextSong);
    audioPlayer.addEventListener('loadedmetadata', updateTotalTime);
    
    // 倍速按钮事件监听
    document.querySelectorAll('.speed-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有按钮的active类
            document.querySelectorAll('.speed-btn').forEach(b => {
                b.classList.remove('active');
            });
            
            // 给当前按钮添加active类
            this.classList.add('active');
            
            // 设置播放速度
            const speed = parseFloat(this.dataset.speed);
            audioPlayer.playbackRate = speed;
        });
    });
}

// 加载歌曲
function loadSong(index) {
    const song = songs[index];
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    albumArt.src = song.cover;
    audioPlayer.src = song.src;
    
    // 更新播放列表活动项
    updateActivePlaylistItem(index);
}

// 切换播放/暂停
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// 播放歌曲
function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audioPlayer.play();
}

// 暂停歌曲
function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    audioPlayer.pause();
}

// 上一首
function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        playSong();
    }
}

// 下一首
function nextSong() {
    currentSongIndex++;
    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        playSong();
    }
}

// 设置进度
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    audioPlayer.currentTime = (clickX / width) * duration;
}

// 更新进度条
function updateProgress() {
    const { currentTime, duration } = audioPlayer;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    
    // 更新时间显示
    currentTimeEl.textContent = formatTime(currentTime);
}

// 更新总时间
function updateTotalTime() {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
}

// 设置音量
function setVolume() {
    audioPlayer.volume = this.value / 100;
}

// 格式化时间
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    
    const minutes = Math.floor(seconds / 60);
    seconds = Math.floor(seconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

// 渲染播放列表
function renderPlaylist() {
    playlist.innerHTML = '';
    
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.className = 'playlist-item';
        if (index === currentSongIndex) {
            li.classList.add('active');
        }
        
        li.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <div class="playlist-item-info">
                <div class="playlist-item-title">${song.title}</div>
                <div class="playlist-item-artist">${song.artist}</div>
            </div>
            <div class="playlist-item-duration">${song.duration}</div>
        `;
        
        li.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            if (isPlaying) {
                playSong();
            }
        });
        
        playlist.appendChild(li);
    });
}

// 更新播放列表活动项
function updateActivePlaylistItem(index) {
    const items = playlist.querySelectorAll('.playlist-item');
    items.forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// 初始化播放器
initPlayer();