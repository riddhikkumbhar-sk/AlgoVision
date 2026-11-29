 
 
 // Global variables
        let elements = [];
        let searchElement = null;
        let left = 0;
        let right = 0;
        let mid = 0;
        let isSearching = false;
        let isPaused = false;
        let searchSpeed = 1500;
        let voiceEnabled = true;
        let iterations = 0;

        // Initialize floating code elements
        function initFloatingElements() {
            const codeSnippets = [
                'while(left <= right)',
                'mid = (left + right) / 2',
                'if(arr[mid] == target)',
                'O(log n)',
                'binary_search()',
                'left = mid + 1',
                'right = mid - 1',
                'return mid',
                'divide and conquer',
                'sorted array'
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

            if (count < 1 || count > 12) {
                alert('Please enter a number between 1 and 12');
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

            // Check if array is sorted
            for (let i = 0; i < elements.length - 1; i++) {
                if (elements[i] > elements[i + 1]) {
                    alert('Array must be sorted for binary search! Please enter elements in ascending order.');
                    return;
                }
            }

            // Get search element
            const searchInput = document.getElementById('searchElement').value;
            if (searchInput === '') {
                alert('Please enter element to search');
                return;
            }

            searchElement = parseInt(searchInput);

            // Reset search state
            left = 0;
            right = elements.length - 1;
            mid = 0;
            iterations = 0;
            isSearching = true;
            isPaused = false;

            renderElements();
            clearCodeHighlight();
            hideSearchResult();
            showRangeIndicators();

            speak(`Starting binary search for ${searchElement} in sorted array with ${elements.length} elements`).then(() => {
                performSearch();
            });
        }

        // Render array elements
        function renderElements() {
            const container = document.getElementById('elements');
            container.innerHTML = '';

            elements.forEach((element, index) => {
                const div = document.createElement('div');
                div.className = 'element';
                div.id = `element-${index}`;
                
                const valueDiv = document.createElement('div');
                valueDiv.className = 'element-value';
                valueDiv.textContent = element;
                
                const indexDiv = document.createElement('div');
                indexDiv.className = 'element-index';
                indexDiv.textContent = index;
                
                div.appendChild(valueDiv);
                div.appendChild(indexDiv);
                container.appendChild(div);
            });
        }

        // Show range indicators
        function showRangeIndicators() {
            document.getElementById('rangeIndicators').style.display = 'flex';
        }

        // Update range indicators
        function updateRangeIndicators() {
            document.getElementById('leftValue').textContent = `${elements[left]} (${left})`;
            document.getElementById('midValue').textContent = `${elements[mid]} (${mid})`;
            document.getElementById('rightValue').textContent = `${elements[right]} (${right})`;
        }

        // Main Search Logic
        async function performSearch() {
            while (left <= right && isSearching && !isPaused) {
                iterations++;
                
                // Clear previous highlights
                clearElementHighlights();
                
                // Initialize/update bounds
                highlightCode('l1');
                await speak(`Iteration ${iterations}: Setting search bounds from index ${left} to ${right}`);
                
                // Check while condition
                highlightCode('l2');
                await speak(`Checking if left ${left} is less than or equal to right ${right}`);
                
                if (left > right) break;
                
                // Calculate mid
                mid = Math.floor((left + right) / 2);
                highlightCode('l3');
                await speak(`Calculating mid point: (${left} + ${right}) divided by 2 equals ${mid}`);
                
                // Update visual indicators
                updateRangeIndicators();
                highlightBounds();
                
                await wait(searchSpeed / 2);
                
                // Compare with target
                highlightCode('l4');
                await speak(`Comparing element at mid position ${mid}: ${elements[mid]} with target ${searchElement}`);
                
                if (elements[mid] === searchElement) {
                    // Element found
                    highlightCode('l5');
                    document.getElementById(`element-${mid}`).classList.add('found');
                    await speak(`Element ${searchElement} found at index ${mid}! Search completed in ${iterations} iterations.`);
                    showSearchResult(true, mid);
                    isSearching = false;
                    return;
                } else if (elements[mid] < searchElement) {
                    // Search right half
                    highlightCode('l6');
                    await speak(`${elements[mid]} is less than ${searchElement}, so we search the right half`);
                    
                    // Eliminate left half
                    for (let i = left; i <= mid; i++) {
                        document.getElementById(`element-${i}`).classList.add('eliminated');
                    }
                    
                    highlightCode('l7');
                    left = mid + 1;
                    await speak(`Setting new left bound to ${left}`);
                } else {
                    // Search left half
                    highlightCode('l8');
                    await speak(`${elements[mid]} is greater than ${searchElement}, so we search the left half`);
                    
                    // Eliminate right half
                    for (let i = mid; i <= right; i++) {
                        document.getElementById(`element-${i}`).classList.add('eliminated');
                    }
                    
                    right = mid - 1;
                    await speak(`Setting new right bound to ${right}`);
                }
                
                await wait(searchSpeed);
            }

            if (isSearching) {
                highlightCode('l9');
                await speak(`Search bounds crossed. Element ${searchElement} not found in the array after ${iterations} iterations.`);
                showSearchResult(false);
                isSearching = false;
            }
        }

        // Highlight search bounds
        function highlightBounds() {
            // Clear previous bound highlights
            document.querySelectorAll('.element').forEach(el => {
                el.classList.remove('left-bound', 'right-bound', 'mid');
            });
            
            // Set new highlights
            if (left < elements.length) {
                document.getElementById(`element-${left}`).classList.add('left-bound');
            }
            if (right >= 0 && right < elements.length) {
                document.getElementById(`element-${right}`).classList.add('right-bound');
            }
            if (mid >= 0 && mid < elements.length) {
                document.getElementById(`element-${mid}`).classList.add('mid');
            }
        }

        // Clear element highlights
        function clearElementHighlights() {
            document.querySelectorAll('.element').forEach(element => {
                element.classList.remove('current', 'found', 'left-bound', 'right-bound', 'mid');
            });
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
                resultDiv.textContent = `✅ Element ${searchElement} found at index ${index}! (${iterations} iterations)`;
            } else {
                resultDiv.className = 'search-result not-found';
                resultDiv.textContent = `❌ Element ${searchElement} not found in the array (${iterations} iterations)`;
            }
        }

        // Hide search result
        function hideSearchResult() {
            document.getElementById('searchResult').style.display = 'none';
            document.getElementById('rangeIndicators').style.display = 'none';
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
            left = 0;
            right = 0;
            mid = 0;
            iterations = 0;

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