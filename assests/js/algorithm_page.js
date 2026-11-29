const titles = [
  "Sorting Algorithms",
  "Searching Algorithms",
  "Tree Algorithms",
  "Stack",
  "Queue"
];

const texts = [
  
  `Sorting algorithms are fundamental techniques in computer science used to rearrange elements in a particular order — most commonly ascending (smallest to largest) or descending (largest to smallest).

Efficient sorting is essential because it improves the performance of other operations like searching, merging, and data analysis. The goal of sorting is to make data easier to access, process, and visualize.`,



 
`Searching algorithms are techniques used to locate a specific element within a data structure such as an array, list, or tree. They are essential in computer science and software development, enabling fast and efficient data retrieval.
`,




  "Tree algorithms are used to process hierarchical data organized in a tree structure — a non-linear data structure where elements are arranged in a parent-child relationship. A tree starts from a root node and branches into subnodes, forming a structure that resembles a tree in nature.",
  "A stack is a linear data structure that follows the Last In First Out (LIFO) principle. It allows adding and removing elements only from the top. Stacks are used in recursion, expression evaluation, and undo operations.",
  "A queue is a linear data structure that follows the First In First Out (FIFO) principle. Elements are added at the rear and removed from the front. Queues are commonly used in scheduling, BFS, and buffering data streams.",

];

const lists = [
  ["Bubble Sort - Repeatedly swaps adjacent elements if they are in the wrong order.", "Selection Sort -  Selects the minimum element and places it at the beginning.", "Insertion Sort -  Inserts each element into its correct position in the sorted part.", "Merge Sort - Divides the array and merges sorted halves using recursion.", "Quick Sort -  Picks a pivot and partitions the array around it recursively."],
  ["Linear Search - Scans each element one by one until the target is found.", "Binary Search - Divides the sorted array and eliminates half each time."],
  ["Binary Tree – A tree where each node has at most two children."," Binary Search Tree (BST) – A binary tree where left child < parent < right child."],
  ["Push - Adds an element to the top of the stack."," Pop - Removes the top element from the stack.", ],
  ["Enqueue - Adds an element to the rear (end) of the queue."," Dequeue - Removes the front element from the queue.", "Circular Queue", "Priority Queue"]
];

let activeIndex1 = -1;
let activeIndex2 = -1;

function selectCard(index) {
  const cards = document.querySelectorAll('.cards .card');
  const cards1 = document.querySelectorAll('.cards1 .card');

  const infoBox1 = document.getElementById('infoBox');
  const infoTitle1 = document.getElementById('infoTitle');
  const infoText1 = document.getElementById('infoText');
  const infoList1 = document.getElementById('infoList');

  const infoBox2 = document.getElementById('infoBox2');
  const infoTitle2 = document.getElementById('infoTitle2');
  const infoText2 = document.getElementById('infoText2');
  const infoList2 = document.getElementById('infoList2');

  if (index <= 2) {
    // For top section
    if (activeIndex1 === index) {
      cards.forEach(card => card.classList.remove('active-card', 'hide'));
      infoBox1.style.display = 'none';
      activeIndex1 = -1;
    } else {
      cards.forEach((card, i) => {
        card.classList.remove('active-card', 'hide');
        if (i !== index) card.classList.add('hide');
      });
      cards[index].classList.add('active-card');
      infoTitle1.innerText = titles[index];
      infoText1.innerText = texts[index];

      // Update list
      infoList1.innerHTML = '';
      lists[index].forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        infoList1.appendChild(li);
      });

      infoBox1.style.display = 'block';
      activeIndex1 = index;
    }

  } else {
    // For bottom section
    const i = index - 3;

    if (activeIndex2 === i) {
      cards1.forEach(card => card.classList.remove('active-card2', 'hide'));
      infoBox2.style.display = 'none';
      activeIndex2 = -1;
    } else {
      cards1.forEach((card, j) => {
        card.classList.remove('active-card2', 'hide');
        if (j !== i) card.classList.add('hide');
      });
      cards1[i].classList.add('active-card2');
      infoTitle2.innerText = titles[index];
      infoText2.innerText = texts[index];

      // Update list
      infoList2.innerHTML = '';
      lists[index].forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        infoList2.appendChild(li);
      });

      infoBox2.style.display = 'block';
      activeIndex2 = i;
    }
  }
}
