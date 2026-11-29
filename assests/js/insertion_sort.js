// Global variables
let array = [];
let currentStep = 0;
let isRunning = false;
let isPaused = false;
let voiceEnabled = true;
let sortingSpeed = 700;
let timeoutId = null;

// Initialize floating code elements
function initFloatingElements() {
  const container = document.getElementById('codeElements');
  const codeSnippets = [
    'for(i=0;i<n;i++)',
    'arr[j] > key',
    'j = i - 1',
    'while(j>=0)',
    'arr[j+1] = arr[j]',
    'key = arr[i]',
    'insertion_sort()',
    'O(n²)',
    'stable_sort',
    'in_place'
  ];

  function createFloatingElement() {
    const element = document.createElement('div');
    element.className = 'code-element';
    element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(element);

    setTimeout(() => {
      if (element.parentNode) {
        element.parentNode.removeChild(element);
      }
    }, 15000);
  }

  setInterval(createFloatingElement, 2000);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
  initFloatingElements();
  updateSpeedDisplay();
});

// Voice synthesis function
function speak(text) {
  if (!voiceEnabled || !('speechSynthesis' in window)) return;

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.8;
  utterance.pitch = 1;
  utterance.volume = 0.8;
  speechSynthesis.speak(utterance);
}

// Generate input fields based on element count
function generateInputs() {
  const count = parseInt(document.getElementById('elementCount').value);

  if (!count || count < 1 || count > 10) {
    alert('Please enter a number between 1 and 10');
    return;
  }

  const inputsContainer = document.getElementById('numberInputs');
  const dynamicInputs = document.getElementById('dynamicInputs');

  inputsContainer.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = `Element ${i + 1}`;
    input.style.width = '80px';
    input.style.margin = '5px';
    input.id = `element${i}`;
    inputsContainer.appendChild(input);
  }

  dynamicInputs.style.display = 'block';
}

// Create visual bars for the array
function createBars() {
  const barsContainer = document.getElementById('bars');
  barsContainer.innerHTML = '';

  array.forEach((value, index) => {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.textContent = value;
    bar.id = `bar${index}`;
    barsContainer.appendChild(bar);
  });
}

// Highlight algorithm steps
function highlightLine(lineId) {
  document.querySelectorAll('.code div').forEach(div => {
    div.classList.remove('highlight');
  });

  if (lineId) {
    document.getElementById(lineId).classList.add('highlight');
  }
}

// Start the sorting process
function startSorting() {
  if (isRunning) {
    alert('Sorting is already in progress!');
    return;
  }

  const inputs = document.querySelectorAll('#numberInputs input');
  array = [];

  for (let input of inputs) {
    const value = parseInt(input.value);
    if (isNaN(value)) {
      alert('Please enter valid numbers for all elements');
      return;
    }
    array.push(value);
  }

  if (array.length === 0) {
    alert('Please generate inputs first!');
    return;
  }

  createBars();
  currentStep = 0;
  isRunning = true;
  isPaused = false;

  speak(`Starting insertion sort with ${array.length} elements: ${array.join(', ')}`);

  setTimeout(() => insertionSortStep(), 1000);
}

// Main insertion sort algorithm with visualization
async function insertionSortStep() {
  if (!isRunning || isPaused) return;

  const n = array.length;

  for (let i = 1; i < n; i++) {
    if (!isRunning || isPaused) return;

    highlightLine('l1');
    updateBarClass(i, 'current');
    speak(`Starting iteration ${i}. Current element is ${array[i]}`);
    await sleep(sortingSpeed);

    const key = array[i];
    highlightLine('l2');
    speak(`Key is ${key}`);
    await sleep(sortingSpeed);

    let j = i - 1;
    highlightLine('l3');
    speak(`Starting comparison from position ${j}`);
    await sleep(sortingSpeed);

    while (j >= 0 && array[j] > key) {
      if (!isRunning || isPaused) return;

      highlightLine('l4');
      updateBarClass(j, 'comparing');
      speak(`${array[j]} is greater than ${key}, shifting right`);
      await sleep(sortingSpeed);

      highlightLine('l5');
      array[j + 1] = array[j];
      updateBarContent(j + 1, array[j + 1]);
      updateBarClass(j + 1, 'shifting');
      await sleep(sortingSpeed);

      highlightLine('l6');
      j = j - 1;
      await sleep(sortingSpeed);

      clearBarClasses();
    }

    highlightLine('l7');
    array[j + 1] = key;
    updateBarContent(j + 1, key);
    updateBarClass(j + 1, 'sorted');
    speak(`Inserting ${key} at position ${j + 1}`);
    await sleep(sortingSpeed);

    for (let k = 0; k <= i; k++) {
      updateBarClass(k, 'sorted');
    }

    await sleep(sortingSpeed / 2);
    clearBarClasses();
  }

  for (let i = 0; i < n; i++) {
    updateBarClass(i, 'sorted');
  }

  highlightLine(null);
  speak(`Sorting complete! Final sorted array: ${array.join(', ')}`);
  isRunning = false;
}

// Helper function to sleep/delay
function sleep(ms) {
  return new Promise(resolve => {
    timeoutId = setTimeout(resolve, ms);
  });
}

// Update bar appearance
function updateBarClass(index, className) {
  const bar = document.getElementById(`bar${index}`);
  if (bar) {
    bar.className = `bar ${className}`;
  }
}

// Clear all bar classes
function clearBarClasses() {
  document.querySelectorAll('.bar').forEach(bar => {
    bar.className = 'bar';
  });
}

// Update bar content
function updateBarContent(index, value) {
  const bar = document.getElementById(`bar${index}`);
  if (bar) {
    bar.textContent = value;
  }
}

// Control functions
function pause() {
  isPaused = true;
  if (timeoutId) {
    clearTimeout(timeoutId);
  }
  speak('Sorting paused');
}

function resume() {
  if (isRunning && isPaused) {
    isPaused = false;
    speak('Resuming sort');
    insertionSortStep();
  }
}

function reset() {
  isRunning = false;
  isPaused = false;
  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  document.getElementById('bars').innerHTML = '';
  highlightLine(null);
  document.getElementById('dynamicInputs').style.display = 'none';
  document.getElementById('elementCount').value = '5';

  array = [];
  currentStep = 0;

  speak('Reset complete');
}

// Toggle voice narration
function toggleNarration() {
  voiceEnabled = !voiceEnabled;
  const voiceState = document.getElementById('voiceState');
  voiceState.textContent = voiceEnabled ? 'ON' : 'OFF';

  if (!voiceEnabled) {
    speechSynthesis.cancel();
  }
}

// Speed control
document.getElementById('speedControl').addEventListener('input', function () {
  sortingSpeed = parseInt(this.value);
  updateSpeedDisplay();
});

function updateSpeedDisplay() {
  const speedValue = document.getElementById('speedControl').value;
  const speedText = speedValue < 300 ? 'Very Fast' :
    speedValue < 600 ? 'Fast' :
      speedValue < 1000 ? 'Normal' :
        speedValue < 1500 ? 'Slow' : 'Very Slow';

  const speedControl = document.querySelector('.speed-control span');
  if (speedControl) {
    speedControl.textContent = `Speed (${speedText}):`;
  }
}

// Page navigation functions
function showTheory() {
  document.getElementById('mainPage').classList.add('hidden');
  document.getElementById('theoryPage').classList.remove('hidden');
  document.querySelector('.theory-button').style.display = 'none';
}

function showMain() {
  document.getElementById('theoryPage').classList.add('hidden');
  document.getElementById('mainPage').classList.remove('hidden');
  document.querySelector('.theory-button').style.display = 'block';
}

// ✅ FIXED Smooth scrolling for hash links only (e.g., #section), allow normal navigation
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
});

// Keyboard shortcuts
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey) return;

  switch (e.key) {
    case ' ':
      e.preventDefault();
      if (isRunning && !isPaused) {
        pause();
      } else if (isRunning && isPaused) {
        resume();
      }
      break;
    case 'r':
    case 'R':
      reset();
      break;
    case 'v':
    case 'V':
      toggleNarration();
      break;
    case 't':
    case 'T':
      if (!document.getElementById('theoryPage').classList.contains('hidden')) {
        showMain();
      } else {
        showTheory();
      }
      break;
  }
});

// Responsive adjustments
function handleResize() {
  const bars = document.querySelectorAll('.bar');
  const width = window.innerWidth;

  if (width < 768) {
    bars.forEach(bar => {
      bar.style.width = '50px';
      bar.style.height = '50px';
      bar.style.lineHeight = '50px';
      bar.style.fontSize = '0.9rem';
    });
  } else {
    bars.forEach(bar => {
      bar.style.width = '80px';
      bar.style.height = '80px';
      bar.style.lineHeight = '80px';
      bar.style.fontSize = '1.2rem';
    });
  }
}
window.addEventListener('resize', handleResize);

// Accessibility improvements
document.addEventListener('DOMContentLoaded', function () {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    if (!button.getAttribute('aria-label')) {
      button.setAttribute('aria-label', button.textContent.trim());
    }
  });

  const helpText = document.createElement('div');
  helpText.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    background: rgba(0,0,0,0.8);
    color: white;
    padding: 10px;
    border-radius: 5px;
    font-size: 0.8rem;
    z-index: 1000;
    display: none;
  `;
  helpText.innerHTML = `
    <strong>Keyboard Shortcuts:</strong><br>
    Space: Pause/Resume<br>
    R: Reset<br>
    V: Toggle Voice<br>
    T: Toggle Theory
  `;
  document.body.appendChild(helpText);

  let helpTimeout;
  document.addEventListener('keydown', function (e) {
    if (e.key === '?' || e.key === 'h' || e.key === 'H') {
      helpText.style.display = 'block';
      clearTimeout(helpTimeout);
      helpTimeout = setTimeout(() => {
        helpText.style.display = 'none';
      }, 5000);
    }
  });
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