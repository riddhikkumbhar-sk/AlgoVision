
// Add this to your existing bubble_sort.js file

// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
});
let array = [];
let bars = [];
let isPaused = false;
let speed = 700;
let narrationOn = true;
let isRunning = false;

// Page Navigation Functions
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

// Floating Elements
function createFloatingElements() {
  const container = document.getElementById('codeElements');
  const codeSnippets = ['while()', 'for()', 'if()', 'array[i]', 'swap()', 'compare()', 'temp', 'O(n²)'];

  setInterval(() => {
    if (container.children.length < 8) {
      const element = document.createElement('div');
      element.className = 'code-element';
      element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      element.style.left = Math.random() * 100 + 'vw';
      container.appendChild(element);
      setTimeout(() => {
        if (element.parentNode) element.parentNode.removeChild(element);
      }, 15000);
    }
  }, 2000);
}

createFloatingElements();

document.getElementById("speedControl").addEventListener("input", function () {
  speed = parseInt(this.value);
});

function pause() {
  if (isRunning) isPaused = true;
}

function resume() {
  isPaused = false;
}

function toggleNarration() {
  narrationOn = !narrationOn;
  document.getElementById("voiceState").innerText = narrationOn ? "ON" : "OFF";
}

function reset() {
  location.reload();
}

function speak(text) {
  return new Promise(resolve => {
    if (!narrationOn) return resolve();
    const msg = new SpeechSynthesisUtterance(text);
    msg.rate = 0.9;
    msg.onend = resolve;
    speechSynthesis.speak(msg);
  });
}

function highlight(line) {
  for (let i = 1; i <= 6; i++) {
    document.getElementById('l' + i)?.classList.remove('highlight');
  }
  if (line) document.getElementById('l' + line)?.classList.add('highlight');
}

function resetBarClasses() {
  bars.forEach(bar => {
    bar.classList.remove("i-bar", "j-bar", "swap-bar");
  });
}

function wait(ms) {
  return new Promise(resolve => {
    const check = () => {
      if (!isPaused) setTimeout(resolve, ms);
      else setTimeout(check, 100);
    };
    check();
  });
}

function generateInputs() {
  const count = parseInt(document.getElementById("elementCount").value);

  if (isNaN(count) || count < 1 || count > 10) {
    alert("Please enter a valid number between 1 and 10.");
    return;
  }

  const numberInputsContainer = document.getElementById("numberInputs");
  const dynamicInputs = document.getElementById("dynamicInputs");

  numberInputsContainer.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.id = `num${i}`;
    input.placeholder = `Element ${i + 1}`;
    input.style.width = "80px";
    input.style.margin = "5px";
    numberInputsContainer.appendChild(input);
  }

  dynamicInputs.style.display = "block";
}

function startSorting() {
  const count = parseInt(document.getElementById("elementCount").value);
  array = [];

  for (let i = 0; i < count; i++) {
    const value = parseInt(document.getElementById(`num${i}`).value);
    if (isNaN(value)) {
      alert(`Please enter a valid number for Element ${i + 1}.`);
      return;
    }
    array.push(value);
  }

  const barContainer = document.getElementById("bars");
  barContainer.innerHTML = "";

  array.forEach(num => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.textContent = num;
    barContainer.appendChild(bar);
  });

  bars = document.querySelectorAll(".bar");
  isRunning = true;
  bubbleSort();
}

async function animateSwap(i, j) {
  const bar1 = bars[i];
  const bar2 = bars[j];

  const distance = (j - i) * 100;

  bar1.classList.add('moving');
  bar2.classList.add('moving');

  bar1.style.transform = `translateX(${distance}px)`;
  bar2.style.transform = `translateX(-${distance}px)`;

  await wait(1000);

  bar1.style.transform = '';
  bar2.style.transform = '';

  const parent = bar1.parentNode;
  const bar1Next = bar1.nextElementSibling;

  if (i < j) {
    parent.insertBefore(bar1, bar2.nextElementSibling);
    parent.insertBefore(bar2, bar1Next);
  } else {
    parent.insertBefore(bar2, bar1.nextElementSibling);
    parent.insertBefore(bar1, bar2NextSibling);
  }

  bars = document.querySelectorAll(".bar");

  bar1.classList.remove('moving');
  bar2.classList.remove('moving');
}

async function animateComparison(i, j) {
  const bar1 = bars[i];
  const bar2 = bars[j];

  bar1.classList.add("comparing");
  bar2.classList.add("comparing");

  await wait(speed * 0.3);

  bar1.classList.remove("comparing");
  bar2.classList.remove("comparing");
}

async function bubbleSort() {
  let n = array.length;

  await speak("Starting Bubble Sort algorithm");
  await wait(speed);

  for (let i = 0; i < n - 1; i++) {
    highlight(1);
    await speak(`Starting pass ${i + 1}`);
    await wait(speed);

    for (let j = 0; j < n - i - 1; j++) {
      highlight(2);
      resetBarClasses();
      bars[j].classList.add("i-bar");
      bars[j + 1].classList.add("j-bar");

      await speak(`Comparing ${array[j]} and ${array[j + 1]}`);
      await animateComparison(j, j + 1);
      await wait(speed * 0.4);

      if (array[j] > array[j + 1]) {
        highlight(3);
        await speak(`${array[j]} is greater than ${array[j + 1]}, so swapping`);
        await animateSwap(j, j + 1);

        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      } else {
        await speak(`No swap needed for ${array[j]} and ${array[j + 1]}`);
        await wait(speed * 0.3);
      }

      await wait(speed * 0.3);
    }

    await speak(`End of pass ${i + 1}`);
    await wait(speed * 0.5);
  }

  highlight(0);
  await speak("Bubble sort completed! Array is sorted.");
  isRunning = false;
}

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