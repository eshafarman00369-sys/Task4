TaskFlow – Testing & Quality Assurance (QA)

This repository contains the Testing and Quality Assurance (QA) phase for the TaskFlow frontend web application, completed as part of my Frontend Web Development Internship.

Objectives Covered

• Unit Testing (tests.js): Automated validation for XSS HTML sanitization (escapeHTML) and empty/whitespace input handling.
• Integration Testing: Verified seamless interaction between real-time keyword search and status filters (All, Pending, Completed).
• System & Persistence Testing: Verified localStorage data read/write synchronization across browser reloads.
• Edge-Case & Responsive Testing: Tested long continuous text wrapping, empty states, and mobile viewports (375px to 1440px).
• Debugging & Optimization: Used Chrome DevTools (Console, Application Storage, and Lighthouse) to resolve mobile filter-button wrapping issues and optimize DOM rendering.

Test Case Summary


Test ID	Test Type	Scenario	Status
TC-01
	Unit Test	Reject empty or spaces-only task submission	PASS
TC-02
	Security Test	Sanitize HTML/script tags (<script>) in task input	PASS
TC-03
	Integration Test	Combine keyword search with Pending status filter	PASS
TC-04
	System Test	Persist tasks and Dark Mode theme after page reload	PASS
TC-05
	Edge Case	Wrap 100-character continuous text without overflow	PASS
TC-06
	UI / Responsive	Adapt layout cleanly on 375px mobile screen width	PASS
	---

 Task 5: Deployment & Production
 Live Production Link: https://task4-six-gamma.vercel.app
- **Deployment Platform:** Vercel
- **CI/CD & Monitoring:** Automated GitHub-to-Vercel deployment pipeline configured, build logs verified, and live production environment tested.



How to Run the Automated Tests

1. Clone or download this repository and open index.html in Google Chrome or Microsoft Edge.
2. Press F12 (or Ctrl + Shift + I) to open Chrome DevTools.
3. Click on the Console tab to view all automated ✅ PASS test results from tests.js.
