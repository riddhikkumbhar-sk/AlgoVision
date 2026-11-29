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

// Create floating code elements
function createFloatingElements() {
  const container = document.getElementById('codeElements');
  const codeSnippets = ['sort()', 'for()', 'if()', 'array[]', 'min', 'swap', 'compare', 'O(n²)'];

  setInterval(() => {
    if (container.children.length < 8) {
      const element = document.createElement('div');
      element.className = 'code-element';
      element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      element.style.left = Math.random() * 100 + 'vw';
      container.appendChild(element);

      setTimeout(() => {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      }, 15000);
    }
  }, 2000);
}

createFloatingElements();

document.getElementById("speedControl").addEventListener("input", function () {
  speed = parseInt(this.value);
});

function pause() {
  if (isRunning) {
    isPaused = true;
  }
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
    document.getElementById('l' + i).classList.remove('highlight');
  }
  if (line) document.getElementById('l' + line).classList.add('highlight');
}

function resetBarClasses() {
  bars.forEach(bar => {
    bar.classList.remove("i-bar", "j-bar", "min-bar");
  });
}

function wait(ms) {
  return new Promise(resolve => {
    const check = () => {
      if (!isPaused) {
        setTimeout(resolve, ms);
      } else {
        setTimeout(check, 100);
      }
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
}

// const numberInputsContainer = document.getElementById("numberInputs");
// const dynamicInputs = document.getElementById("dynamicInputs");
function calculateBarPositions() {
  barPositions = [];
  bars.forEach((bar, index) => {
    const rect = bar.getBoundingClientRect();
    const containerRect = document.getElementById('bars').getBoundingClientRect();
    barPositions[index] = rect.left - containerRect.left;
  });
}

async function animateSwap(index1, index2) {
  if (index1 === index2) return;

  const bar1 = bars[index1];
  const bar2 = bars[index2];

  // Calculate the distance to move
  const distance = (index2 - index1) * 100; // 80px width + 20px gap

  // Add moving class for smoother animation
  bar1.classList.add('moving');
  bar2.classList.add('moving');

  // Move bars
  bar1.style.transform = `translateX(${distance}px)`;
  bar2.style.transform = `translateX(-${distance}px)`;

  // Wait for animation to complete
  await wait(1000);

  // Reset transforms and swap DOM positions
  bar1.style.transform = '';
  bar2.style.transform = '';

  // Swap the bars in the DOM
  const parent = bar1.parentNode;
  const bar1NextSibling = bar1.nextElementSibling;

  if (index1 < index2) {
    parent.insertBefore(bar1, bar2.nextElementSibling);
    parent.insertBefore(bar2, bar1NextSibling);
  } else {
    parent.insertBefore(bar2, bar1.nextElementSibling);
    parent.insertBefore(bar1, bar2NextSibling);
  }

  // Update bars array to match DOM order
  bars = document.querySelectorAll(".bar");

  // Remove moving class
  bar1.classList.remove('moving');
  bar2.classList.remove('moving');
}

async function animateComparison(j, min) {
  const jBar = bars[j];
  const minBar = bars[min];

  // Add comparison animation
  jBar.classList.add('comparing');
  minBar.classList.add('comparing');

  await wait(speed * 0.3);

  jBar.classList.remove('comparing');
  minBar.classList.remove('comparing');
}

async function animateFoundSmaller(j) {
  const jBar = bars[j];
  jBar.classList.add('found-smaller');

  await wait(speed * 0.4);

  jBar.classList.remove('found-smaller');
}

function generateInputs() {
  const count = parseInt(document.getElementById("elementCount").value);

  if (isNaN(count) || count < 1 || count > 10) {
    alert("Please enter a valid number between 1 and 10.");
    return;
  }

  const numberInputsContainer = document.getElementById("numberInputs");
  const dynamicInputs = document.getElementById("dynamicInputs");

  // Clear previous inputs
  numberInputsContainer.innerHTML = "";

  // Generate input fields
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

  // Collect values from input fields
  for (let i = 0; i < count; i++) {
    const value = parseInt(document.getElementById(`num${i}`).value);
    if (isNaN(value)) {
      alert(`Please enter a valid number for Element ${i + 1}.`);
      return;
    }
    array.push(value);
  }

  // Create visualization bars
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
  selectionSort();
}

async function selectionSort() {
  let n = array.length;

  await speak("Starting Selection Sort algorithm");
  await wait(speed);

  for (let i = 0; i < n - 1; i++) {
    highlight(1);
    resetBarClasses();
    bars[i].classList.add("i-bar");
    await speak(`Starting pass ${i + 1}. Current position is ${i}`);
    await wait(speed);

    let min = i;
    highlight(2);
    bars[min].classList.add("min-bar");
    await speak(`Assuming element at position ${i} with value ${array[min]} as minimum`);
    await wait(speed);

    for (let j = i + 1; j < n; j++) {
      highlight(3);
      resetBarClasses();
      bars[j].classList.add("j-bar");
      bars[min].classList.add("min-bar");
      bars[i].classList.add("i-bar");

      await speak(`Comparing element at position ${j} with value ${array[j]} with current minimum ${array[min]}`);
      await animateComparison(j, min);
      await wait(speed * 0.5);

      highlight(4);
      if (array[j] < array[min]) {
        highlight(5);
        await speak(`Found new minimum: ${array[j]} is smaller than ${array[min]}`);
        await animateFoundSmaller(j);
        min = j;
        await wait(speed * 0.5);
      } else {
        await speak(`${array[j]} is not smaller than current minimum ${array[min]}`);
        await wait(speed * 0.3);
      }
    }

    highlight(6);
    if (min !== i) {
      await speak(`Swapping ${array[i]} at position ${i} with ${array[min]} at position ${min}`);

      // Animate the swap
      await animateSwap(i, min);

      // Update the array after DOM swap
      [array[i], array[min]] = [array[min], array[i]];
    } else {
      await speak(`No swap needed. Element ${array[i]} is already in correct position`);
    }

    resetBarClasses();
    await wait(speed * 0.5);
  }

  highlight(0);
  await speak("Selection sort completed successfully! The array is now sorted in ascending order.");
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