
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}
// Global variables
let elements = [];
let searchElement = null;
let currentIndex = 0;
let isSearching = false;
let isPaused = false;
let searchSpeed = 1000;
let voiceEnabled = true;

// Initialize floating code elements
function initFloatingElements() {
  const codeSnippets = [
    'for(i=0; i<n; i++)',
    'if(arr[i] == target)',
    'return i;',
    'O(n)',
    'linear_search()',
    'int search(arr[])',
    'found = true',
    'index++',
    'while(i < size)',
    'compare(a, b)'
  ];

  setInterval(() => {
    if (Math.random() < 0.3) {
      const element = document.createElement('div');
      element.className = 'code-element';
      element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      element.style.left = Math.random() * 100 + '%';
      element.style.animationDuration = (Math.random() * 10 + 10) + 's';
      document.getElementById('codeElements').appendChild(element);

      setTimeout(() => {
        element.remove();
      }, 15000);
    }
  }, 2000);
}

// Speech synthesis function
function speak(text) {
  return new Promise(resolve => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return resolve();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.onend = resolve;
    speechSynthesis.speak(utterance);
  });
}

// Generate input fields
function generateInputs() {
  const count = parseInt(document.getElementById('elementCount').value);

  if (count < 1 || count > 10) {
    alert('Please enter a number between 1 and 10');
    return;
  }

  const container = document.getElementById('numberInputs');
  container.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = `Element ${i + 1}`;
    input.style.width = '80px';
    input.style.margin = '5px';
    container.appendChild(input);
  }

  document.getElementById('dynamicInputs').style.display = 'block';
}

// Start the search process
function startSearching() {
  if (isSearching) return;

  // Get array elements
  const inputs = document.querySelectorAll('#numberInputs input');
  elements = [];

  for (let input of inputs) {
    if (input.value === '') {
      alert('Please fill all array elements');
      return;
    }
    elements.push(parseInt(input.value));
  }

  // Get search element
  const searchInput = document.getElementById('searchElement').value;
  if (searchInput === '') {
    alert('Please enter element to search');
    return;
  }

  searchElement = parseInt(searchInput);

  // Reset visualization
  currentIndex = 0;
  isSearching = true;
  isPaused = false;

  renderElements();
  clearCodeHighlight();
  hideSearchResult();

  speak(`Starting linear search for ${searchElement} in array with ${elements.length} elements`).then(() => {
    performSearch(); // start after initial narration
  });
}

// Render array elements
function renderElements() {
  const container = document.getElementById('elements');
  container.innerHTML = '';

  elements.forEach((element, index) => {
    const div = document.createElement('div');
    div.className = 'element';
    div.textContent = element;
    div.id = `element-${index}`;
    container.appendChild(div);
  });
}

// Main Search Logic (Async Await for Voice Sync)
async function performSearch() {
  while (currentIndex < elements.length && isSearching && !isPaused) {
    highlightCode('l1');
    const currentElement = document.getElementById(`element-${currentIndex}`);
    currentElement.classList.add('current', 'comparing');

    await speak(`Checking element at index ${currentIndex}: ${elements[currentIndex]}`);
    highlightCode('l2');

    if (elements[currentIndex] === searchElement) {
      currentElement.classList.remove('current', 'comparing');
      currentElement.classList.add('found');

      highlightCode('l3');
      await speak(`Element ${searchElement} found at index ${currentIndex}`);
      showSearchResult(true, currentIndex);
      isSearching = false;

      elements.forEach((_, i) => {
        if (i !== currentIndex) {
          document.getElementById(`element-${i}`).classList.add('not-found');
        }
      });

      return;
    }

    await speak(`Element ${elements[currentIndex]} does not match ${searchElement}`);
    currentElement.classList.remove('current', 'comparing');
    currentElement.classList.add('not-found');

    currentIndex++;
    await wait(searchSpeed);
  }

  if (isSearching) {
    highlightCode('l4');
    await speak(`Element ${searchElement} not found in the array`);
    showSearchResult(false);
    isSearching = false;
  }
}

// Wait utility
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Highlight code line
function highlightCode(lineId) {
  clearCodeHighlight();
  document.getElementById(lineId)?.classList.add('highlight');
}

// Clear code highlighting
function clearCodeHighlight() {
  document.querySelectorAll('.code div').forEach(div => {
    div.classList.remove('highlight');
  });
}

// Show search result
function showSearchResult(found, index = -1) {
  const resultDiv = document.getElementById('searchResult');
  resultDiv.style.display = 'block';

  if (found) {
    resultDiv.className = 'search-result found';
    resultDiv.textContent = `✅ Element ${searchElement} found at index ${index}!`;
  } else {
    resultDiv.className = 'search-result not-found';
    resultDiv.textContent = `❌ Element ${searchElement} not found in the array`;
  }
}

// Hide search result
function hideSearchResult() {
  document.getElementById('searchResult').style.display = 'none';
}

// Control functions
function pause() {
  isPaused = true;
  speak('Search paused');
}

function resume() {
  if (!isSearching) return;
  isPaused = false;
  speak('Resuming search');
  performSearch();
}

function reset() {
  isSearching = false;
  isPaused = false;
  currentIndex = 0;

  document.querySelectorAll('.element').forEach(element => {
    element.className = 'element';
  });

  clearCodeHighlight();
  hideSearchResult();
  speak('Search reset');
}

function toggleNarration() {
  voiceEnabled = !voiceEnabled;
  document.getElementById('voiceState').textContent = voiceEnabled ? 'ON' : 'OFF';
  speak(voiceEnabled ? 'Voice narration enabled' : 'Voice narration disabled');
}

// Speed control
document.getElementById('speedControl').addEventListener('input', function () {
  searchSpeed = 2100 - parseInt(this.value);
});

// Page navigation
function showTheory() {
  document.getElementById('mainPage').classList.add('hidden');
  document.getElementById('theoryPage').classList.remove('hidden');
}

function showMain() {
  document.getElementById('theoryPage').classList.add('hidden');
  document.getElementById('mainPage').classList.remove('hidden');
}

// Initialize on page load
window.addEventListener('load', function () {
  initFloatingElements();
  generateInputs();
});

// Cancel any running speech
window.addEventListener('beforeunload', function () {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
});
async function downloadTheoryPDF() {
    try {
        const btn = document.querySelector('.download-button');
        btn.disabled = true;
        btn.innerHTML = '⏳ Generating PDF...';
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        
        const element = document.getElementById('theoryPage');
        const backButton = document.querySelector('.back-button');
        const originalDisplay = backButton.style.display;
        backButton.style.display = 'none';
        
        // Capture entire content as one tall image
        const canvas = await html2canvas(element, {
            scale: 1,
            useCORS: true,
            allowTaint: true,
            scrollY: -window.scrollY
        });
        
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = 210; // A4 width in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        // Split the image into multiple pages
        let heightLeft = imgHeight;
        let position = 0;
        const pageHeight = 297; // A4 height in mm
        
        // First page
        doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        // Additional pages
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            doc.addPage();
            doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        doc.save('Bubble_Sort_Theory.pdf');
        backButton.style.display = originalDisplay;
        btn.disabled = false;
        btn.innerHTML = '📥 Download Theory PDF';
        
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF. Please try again.');
        const btn = document.querySelector('.download-button');
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '📥 Download Theory PDF';
        }
    }
}