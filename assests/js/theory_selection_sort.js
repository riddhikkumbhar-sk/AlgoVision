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
              await wait(speed);

              highlight(4);
              if (array[j] < array[min]) {
                highlight(5);
                await speak(`Found new minimum: ${array[j]} is smaller than ${array[min]}`);
                min = j;
                await wait(speed);
              } else {
                await speak(`${array[j]} is not smaller than current minimum ${array[min]}`);
                await wait(speed * 0.5);
              }
            }

            highlight(6);
            if (min !== i) {
              await speak(`Swapping ${array[i]} at position ${i} with ${array[min]} at position ${min}`);
              [array[i], array[min]] = [array[min], array[i]];
              bars[i].textContent = array[i];
              bars[min].textContent = array[min];
            } else {
              await speak(`No swap needed. Element ${array[i]} is already in correct position`);
            }

            resetBarClasses();
            await wait(speed);
          }

          highlight(0);
          await speak("Selection sort completed successfully! The array is now sorted in ascending order.");
          isRunning = false;
        }