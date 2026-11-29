

// Add this to your existing ExamPortal.js file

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
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav-container')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});
// Firebase SDK imports and config
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, ref, onValue, update, get, set } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAI8YaQkHgUVlz6Q_bq2vhJFRTGY11Jqlk",
  authDomain: "algovision-1911c.firebaseapp.com",
  databaseURL: "https://algovision-1911c-default-rtdb.firebaseio.com",
  projectId: "algovision-1911c",
  storageBucket: "algovision-1911c.appspot.com",
  messagingSenderId: "2763071993",
  appId: "1:2763071993:web:7f1663feef29be76775d28"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

// Global state
let currentQuestion = null;
let userScore = 0;
let solvedQuestions = [];
let currentUser = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            currentUser = user;
            const userRef = ref(db, 'users/' + user.uid);
            3
            onValue(userRef, (snapshot) => {
                const data = snapshot.val();
                
                if (data) {
                    // Update user info
                    if (document.getElementById('userName'))
                        document.getElementById('userName').innerText = data.username || "User";
                    
                    // Get user's solved questions and score from Firebase
                    userScore = data.score || 0;
                    solvedQuestions = data.solvedQuestions || [];
                    
                    // Update UI
                    updateUserScore();
                    renderQuestions();
                } else {
                    // Initialize user data if it doesn't exist
                    set(userRef, {
                        username: user.email?.split('@')[0] || "User",
                        score: 0,
                        solvedQuestions: []
                    });
                }
            });
            
            createFloatingCodeElements();
            setInterval(createFloatingCodeElements, 3000);
        } else {
            alert("Please log in first.");
            window.location.href = "loginPage.html";
        }
    });
});

// Update user score display
function updateUserScore() {
    if (document.getElementById('userScore')) {
        document.getElementById('userScore').textContent = userScore;
    }
    if (document.getElementById('progressInfo')) {
        document.getElementById('progressInfo').textContent = `${solvedQuestions.length}/50 Solved`;
    }
}

// Create floating code elements for background animation
function createFloatingCodeElements() {
    const container = document.getElementById('codeElements');
    const codeSnippets = [
        'function solve()', 'for(let i=0; i<n; i++)', 'if(condition)', 'return result;',
        'while(left < right)', 'const arr = []', 'nums.push(val)', 'O(log n)',
        'binary search', 'dynamic programming', 'graph traversal', 'recursion'
    ];
    
    // Limit number of floating elements
    if (container.children.length > 10) return;
    
    const element = document.createElement('div');
    element.className = 'code-element';
    element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    element.style.left = Math.random() * 100 + '%';
    element.style.animationDuration = (10 + Math.random() * 10) + 's';
    
    container.appendChild(element);
    
    // Remove element after animation
    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }, 20000);
}

// Filter questions by difficulty
function filterQuestions(difficulty) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.filter-btn.${difficulty}`).classList.add('active');
    
    renderQuestions(difficulty);
}

// Render questions grid
function renderQuestions(filterDifficulty = 'all') {
    const container = document.getElementById('questionsGrid');
    const filteredQuestions = filterDifficulty === 'all' 
        ? questionsDB 
        : questionsDB.filter(q => q.difficulty === filterDifficulty);
    
    container.innerHTML = filteredQuestions.map(question => {
        const isSolved = solvedQuestions.includes(question.id);
        return `
            <div class="question-card ${isSolved ? 'solved' : ''}" onclick="openQuestion(${question.id})">
                <div class="question-header">
                    <div>
                        <div class="question-number">Question ${question.id}</div>
                        <div class="question-title">${question.title} ${isSolved ? '✓' : ''}</div>
                    </div>
                    <div class="difficulty-badge ${question.difficulty}">${question.difficulty}</div>
                </div>
                <div class="question-description">${question.description}</div>
            </div>
        `;
    }).join('');
}

// Open a specific question
function openQuestion(questionId) {
    currentQuestion = questionsDB.find(q => q.id === questionId);
    if (!currentQuestion) return;
    
    // Switch to coding page
    document.getElementById('questionsPage').style.display = 'none';
    document.getElementById('codingPage').style.display = 'block';
    
    // Load problem content
    document.getElementById('problemContent').innerHTML = currentQuestion.problem;
    
    // Load initial code
    document.getElementById('codeEditor').value = currentQuestion.initialCode;
    
    // Load test cases
    loadTestCases();
    
    // Reset submit button
    document.getElementById('submitBtn').disabled = false;
    document.getElementById('submitBtn').textContent = 'Submit Solution';
}

// Load test cases
function loadTestCases() {
    const container = document.getElementById('testCasesContainer');
    container.innerHTML = currentQuestion.testCases.map((testCase, index) => `
        <div class="test-case" id="testCase${index}">
            <strong>Test Case ${index + 1}:</strong><br>
            <strong>Input:</strong> ${JSON.stringify(testCase.input)}<br>
            <strong>Expected:</strong> ${JSON.stringify(testCase.expected)}<br>
            <div class="test-result" id="testResult${index}"></div>
        </div>
    `).join('');
}

// Go back to questions list
function goBack() {
    document.getElementById('codingPage').style.display = 'none';
    document.getElementById('questionsPage').style.display = 'block';
    currentQuestion = null;
}

// Run tests
function runTests() {
    if (!currentQuestion) return;
    
    const code = document.getElementById('codeEditor').value;
    let allPassed = true;
    
    // Clear previous results
    document.querySelectorAll('.test-case').forEach(tc => {
        tc.classList.remove('passed', 'failed');
    });
    
    currentQuestion.testCases.forEach((testCase, index) => {
        try {
            // Create a function from the user's code
            const userFunction = new Function('return ' + code)();
            
            // Run the test
            let result;
            if (Array.isArray(testCase.input)) {
                result = userFunction(...testCase.input);
            } else {
                result = userFunction(testCase.input);
            }
            
            // Check if result matches expected
            const passed = JSON.stringify(result) === JSON.stringify(testCase.expected);
            
            // Update UI
            const testCaseElement = document.getElementById(`testCase${index}`);
            const resultElement = document.getElementById(`testResult${index}`);
            
            if (passed) {
                testCaseElement.classList.add('passed');
                resultElement.innerHTML = '<span style="color: #22c55e;">✓ Passed</span>';
            } else {
                testCaseElement.classList.add('failed');
                resultElement.innerHTML = `<span style="color: #ef4444;">✗ Failed</span><br><strong>Your Output:</strong> ${JSON.stringify(result)}`;
                allPassed = false;
            }
            
        } catch (error) {
            // Handle runtime errors
            const testCaseElement = document.getElementById(`testCase${index}`);
            const resultElement = document.getElementById(`testResult${index}`);
            
            testCaseElement.classList.add('failed');
            resultElement.innerHTML = `<span style="color: #ef4444;">✗ Error: ${error.message}</span>`;
            allPassed = false;
        }
    });
    
    // Enable submit button if all tests pass
    const submitBtn = document.getElementById('submitBtn');
    if (allPassed) {
        submitBtn.disabled = false;
        submitBtn.style.background = 'linear-gradient(45deg, #22c55e, #16a34a)';
        submitBtn.textContent = 'Submit Solution ✓';
    } else {
        submitBtn.disabled = true;
        submitBtn.style.background = 'rgba(239, 68, 68, 0.5)';
        submitBtn.textContent = 'Fix Tests First';
    }
}

// Submit solution
function submitSolution() {
    if (!currentQuestion || !currentUser) return;

    // Run tests one more time to be sure
    runTests();

    // Check if all tests passed
    const allPassed = document.querySelectorAll('.test-case.passed').length === currentQuestion.testCases.length;

    if (allPassed) {
        // Award points based on difficulty
        const points = {
            'easy': 10,
            'medium': 25,
            'hard': 50
        };

        // Only award points if not already solved
        if (!solvedQuestions.includes(currentQuestion.id)) {
            const newScore = userScore + points[currentQuestion.difficulty];
            const newSolvedQuestions = [...solvedQuestions, currentQuestion.id];
            
            // Update Firebase
            const userRef = ref(db, 'users/' + currentUser.uid);
            update(userRef, {
                score: newScore,
                solvedQuestions: newSolvedQuestions
            }).then(() => {
                // Update local state
                userScore = newScore;
                solvedQuestions = newSolvedQuestions;
                
                // Update UI
                updateUserScore();
                renderQuestions();
                
                // Show success message
                alert(`Congratulations! You solved "${currentQuestion.title}" and earned ${points[currentQuestion.difficulty]} points!`);
            }).catch((error) => {
                console.error("Error updating user data:", error);
                alert("Error updating your score. Please try again.");
            });
        } else {
            alert('Great job! You already solved this problem before.');
        }

        // Update submit button
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Solution Submitted ✓';
        submitBtn.style.background = 'rgba(34, 197, 94, 0.5)';

    } else {
        alert('Please fix all failing test cases before submitting.');
    }
}

// Expose functions to HTML
window.openQuestion = openQuestion;
window.goBack = goBack;
window.runTests = runTests;
window.submitSolution = submitSolution;
window.filterQuestions = filterQuestions;

// Add CSS for solved questions
const additionalStyles = `
    <style>
        .question-card.solved {
            border-color: rgba(34, 197, 94, 0.5);
            background: rgba(34, 197, 94, 0.1);
        }
        
        .question-card.solved:hover {
            border-color: rgba(34, 197, 94, 0.8);
        }
        
        .test-result {
            margin-top: 10px;
            font-size: 14px;
        }
        
        @media (max-width: 768px) {
            .coding-layout {
                grid-template-columns: 1fr;
                gap: 15px;
            }
            
            .code-editor {
                height: 200px;
            }
            
            .problem-section {
                max-height: 300px;
                overflow-y: auto;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);

// Keep your existing questionsDB array here (it's the same as before)
        const questionsDB = [
            // Easy Questions (1-20)
            {
                id: 1,
                title: "Two Sum",
                difficulty: "easy",
                description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
                problem: `<h2>Two Sum</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to target.</p><p><strong>Example:</strong></p><pre>Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].</pre>`,
                initialCode: `function twoSum(nums, target) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[2,7,11,15], 9], expected: [0,1] },
                    { input: [[3,2,4], 6], expected: [1,2] },
                    { input: [[3,3], 6], expected: [0,1] }
                ]
            },
            {
                id: 2,
                title: "Valid Parentheses",
                difficulty: "easy",
                description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
                problem: `<h2>Valid Parentheses</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.</p><p><strong>Example:</strong></p><pre>Input: s = "()"\nOutput: true\n\nInput: s = "()[]{}"\nOutput: true\n\nInput: s = "(]"\nOutput: false</pre>`,
                initialCode: `function isValid(s) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: ["()"], expected: true },
                    { input: ["()[]{}"], expected: true },
                    { input: ["(]"], expected: false }
                ]
            },
            {
                id: 3,
                title: "Palindrome Number",
                difficulty: "easy",
                description: "Given an integer x, return true if x is palindrome integer.",
                problem: `<h2>Palindrome Number</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given an integer x, return true if x is palindrome integer.</p><p><strong>Example:</strong></p><pre>Input: x = 121\nOutput: true\n\nInput: x = -121\nOutput: false</pre>`,
                initialCode: `function isPalindrome(x) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [121], expected: true },
                    { input: [-121], expected: false },
                    { input: [10], expected: false }
                ]
            },
            {
                id: 4,
                title: "Roman to Integer",
                difficulty: "easy",
                description: "Given a roman numeral, convert it to an integer.",
                problem: `<h2>Roman to Integer</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given a roman numeral, convert it to an integer.</p><p><strong>Example:</strong></p><pre>Input: s = "III"\nOutput: 3\n\nInput: s = "LVIII"\nOutput: 58</pre>`,
                initialCode: `function romanToInt(s) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: ["III"], expected: 3 },
                    { input: ["LVIII"], expected: 58 },
                    { input: ["MCMXC"], expected: 1990 }
                ]
            },
            {
                id: 5,
                title: "Longest Common Prefix",
                difficulty: "easy",
                description: "Find the longest common prefix string amongst an array of strings.",
                problem: `<h2>Longest Common Prefix</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Find the longest common prefix string amongst an array of strings.</p><p><strong>Example:</strong></p><pre>Input: strs = ["flower","flow","flight"]\nOutput: "fl"</pre>`,
                initialCode: `function longestCommonPrefix(strs) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [["flower","flow","flight"]], expected: "fl" },
                    { input: [["dog","racecar","car"]], expected: "" },
                    { input: [["interspecies","interstellar","interstate"]], expected: "inters" }
                ]
            },
            {
                id: 6,
                title: "Remove Duplicates from Sorted Array",
                difficulty: "easy",
                description: "Remove duplicates from a sorted array in-place.",
                problem: `<h2>Remove Duplicates from Sorted Array</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Remove duplicates from a sorted array in-place and return the new length.</p><p><strong>Example:</strong></p><pre>Input: nums = [1,1,2]\nOutput: 2, nums = [1,2,_]</pre>`,
                initialCode: `function removeDuplicates(nums) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,1,2]], expected: 2 },
                    { input: [[0,0,1,1,1,2,2,3,3,4]], expected: 5 }
                ]
            },
            {
                id: 7,
                title: "Merge Two Sorted Lists",
                difficulty: "easy",
                description: "Merge two sorted linked lists and return it as a sorted list.",
                problem: `<h2>Merge Two Sorted Lists</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Merge two sorted linked lists and return it as a sorted list.</p><p><strong>Example:</strong></p><pre>Input: list1 = [1,2,4], list2 = [1,3,4]\nOutput: [1,1,2,3,4,4]</pre>`,
                initialCode: `function mergeTwoLists(list1, list2) {\n    // Write your solution here\n    // For simplicity, work with arrays\n    \n}`,
                testCases: [
                    { input: [[1,2,4], [1,3,4]], expected: [1,1,2,3,4,4] },
                    { input: [[], []], expected: [] },
                    { input: [[], [0]], expected: [0] }
                ]
            },
            {
                id: 8,
                title: "Plus One",
                difficulty: "easy",
                description: "Given a non-empty array representing a non-negative integer, add one to the integer.",
                problem: `<h2>Plus One</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given a non-empty array representing a non-negative integer, add one to the integer.</p><p><strong>Example:</strong></p><pre>Input: digits = [1,2,3]\nOutput: [1,2,4]</pre>`,
                initialCode: `function plusOne(digits) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,2,3]], expected: [1,2,4] },
                    { input: [[4,3,2,1]], expected: [4,3,2,2] },
                    { input: [[9]], expected: [1,0] }
                ]
            },
            {
                id: 9,
                title: "Sqrt(x)",
                difficulty: "easy",
                description: "Implement int sqrt(int x). Compute and return the square root of x.",
                problem: `<h2>Sqrt(x)</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Implement int sqrt(int x). Compute and return the square root of x.</p><p><strong>Example:</strong></p><pre>Input: x = 4\nOutput: 2\n\nInput: x = 8\nOutput: 2</pre>`,
                initialCode: `function mySqrt(x) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [4], expected: 2 },
                    { input: [8], expected: 2 },
                    { input: [1], expected: 1 }
                ]
            },
            {
                id: 10,
                title: "Climbing Stairs",
                difficulty: "easy",
                description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps.",
                problem: `<h2>Climbing Stairs</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. How many distinct ways can you climb to the top?</p><p><strong>Example:</strong></p><pre>Input: n = 2\nOutput: 2\nExplanation: 1+1, 2</pre>`,
                initialCode: `function climbStairs(n) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [2], expected: 2 },
                    { input: [3], expected: 3 },
                    { input: [5], expected: 8 }
                ]
            },
            {
                id: 11,
                title: "Best Time to Buy and Sell Stock",
                difficulty: "easy",
                description: "Find the maximum profit from buying and selling stock once.",
                problem: `<h2>Best Time to Buy and Sell Stock</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Find the maximum profit from buying and selling stock once.</p><p><strong>Example:</strong></p><pre>Input: prices = [7,1,5,3,6,4]\nOutput: 5</pre>`,
                initialCode: `function maxProfit(prices) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[7,1,5,3,6,4]], expected: 5 },
                    { input: [[7,6,4,3,1]], expected: 0 },
                    { input: [[1,2,3,4,5]], expected: 4 }
                ]
            },
            {
                id: 12,
                title: "Single Number",
                difficulty: "easy",
                description: "Given a non-empty array where every element appears twice except for one, find that single one.",
                problem: `<h2>Single Number</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given a non-empty array where every element appears twice except for one, find that single one.</p><p><strong>Example:</strong></p><pre>Input: nums = [2,2,1]\nOutput: 1</pre>`,
                initialCode: `functions
                // Complete the Single Number question first
            ingleNumber(nums) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[2,2,1]], expected: 1 },
                    { input: [[4,1,2,1,2]], expected: 4 },
                    { input: [[1]], expected: 1 }
                ]
            },
            {
                id: 13,
                title: "Linked List Cycle",
                difficulty: "easy",
                description: "Determine if a linked list has a cycle in it.",
                problem: `<h2>Linked List Cycle</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Determine if a linked list has a cycle in it.</p><p><strong>Example:</strong></p><pre>Input: head = [3,2,0,-4], pos = 1\nOutput: true</pre>`,
                initialCode: `function hasCycle(head) {\n    // Write your solution here\n    // For simplicity, work with arrays\n    \n}`,
                testCases: [
                    { input: [[3,2,0,-4]], expected: false },
                    { input: [[1,2]], expected: false },
                    { input: [[1]], expected: false }
                ]
            },
            {
                id: 14,
                title: "Min Stack",
                difficulty: "easy",
                description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.",
                problem: `<h2>Min Stack</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.</p><p><strong>Example:</strong></p><pre>MinStack minStack = new MinStack();\nminStack.push(-2);\nminStack.push(0);\nminStack.push(-3);\nminStack.getMin(); // return -3</pre>`,
                initialCode: `class MinStack {\n    constructor() {\n        // Write your solution here\n    }\n    \n    push(val) {\n        \n    }\n    \n    pop() {\n        \n    }\n    \n    top() {\n        \n    }\n    \n    getMin() {\n        \n    }\n}`,
                testCases: [
                    { input: [["push", -2], ["push", 0], ["push", -3], ["getMin"]], expected: -3 },
                    { input: [["push", 1], ["push", 2], ["getMin"]], expected: 1 }
                ]
            },
            {
                id: 15,
                title: "Intersection of Two Arrays II",
                difficulty: "easy",
                description: "Given two integer arrays, return an array of their intersection.",
                problem: `<h2>Intersection of Two Arrays II</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given two integer arrays, return an array of their intersection.</p><p><strong>Example:</strong></p><pre>Input: nums1 = [1,2,2,1], nums2 = [2,2]\nOutput: [2,2]</pre>`,
                initialCode: `function intersect(nums1, nums2) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,2,2,1], [2,2]], expected: [2,2] },
                    { input: [[4,9,5], [9,4,9,8,4]], expected: [4,9] }
                ]
            },
            {
                id: 16,
                title: "Fizz Buzz",
                difficulty: "easy",
                description: "Given an integer n, return a string array answer where answer[i] is 'FizzBuzz' if i is divisible by 3 and 5, 'Fizz' if divisible by 3, 'Buzz' if divisible by 5, or the number as string.",
                problem: `<h2>Fizz Buzz</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given an integer n, return a string array with FizzBuzz rules.</p><p><strong>Example:</strong></p><pre>Input: n = 3\nOutput: ["1","2","Fizz"]</pre>`,
                initialCode: `function fizzBuzz(n) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [3], expected: ["1","2","Fizz"] },
                    { input: [5], expected: ["1","2","Fizz","4","Buzz"] },
                    { input: [15], expected: ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"] }
                ]
            },
            {
                id: 17,
                title: "Reverse String",
                difficulty: "easy",
                description: "Write a function that reverses a string.",
                problem: `<h2>Reverse String</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Write a function that reverses a string. Do not use built-in reverse methods.</p><p><strong>Example:</strong></p><pre>Input: s = ["h","e","l","l","o"]\nOutput: ["o","l","l","e","h"]</pre>`,
                initialCode: `function reverseString(s) {\n    // Write your solution here\n    // Modify s in-place\n    \n}`,
                testCases: [
                    { input: [["h","e","l","l","o"]], expected: ["o","l","l","e","h"] },
                    { input: [["H","a","n","n","a","h"]], expected: ["h","a","n","n","a","H"] }
                ]
            },
            {
                id: 18,
                title: "First Unique Character",
                difficulty: "easy",
                description: "Given a string s, find the first non-repeating character and return its index.",
                problem: `<h2>First Unique Character</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given a string s, find the first non-repeating character and return its index.</p><p><strong>Example:</strong></p><pre>Input: s = "leetcode"\nOutput: 0</pre>`,
                initialCode: `function firstUniqChar(s) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: ["leetcode"], expected: 0 },
                    { input: ["loveleetcode"], expected: 2 },
                    { input: ["aabb"], expected: -1 }
                ]
            },
            {
                id: 19,
                title: "Missing Number",
                difficulty: "easy",
                description: "Given an array containing n distinct numbers in the range [0, n], find the missing number.",
                problem: `<h2>Missing Number</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given an array containing n distinct numbers in the range [0, n], find the missing number.</p><p><strong>Example:</strong></p><pre>Input: nums = [3,0,1]\nOutput: 2</pre>`,
                initialCode: `function missingNumber(nums) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[3,0,1]], expected: 2 },
                    { input: [[0,1]], expected: 2 },
                    { input: [[9,6,4,2,3,5,7,0,1]], expected: 8 }
                ]
            },
            {
                id: 20,
                title: "Move Zeroes",
                difficulty: "easy",
                description: "Given an integer array nums, move all 0's to the end while maintaining relative order.",
                problem: `<h2>Move Zeroes</h2><div class="difficulty-badge easy">Easy</div><p><strong>Problem:</strong> Given an integer array nums, move all 0's to the end while maintaining relative order.</p><p><strong>Example:</strong></p><pre>Input: nums = [0,1,0,3,12]\nOutput: [1,3,12,0,0]</pre>`,
                initialCode: `function moveZeroes(nums) {\n    // Write your solution here\n    // Modify nums in-place\n    \n}`,
                testCases: [
                    { input: [[0,1,0,3,12]], expected: [1,3,12,0,0] },
                    { input: [[0]], expected: [0] }
                ]
            },
            
            // Medium Questions (21-40)
            {
                id: 21,
                title: "Add Two Numbers",
                difficulty: "medium",
                description: "Add two numbers represented as linked lists.",
                problem: `<h2>Add Two Numbers</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Add two numbers represented as linked lists.</p><p><strong>Example:</strong></p><pre>Input: l1 = [2,4,3], l2 = [5,6,4]\nOutput: [7,0,8]</pre>`,
                initialCode: `function addTwoNumbers(l1, l2) {\n    // Write your solution here\n    // Work with arrays for simplicity\n    \n}`,
                testCases: [
                    { input: [[2,4,3], [5,6,4]], expected: [7,0,8] },
                    { input: [[0], [0]], expected: [0] },
                    { input: [[9,9,9,9,9,9,9], [9,9,9,9]], expected: [8,9,9,9,0,0,0,1] }
                ]
            },
            {
                id: 22,
                title: "Longest Substring Without Repeating Characters",
                difficulty: "medium",
                description: "Find the length of the longest substring without repeating characters.",
                problem: `<h2>Longest Substring Without Repeating Characters</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Find the length of the longest substring without repeating characters.</p><p><strong>Example:</strong></p><pre>Input: s = "abcabcbb"\nOutput: 3</pre>`,
                initialCode: `function lengthOfLongestSubstring(s) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: ["abcabcbb"], expected: 3 },
                    { input: ["bbbbb"], expected: 1 },
                    { input: ["pwwkew"], expected: 3 }
                ]
            },
            {
                id: 23,
                title: "Container With Most Water",
                difficulty: "medium",
                description: "Find two lines that together with the x-axis forms a container that would hold the most water.",
                problem: `<h2>Container With Most Water</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Find two lines that together with the x-axis forms a container that would hold the most water.</p><p><strong>Example:</strong></p><pre>Input: height = [1,8,6,2,5,4,8,3,7]\nOutput: 49</pre>`,
                initialCode: `function maxArea(height) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,8,6,2,5,4,8,3,7]], expected: 49 },
                    { input: [[1,1]], expected: 1 },
                    { input: [[4,3,2,1,4]], expected: 16 }
                ]
            },
            {
                id: 24,
                title: "3Sum",
                difficulty: "medium",
                description: "Given an integer array nums, return all the triplets that sum to zero.",
                problem: `<h2>3Sum</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Given an integer array nums, return all the triplets that sum to zero.</p><p><strong>Example:</strong></p><pre>Input: nums = [-1,0,1,2,-1,-4]\nOutput: [[-1,-1,2],[-1,0,1]]</pre>`,
                initialCode: `function threeSum(nums) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[-1,0,1,2,-1,-4]], expected: [[-1,-1,2],[-1,0,1]] },
                    { input: [[]], expected: [] },
                    { input: [[0]], expected: [] }
                ]
            },
            {
                id: 25,
                title: "Group Anagrams",
                difficulty: "medium",
                description: "Given an array of strings strs, group the anagrams together.",
                problem: `<h2>Group Anagrams</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Given an array of strings strs, group the anagrams together.</p><p><strong>Example:</strong></p><pre>Input: strs = ["eat","tea","tan","ate","nat","bat"]\nOutput: [["bat"],["nat","tan"],["ate","eat","tea"]]</pre>`,
                initialCode: `function groupAnagrams(strs) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [["eat","tea","tan","ate","nat","bat"]], expected: [["eat","tea","ate"],["tan","nat"],["bat"]] },
                    { input: [[""]], expected: [[""]] },
                    { input: [["a"]], expected: [["a"]] }
                ]
            },
            {
                id: 26,
                title: "Product of Array Except Self",
                difficulty: "medium",
                description: "Return an array such that answer[i] is equal to the product of all elements except nums[i].",
                problem: `<h2>Product of Array Except Self</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Return an array such that answer[i] is equal to the product of all elements except nums[i].</p><p><strong>Example:</strong></p><pre>Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]</pre>`,
                initialCode: `function productExceptSelf(nums) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,2,3,4]], expected: [24,12,8,6] },
                    { input: [[-1,1,0,-3,3]], expected: [0,0,9,0,0] }
                ]
            },
            {
                id: 27,
                title: "Valid Sudoku",
                difficulty: "medium",
                description: "Determine if a 9 x 9 Sudoku board is valid.",
                problem: `<h2>Valid Sudoku</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Determine if a 9 x 9 Sudoku board is valid.</p><p><strong>Example:</strong></p><pre>Input: board with valid sudoku\nOutput: true</pre>`,
                initialCode: `function isValidSudoku(board) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]], expected: true }
                ]
            },
            {
                id: 28,
                title: "Rotate Image",
                difficulty: "medium",
                description: "Rotate the image by 90 degrees (clockwise).",
                problem: `<h2>Rotate Image</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Rotate the image by 90 degrees (clockwise).</p><p><strong>Example:</strong></p><pre>Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]\nOutput: [[7,4,1],[8,5,2],[9,6,3]]</pre>`,
                initialCode: `function rotate(matrix) {\n    // Write your solution here\n    // Modify matrix in-place\n    \n}`,
                testCases: [
                    { input: [[[1,2,3],[4,5,6],[7,8,9]]], expected: [[7,4,1],[8,5,2],[9,6,3]] },
                    { input: [[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]], expected: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]] }
                ]
            },
            {
                id: 29,
                title: "Jump Game",
                difficulty: "medium",
                description: "Determine if you can reach the last index.",
                problem: `<h2>Jump Game</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Determine if you can reach the last index.</p><p><strong>Example:</strong></p><pre>Input: nums = [2,3,1,1,4]\nOutput: true</pre>`,
                initialCode: `function canJump(nums) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[2,3,1,1,4]], expected: true },
                    { input: [[3,2,1,0,4]], expected: false }
                ]
            },
            {
                id: 30,
                title: "Merge Intervals",
                difficulty: "medium",
                description: "Merge all overlapping intervals.",
                problem: `<h2>Merge Intervals</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Merge all overlapping intervals.</p><p><strong>Example:</strong></p><pre>Input: intervals = [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]</pre>`,
                initialCode: `function merge(intervals) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[[1,3],[2,6],[8,10],[15,18]]], expected: [[1,6],[8,10],[15,18]] },
                    { input: [[[1,4],[4,5]]], expected: [[1,5]] }
                ]
            },
            {
                id: 31,
                title: "Unique Paths",
                difficulty: "medium",
                description: "Find the number of possible unique paths from top-left to bottom-right.",
                problem: `<h2>Unique Paths</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Find the number of possible unique paths from top-left to bottom-right.</p><p><strong>Example:</strong></p><pre>Input: m = 3, n = 7\nOutput: 28</pre>`,
                initialCode: `function uniquePaths(m, n) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [3, 7], expected: 28 },
                    { input: [3, 2], expected: 3 },
                    { input: [7, 3], expected: 28 }
                ]
            },
            {
                id: 32,
                title: "Set Matrix Zeroes",
                difficulty: "medium",
                description: "If an element is 0, set its entire row and column to 0.",
                problem: `<h2>Set Matrix Zeroes</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> If an element is 0, set its entire row and column to 0.</p><p><strong>Example:</strong></p><pre>Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]\nOutput: [[1,0,1],[0,0,0],[1,0,1]]</pre>`,
                initialCode: `function setZeroes(matrix) {\n    // Write your solution here\n    // Modify matrix in-place\n    \n}`,
                testCases: [
                    { input: [[[1,1,1],[1,0,1],[1,1,1]]], expected: [[1,0,1],[0,0,0],[1,0,1]] },
                    { input: [[[0,1,2,0],[3,4,5,2],[1,3,1,5]]], expected: [[0,0,0,0],[0,4,5,0],[0,3,1,0]] }
                ]
            },
            {
                id: 33,
                title: "Search in Rotated Sorted Array",
                difficulty: "medium",
                description: "Search for a target value in a rotated sorted array.",
                problem: `<h2>Search in Rotated Sorted Array</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Search for a target value in a rotated sorted array.</p><p><strong>Example:</strong></p><pre>Input: nums = [4,5,6,7,0,1,2], target = 0\nOutput: 4</pre>`,
                initialCode: `function search(nums, target) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[4,5,6,7,0,1,2], 0], expected: 4 },
                    { input: [[4,5,6,7,0,1,2], 3], expected: -1 },
                    { input: [[1], 0], expected: -1 }
                ]
            },
            {
                id: 34,
                title: "Find First and Last Position",
                difficulty: "medium",
                description: "Find the starting and ending position of a given target value.",
                problem: `<h2>Find First and Last Position</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Find the starting and ending position of a given target value.</p><p><strong>Example:</strong></p><pre>Input: nums = [5,7,7,8,8,10], target = 8\nOutput: [3,4]</pre>`,
                initialCode: `function searchRange(nums, target) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[5,7,7,8,8,10], 8], expected: [3,4] },
                    { input: [[5,7,7,8,8,10], 6], expected: [-1,-1] },
                    { input: [[], 0], expected: [-1,-1] }
                ]
            },
            {
                id: 35,
                title: "Spiral Matrix",
                difficulty: "medium",
                description: "Return all elements of the matrix in spiral order.",
                problem: `<h2>Spiral Matrix</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Return all elements of the matrix in spiral order.</p><p><strong>Example:</strong></p><pre>Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]\nOutput: [1,2,3,6,9,8,7,4,5]</pre>`,
                initialCode: `function spiralOrder(matrix) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[[1,2,3],[4,5,6],[7,8,9]]], expected: [1,2,3,6,9,8,7,4,5] },
                    { input: [[[1,2,3,4],[5,6,7,8],[9,10,11,12]]], expected: [1,2,3,4,8,12,11,10,9,5,6,7] }
                ]
            },
            {
                id: 36,
                title: "Subarray Sum Equals K",
                difficulty: "medium",
                description: "Find the total number of continuous subarrays whose sum equals k.",
                problem: `<h2>Subarray Sum Equals K</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Find the total number of continuous subarrays whose sum equals k.</p><p><strong>Example:</strong></p><pre>Input: nums = [1,1,1], k = 2\nOutput: 2</pre>`,
                initialCode: `function subarraySum(nums, k) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,1,1], 2], expected: 2 },
                    { input: [[1,2,3], 3], expected: 2 }
                ]
            },
            {
                id: 37,
                title: "Daily Temperatures",
                difficulty: "medium",
                description: "Given daily temperatures, return an array such that answer[i] is the number of days you have to wait for a warmer temperature.",
                problem: `<h2>Daily Temperatures</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Return number of days to wait for a warmer temperature.</p><p><strong>Example:</strong></p><pre>Input: temperatures = [73,74,75,71,69,72,76,73]\nOutput: [1,1,4,2,1,1,0,0]</pre>`,
                initialCode: `function dailyTemperatures(temperatures) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[73,74,75,71,69,72,76,73]], expected: [1,1,4,2,1,1,0,0] },
                    { input: [[30,40,50,60]], expected: [1,1,1,0] },
                    { input: [[30,60,90]], expected: [1,1,0] }
                ]
            },
            {
                id: 38,
                title: "Top K Frequent Elements",
                difficulty: "medium",
                description: "Given an integer array nums and an integer k, return the k most frequent elements.",
                problem: `<h2>Top K Frequent Elements</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Return the k most frequent elements.</p><p><strong>Example:</strong></p><pre>Input: nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]</pre>`,
                initialCode: `function topKFrequent(nums, k) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,1,1,2,2,3], 2], expected: [1,2] },
                    { input: [[1], 1], expected: [1] }
                ]
            },
            {
                id: 39,
                title: "Kth Largest Element",
                difficulty: "medium",
                description: "Find the kth largest element in an unsorted array.",
                problem: `<h2>Kth Largest Element</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Find the kth largest element in an unsorted array.</p><p><strong>Example:</strong></p><pre>Input: nums = [3,2,1,5,6,4], k = 2\nOutput: 5</pre>`,
                initialCode: `function findKthLargest(nums, k) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[3,2,1,5,6,4], 2], expected: 5 },
                    { input: [[3,2,3,1,2,4,5,5,6], 4], expected: 4 }
                ]
            },
            {
                id: 40,
                title: "Course Schedule",
                difficulty: "medium",
                description: "Determine if you can finish all courses given prerequisites.",
                problem: `<h2>Course Schedule</h2><div class="difficulty-badge medium">Medium</div><p><strong>Problem:</strong> Determine if you can finish all courses given prerequisites.</p><p><strong>Example:</strong></p><pre>Input: numCourses = 2, prerequisites = [[1,0]]\nOutput: true</pre>`,
                initialCode: `function canFinish(numCourses, prerequisites) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [2, [[1,0]]], expected: true },
                    { input: [2, [[1,0],[0,1]]], expected: false }
                ]
            },
            
            // Hard Questions (41-50)
            {
                id: 41,
                title: "Median of Two Sorted Arrays",
                difficulty: "hard",
                description: "Find the median of two sorted arrays.",
                problem: `<h2>Median of Two Sorted Arrays</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Find the median of two sorted arrays.</p><p><strong>Example:</strong></p><pre>Input: nums1 = [1,3], nums2 = [2]\nOutput: 2.0</pre>`,
                initialCode: `function findMedianSortedArrays(nums1, nums2) {\n    // Write your solution here\n    \n}`,
                testCases: [
                    { input: [[1,3], [2]], expected: 2.0 },
                    { input: [[1,2], [3,4]], expected: 2.5 }
                ]
            },
          {
    id: 42,
    title: "Trapping Rain Water",
    difficulty: "hard",
    description: "Compute how much water can be trapped after raining.",
    problem: `<h2>Trapping Rain Water</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Compute how much water can be trapped after raining.</p><p><strong>Example:</strong></p><pre>Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6</pre>`,
    initialCode: `function trap(height) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: [[0,1,0,2,1,0,1,3,2,1,2,1]], expected: 6 },
        { input: [[4,2,0,3,2,5]], expected: 9 }
    ]
},

// Add these 8 questions to complete your questionsDB array (questions 43-50)

{
    id: 43,
    title: "Sliding Window Maximum",
    difficulty: "hard",
    description: "Find the maximum value in each sliding window of size k.",
    problem: `<h2>Sliding Window Maximum</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Find the maximum value in each sliding window of size k.</p><p><strong>Example:</strong></p><pre>Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3,3,5,5,6,7]</pre>`,
    initialCode: `function maxSlidingWindow(nums, k) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: [[1,3,-1,-3,5,3,6,7], 3], expected: [3,3,5,5,6,7] },
        { input: [[1], 1], expected: [1] },
        { input: [[1,-1], 1], expected: [1,-1] }
    ]
},
{
    id: 44,
    title: "Word Ladder",
    difficulty: "hard",
    description: "Find the shortest transformation sequence from beginWord to endWord.",
    problem: `<h2>Word Ladder</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Find the shortest transformation sequence from beginWord to endWord.</p><p><strong>Example:</strong></p><pre>Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]\nOutput: 5</pre>`,
    initialCode: `function ladderLength(beginWord, endWord, wordList) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: ["hit", "cog", ["hot","dot","dog","lot","log","cog"]], expected: 5 },
        { input: ["hit", "cog", ["hot","dot","dog","lot","log"]], expected: 0 }
    ]
},
{
    id: 45,
    title: "Serialize and Deserialize Binary Tree",
    difficulty: "hard",
    description: "Design an algorithm to serialize and deserialize a binary tree.",
    problem: `<h2>Serialize and Deserialize Binary Tree</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Design an algorithm to serialize and deserialize a binary tree.</p><p><strong>Example:</strong></p><pre>Input: root = [1,2,3,null,null,4,5]\nOutput: "1,2,3,null,null,4,5"</pre>`,
    initialCode: `function serialize(root) {\n    // Write your solution here\n    \n}\n\nfunction deserialize(data) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: [[1,2,3,null,null,4,5]], expected: "1,2,3,null,null,4,5" },
        { input: [[]], expected: "" }
    ]
},
{
    id: 46,
    title: "Longest Valid Parentheses",
    difficulty: "hard",
    description: "Find the length of the longest valid parentheses substring.",
    problem: `<h2>Longest Valid Parentheses</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Find the length of the longest valid parentheses substring.</p><p><strong>Example:</strong></p><pre>Input: s = "(()"\\nOutput: 2</pre>`,
    initialCode: `function longestValidParentheses(s) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: ["(()"], expected: 2 },
        { input: [")()())"], expected: 4 },
        { input: [""], expected: 0 }
    ]
},
{
    id: 47,
    title: "Edit Distance",
    difficulty: "hard",
    description: "Find the minimum number of operations to convert word1 to word2.",
    problem: `<h2>Edit Distance</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Find the minimum number of operations to convert word1 to word2.</p><p><strong>Example:</strong></p><pre>Input: word1 = "horse", word2 = "ros"\nOutput: 3</pre>`,
    initialCode: `function minDistance(word1, word2) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: ["horse", "ros"], expected: 3 },
        { input: ["intention", "execution"], expected: 5 }
    ]
},
{
    id: 48,
    title: "Largest Rectangle in Histogram",
    difficulty: "hard",
    description: "Find the area of the largest rectangle in a histogram.",
    problem: `<h2>Largest Rectangle in Histogram</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Find the area of the largest rectangle in a histogram.</p><p><strong>Example:</strong></p><pre>Input: heights = [2,1,5,6,2,3]\nOutput: 10</pre>`,
    initialCode: `function largestRectangleArea(heights) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: [[2,1,5,6,2,3]], expected: 10 },
        { input: [[2,4]], expected: 4 }
    ]
},
{
    id: 49,
    title: "N-Queens",
    difficulty: "hard",
    description: "Solve the N-Queens puzzle.",
    problem: `<h2>N-Queens</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Solve the N-Queens puzzle.</p><p><strong>Example:</strong></p><pre>Input: n = 4\nOutput: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]</pre>`,
    initialCode: `function solveNQueens(n) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: [4], expected: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]] },
        { input: [1], expected: [["Q"]] }
    ]
},
{
    id: 50,
    title: "Regular Expression Matching",
    difficulty: "hard",
    description: "Implement regular expression matching with support for '.' and '*'.",
    problem: `<h2>Regular Expression Matching</h2><div class="difficulty-badge hard">Hard</div><p><strong>Problem:</strong> Implement regular expression matching with support for '.' and '*'.</p><p><strong>Example:</strong></p><pre>Input: s = "aa", p = "a*"\nOutput: true</pre>`,
    initialCode: `function isMatch(s, p) {\n    // Write your solution here\n    \n}`,
    testCases: [
        { input: ["aa", "a*"], expected: true },
        { input: ["mississippi", "mis*is*p*."], expected: false },
        { input: ["ab", ".*"], expected: true }
    ]
}
];

