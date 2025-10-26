function getYouTubeVideo() {
  return document.querySelector('.video-stream');
}

function handleVisibilityChange() {
  chrome.storage.sync.get(['isEnabled'], (result) => {
    if(result.isEnabled === false) {
      return; 
    }

    const video = getYouTubeVideo();
    if(!video) {
      return;
    }

    if(document.hidden) {
      if(!video.paused) {
        video.pause();
      }
    } else {
      if(video.paused) {
        video.play();
      }
    }
  });
}
document.addEventListener('visibilitychange', handleVisibilityChange);