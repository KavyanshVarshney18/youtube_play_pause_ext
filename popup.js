const toggle = document.getElementById('enableToggle');

chrome.storage.sync.get(['isEnabled'], (result) => {
  toggle.checked = result.isEnabled !== false;
});


toggle.addEventListener('change', () => {
  chrome.storage.sync.set({ isEnabled: toggle.checked });
});



const refreshBtn = document.getElementById('refreshButton');

refreshBtn.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if(tabs[0]) {
      chrome.tabs.reload(tabs[0].id);
      window.close();
    }
  });
});