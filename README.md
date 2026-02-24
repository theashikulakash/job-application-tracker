# Abstract -- Section (Job Application Tracker)

Hi there. I made this Job Application Tracker project to help people keep track of their job hunt in an organized way. It is a web page where you can see all your Job Application Tracker and filter them by their status.

---------------------------------------

# Q & A Section #

1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
	-- getElementById give values from ID only, getElementsByClassName gives value from class only, querySelector give value from Any CSS selector (e.g., "#myId", ".myClass", "div > p"), querySelectorAll gives value from any css selector.

2. How do you create and insert a new element into the DOM?
	-- To create and insert a new element use document.createElement('tag') to make and then use appendChild() to show it into HTML.

3. What is Event Bubbling? And how does it work?
	-- When I click on something in the html tree it starts at that thing and then goes up to its parents. If I click a button that's inside a box the button knows it first then the box knows it then the whole page knows it. It is like layers of cloths in winter. Tank top then Tshirt Then Jacket. Jacket is parent cloth and Tank top is the nich child node.

4. What is Event Delegation in JavaScript? Why is it useful?
	-- Event Delegation is when I put one event listener on a parent of putting separate listeners on every child. This is very useful because it saves space.

5. What is the difference between preventDefault() and stopPropagation() methods?
	-- preventDefault() stops the browser from doing what it normally does when something happens, like when I click a link. It opens a new page. StopPropagation() stops the event from going up the page. If I click on something inside another thing it does not accidentally trigger the event on the thing, outside it. Gemini said that preventDefault() and stopPropagation() are two things and Event Bubbling and Event Delegation are important to understand how they work.

---------------------------------------

# Overview -- Section

# What does Job Application Tracker do?
Job Application Tracker allows you to:
* View Jobs: See a list of all the jobs you have applied for.
* Filter Status: Use buttons to see only Interview jobs or Rejected jobs.
* Live Counters: The top of the page shows you how many total jobs, interviews and rejections you have.
* Clean Design: I used Tailwind CSS and DaisyUI to make Job Application Tracker look modern and professional.

# Tools I Used
* HTML5: For the structure of the Job Application Tracker page.
* Tailwind CSS: For making Job Application Tracker look pretty without writing lots of CSS.
* JavaScript: The brain of Job Application Tracker project that handles the filtering and the button clicks.
* Font Awesome: For the icons like the trash can.

# Project Structure
* index.html: This is the file that contains all the job cards and the layout.
* scripts/script.js: This is where I wrote the logic for the All, Interview and Rejected filters.

# How to use Job Application Tracker
Open the index.html file in any web browser.
Click on the Interview or Rejected buttons to filter the list.
Click All to see everything again.
The numbers, at the top will update based on what you are viewing Job Application Tracker.

---------------------------------------

# Code Explaination

# HTML code explain
The page is built with Tailwind CSS (for styling) and DaisyUI (for ready-made components like buttons and badges).
•	Header Stats: Three big cards at the top that show numbers (Total, Interview, Rejected).
•	Filter Buttons: Three buttons with a data-filter attribute ("All", "INTERVIEW", "REJECTED").
•	Job Cards: Each job is a div with a class of .job-card. Inside each card is a label with the class .not-applied that stores the status text.

# JavaScript code explain
The script follows a 3-step logic:
Step A: Listen for Clicks
When you click a filter button (like "Interview"), the code captures that button's text.
Step B: The Loop (forEach)
The code goes through every .job-card one by one.
Step C: The Logic Test
Inside the loop, the code asks two questions for every card:
i.	Check Status: It reads the text inside the .not-applied badge.
ii.	Compare: * If you clicked "All", it shows the card.
	•	If the card's status (e.g., "INTERVIEW") matches the button you clicked, it shows the card.
	•	Otherwise, it hides the card using style.display = "none".
iii. Key Functions Summary
	•	.trim(): Removes hidden spaces around text so "INTERVIEW" matches "INTERVIEW" perfectly.
	•	interCount++: A counter that adds 1 every time it finds an interview card.
	•	jCard.style.display: The magic switch. block makes the card visible, and none makes it disappear.

# Technology Stack:
	* HTML
	* CSS (Vanilla/Tailwind/DaisyUI)
	* JavaScript (Vanilla)


### 🛠️ Built with ❤️ by [ theashikulakash ]

> "Coding is not just about making things work; it's about making things easy to understand."

**Goal of this Project:**
To build a functional Job Tracker while practicing clean code architecture and user-friendly logic.

**Core Skills Demonstrated:**
`Vanilla JavaScript` • `Logic Building` • `DOM Management` • `UI/UX Responsiveness`

[GitHub] [https://github.com/theashikulakash] | [LinkedIn] [https://www.linkedin.com/in/theashikulakash/]