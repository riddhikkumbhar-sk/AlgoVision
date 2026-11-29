      
      // Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    // Create mobile menu toggle if it doesn't exist in HTML
    if (!mobileMenuToggle) {
        const navContainer = document.querySelector('.nav-container');
        const toggle = document.createElement('div');
        toggle.className = 'mobile-menu-toggle';
        toggle.id = 'mobileMenuToggle';
        toggle.innerHTML = '<span></span><span></span><span></span>';
        navContainer.appendChild(toggle);
        
        toggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Close menu when clicking on a link
    const navLinksItems = navLinks.querySelectorAll('a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('active');
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navLinks && mobileMenuToggle) {
            if (!navLinks.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        }
    });
});
      // Global variables
        let stack = [];
        let maxStackSize = 10;
        let animationSpeed = 500;
        let voiceEnabled = true;
        let operationCount = 0;
        let isAnimating = false;

        // Initialize floating code elements
        function initFloatingElements() {
            const codeSnippets = [
                'push(element)',
                'pop()',
                'stack[top]',
                'LIFO',
                'top++',
                'top--',
                'stack.isEmpty()',
                'O(1)',
                'overflow',
                'underflow'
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

        // Update stack information display
        function updateStackInfo() {
            document.getElementById('stackSize').textContent = stack.length;
            document.getElementById('topElement').textContent = stack.length > 0 ? stack[stack.length - 1] : 'Empty';
            document.getElementById('operationCount').textContent = operationCount;
        }

        // Render stack visualization
        function renderStack() {
            const container = document.getElementById('stackContainer');
            
            // Clear existing elements except base
            const elements = container.querySelectorAll('.stack-element, .top-pointer');
            elements.forEach(el => el.remove());

            // Render stack elements
            stack.forEach((element, index) => {
                const div = document.createElement('div');
                div.className = 'stack-element';
                div.textContent = element;
                div.style.bottom = `${20 + (index * 65)}px`;
                div.id = `stack-element-${index}`;
                
                // Add top pointer to the topmost element
                if (index === stack.length - 1) {
                    const pointer = document.createElement('div');
                    pointer.className = 'top-pointer';
                    pointer.textContent = `TOP[${index}]`;
                    div.appendChild(pointer);
                }
                
                container.appendChild(div);
            });
        }

        // Push element to stack
        async function pushElement() {
            if (isAnimating) return;
            
            const input = document.getElementById('elementInput');
            const element = input.value.trim();
            
            if (!element) {
                alert('Please enter an element to push!');
                return;
            }
            
            if (stack.length >= maxStackSize) {
                highlightCode('l3');
                await speak(`Stack overflow! Cannot push ${element}. Maximum size of ${maxStackSize} reached.`);
                return;
            }
            
            isAnimating = true;
            operationCount++;
            
            // Highlight push operation code
            highlightCode('l2');
            await speak(`Pushing element ${element} to the stack`);
            
            // Add element to stack array
            stack.push(element);
            
            // Create visual element
            const container = document.getElementById('stackContainer');
            const div = document.createElement('div');
            div.className = 'stack-element pushing';
            div.textContent = element;
            div.style.bottom = `${20 + ((stack.length - 1) * 65)}px`;
            div.id = `stack-element-${stack.length - 1}`;
            
            container.appendChild(div);
            
            // Highlight code for successful push
            highlightCode('l4');
            await speak(`Element ${element} successfully pushed. Stack size is now ${stack.length}`);
            
            // Animate element settling
            setTimeout(() => {
                div.classList.remove('pushing');
                renderStack(); // Re-render to add top pointer
                updateStackInfo();
                input.value = '';
                isAnimating = false;
            }, animationSpeed);
        }

        // Pop element from stack
        async function popElement() {
            if (isAnimating) return;
            
            if (stack.length === 0) {
                highlightCode('l6');
                await speak('Stack underflow! Cannot pop from empty stack.');
                return;
            }
            
            isAnimating = true;
            operationCount++;
            
            // Highlight pop operation code
            highlightCode('l5');
            const poppedElement = stack[stack.length - 1];
            await speak(`Popping element ${poppedElement} from the stack`);
            
            // Get the top element div
            const topElement = document.getElementById(`stack-element-${stack.length - 1}`);
            
            if (topElement) {
                // Animate popping
                topElement.classList.add('popping');
                
                setTimeout(() => {
                    // Remove from stack array
                    stack.pop();
                    
                    // Remove visual element
                    topElement.remove();
                    
                    // Highlight code for successful pop
                    highlightCode('l7');
                    speak(`Element ${poppedElement} successfully popped. Stack size is now ${stack.length}`);
                    
                    // Re-render stack
                    renderStack();
                    updateStackInfo();
                    isAnimating = false;
                }, animationSpeed);
            }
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

        // Clear entire stack
        async function clearStack() {
            if (stack.length === 0) {
                await speak('Stack is already empty!');
                return;
            }
            
            await speak(`Clearing stack with ${stack.length} elements`);
            stack = [];
            operationCount++;
            renderStack();
            updateStackInfo();
            clearCodeHighlight();
        }

        // Demo function
        async function fillDemo() {
            await speak('Starting stack demonstration');
            
            const demoElements = ['A', '42', 'X', '99', 'Z'];
            
            for (let element of demoElements) {
                document.getElementById('elementInput').value = element;
                await pushElement();
                await new Promise(resolve => setTimeout(resolve, animationSpeed + 200));
            }
            
            await speak('Now demonstrating pop operations');
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Pop a few elements
            for (let i = 0; i < 3; i++) {
                await popElement();
                await new Promise(resolve => setTimeout(resolve, animationSpeed + 200));
            }
            
            await speak('Stack demonstration completed');
        }

        // Toggle voice narration
        function toggleNarration() {
            voiceEnabled = !voiceEnabled;
            document.getElementById('voiceState').textContent = voiceEnabled ? 'ON' : 'OFF';
            speak(voiceEnabled ? 'Voice narration enabled' : 'Voice narration disabled');
        }

        // Speed control
        document.getElementById('speedControl').addEventListener('input', function () {
            animationSpeed = 1200 - parseInt(this.value);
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

        // Enter key support for input
        document.getElementById('elementInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                pushElement();
            }
        });

        // Initialize on page load
        window.addEventListener('load', function () {
            initFloatingElements();
            updateStackInfo();
            speak('Stack visualization loaded. Ready for operations!');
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