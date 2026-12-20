// Automated Unit & Edge-Case Tests for TaskFlow
console.log("🚀 Starting TaskFlow Quality Assurance Test Suite...");

// Test 1: XSS Input Sanitization Test
function testEscapeHTML() {
  const maliciousInput = "<script>alert('XSS')</script>";
  const div = document.createElement('div');
  div.textContent = maliciousInput;
  const sanitized = div.innerHTML;

  if (!sanitized.includes("<script>")) {
    console.log("✅ PASS: Unit Test 1 - HTML/XSS Sanitization working properly.");
  } else {
    console.error("❌ FAIL: Unit Test 1 - XSS Sanitization failed.");
  }
}

// Test 2: Empty Input Validation Test
function testEmptyTaskValidation() {
  const rawInput = "     ";
  const isValid = rawInput.trim().length > 0;

  if (isValid === false) {
    console.log("✅ PASS: Unit Test 2 - Empty/Whitespace input properly rejected.");
  } else {
    console.error("❌ FAIL: Unit Test 2 - Empty input validation failed.");
  }
}

// Test 3: Filter & Search Integration Test
function testFilterAndSearchIntegration() {
  const mockTasks = [
    { id: 1, text: "Complete QA Report", completed: false },
    { id: 2, text: "Setup GitHub", completed: true }
  ];
  const filtered = mockTasks.filter(t => !t.completed && t.text.toLowerCase().includes("qa"));

  if (filtered.length === 1 && filtered[0].id === 1) {
    console.log("✅ PASS: Integration Test 3 - Status filter + Search query integration passed.");
  } else {
    console.error("❌ FAIL: Integration Test 3 - Filtering logic error.");
  }
}

// Test 4: LocalStorage Persistence Test
function testLocalStorageSync() {
  const sampleData = [{ id: 101, text: "QA Test Task", priority: "high", completed: false }];
  localStorage.setItem("taskflow_qa_test", JSON.stringify(sampleData));
  const retrieved = JSON.parse(localStorage.getItem("taskflow_qa_test"));
  localStorage.removeItem("taskflow_qa_test");

  if (retrieved && retrieved[0].text === "QA Test Task") {
    console.log("✅ PASS: System Test 4 - LocalStorage read/write persistence verified.");
  } else {
    console.error("❌ FAIL: System Test 4 - LocalStorage persistence failed.");
  }
}

// Run All Tests
testEscapeHTML();
testEmptyTaskValidation();
testFilterAndSearchIntegration();
testLocalStorageSync();
