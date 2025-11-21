const screens = document.querySelectorAll(".screen");
const tabs = document.querySelectorAll(".tab");
const backButton = document.querySelector(".back-button");
const barkadaCard = document.querySelector(
  "[data-screen-target='details-screen']"
);
const navTitle = document.querySelector(".nav-title");
const instantPaymentCTA = document.getElementById("instant-payment-cta");
const instantOptions = document.querySelectorAll(".instant-option");
const instantContinue = document.querySelector(
  "[data-action='instant-continue']"
);
const sendMoneyContinue = document.querySelector(
  "[data-action='send-money-continue']"
);
const sendMoneySubmit = document.querySelector(
  "[data-action='send-money-submit']"
);
const requestMoneyContinue = document.querySelector(
  "[data-action='request-money-continue']"
);
const requestMoneySubmit = document.querySelector(
  "[data-action='request-money-submit']"
);
const amountInput = document.getElementById("send-amount");
const requestAmountInput = document.getElementById("request-amount");
const quickButtons = document.querySelectorAll(".quick-btn");

const screenTitles = {
  "overview-screen": "GCash Groups",
  "details-screen": "Family Expenses",
  "instant-payment-screen": "Instant Payment",
  "instant-send-screen": "Send Money",
  "instant-summary-screen": "Send Money",
  "instant-request-screen": "Request Money",
  "instant-request-summary": "Request Money",
  "add-expense-screen": "Add Expense",
  "split-expense-screen": "Split Expense",
  "settle-up-screen": "Send Money",
  "settle-up-confirm-screen": "Send Money",
  "create-group-type-screen": "GCash Groups",
  "create-group-details-screen": "GCash Groups",
  "create-group-members-screen": "GCash Groups",
};

const historyStack = [];
let currentScreenId = null;

const updateNavTitle = (targetId) => {
  navTitle.textContent = screenTitles[targetId] || "GCash Groups";
};

const updateBackButton = () => {
  const isRoot = historyStack.length === 0;
  backButton.classList.toggle("disabled", isRoot);
  backButton.disabled = isRoot;
  backButton.setAttribute("aria-disabled", String(isRoot));
};

const showScreen = (
  targetId,
  { pushHistory = true, resetHistory = false } = {}
) => {
  if (currentScreenId === targetId) return;

  if (resetHistory) {
    historyStack.length = 0;
  }

  if (pushHistory && currentScreenId) {
    historyStack.push(currentScreenId);
  }

  screens.forEach((screen) => {
    const isActive = screen.id === targetId;
    screen.classList.toggle("active", isActive);
    screen.setAttribute("aria-hidden", String(!isActive));
  });

  currentScreenId = targetId;
  updateNavTitle(targetId);
  updateBackButton();
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((btn) => btn.classList.remove("active"));
    tab.classList.add("active");
    
    const tabType = tab.dataset.tab;
    const expensesTab = document.getElementById("expenses-tab");
    const membersTab = document.getElementById("members-tab");
    
    if (tabType === "expenses") {
      if (expensesTab) expensesTab.style.display = "block";
      if (membersTab) membersTab.style.display = "none";
    } else if (tabType === "members") {
      if (expensesTab) expensesTab.style.display = "none";
      if (membersTab) membersTab.style.display = "block";
    }
  });
});

if (barkadaCard) {
  const activateDetails = () => {
    showScreen("details-screen");
  };

  barkadaCard.addEventListener("click", activateDetails);
  barkadaCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activateDetails();
    }
  });
}

if (instantPaymentCTA) {
  instantPaymentCTA.addEventListener("click", () => {
    showScreen("instant-payment-screen");
  });
}

let instantFlowTarget = "instant-send-screen";

if (instantOptions.length) {
  instantOptions.forEach((option) => {
    option.addEventListener("click", () => {
      instantOptions.forEach((opt) => opt.classList.remove("active"));
      option.classList.add("active");
      instantFlowTarget = option.dataset.flow || "instant-send-screen";
    });
  });
}

if (instantContinue) {
  instantContinue.addEventListener("click", () => {
    showScreen(instantFlowTarget);
  });
}

if (sendMoneyContinue) {
  sendMoneyContinue.addEventListener("click", () => {
    showScreen("instant-summary-screen");
  });
}

if (sendMoneySubmit) {
  sendMoneySubmit.addEventListener("click", () => {
    historyStack.length = 0;
    historyStack.push("overview-screen");
    showScreen("details-screen", { pushHistory: false });
  });
}

if (requestMoneyContinue) {
  requestMoneyContinue.addEventListener("click", () => {
    showScreen("instant-request-summary");
  });
}

if (requestMoneySubmit) {
  requestMoneySubmit.addEventListener("click", () => {
    historyStack.length = 0;
    historyStack.push("overview-screen");
    showScreen("details-screen", { pushHistory: false });
  });
}

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".instant-quick-amounts") || button.parentElement;
    const groupButtons = group.querySelectorAll(".quick-btn");
    groupButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const targetInput =
      group.dataset.type === "request" ? requestAmountInput : amountInput;

    if (targetInput) {
      targetInput.value = button.dataset.amount || "";
    }
  });
});

// Add Expense Flow
const addExpenseCTA = document.getElementById("add-expense-cta");
const addExpenseContinue = document.querySelector(
  "[data-action='add-expense-continue']"
);
const splitExpenseConfirm = document.querySelector(
  "[data-action='split-expense-confirm']"
);
const expenseTitleInput = document.getElementById("expense-title");
const expenseAmountInput = document.getElementById("expense-amount");
const splitExpenseTitle = document.getElementById("split-expense-title");
const splitTotalAmount = document.getElementById("split-total-amount");
const payerCards = document.querySelectorAll(".payer-card");
const splitOptions = document.querySelectorAll(".split-option");
const memberAmounts = document.querySelectorAll(".member-amount");

if (addExpenseCTA) {
  addExpenseCTA.addEventListener("click", () => {
    showScreen("add-expense-screen");
  });
}

if (addExpenseContinue) {
  addExpenseContinue.addEventListener("click", () => {
    const title = expenseTitleInput?.value || "Jollibee Lunch";
    const amount = expenseAmountInput?.value || "150.00";
    
    if (splitExpenseTitle) {
      splitExpenseTitle.textContent = title;
    }
    
    if (splitTotalAmount) {
      splitTotalAmount.textContent = `₱ ${parseFloat(amount).toFixed(2)}`;
    }
    
    // Reset to equal split mode
    const equalOption = document.querySelector('.split-option[data-split="equal"]');
    if (equalOption) {
      splitOptions.forEach((opt) => opt.classList.remove("active"));
      equalOption.classList.add("active");
      switchSplitMode("equal");
    }
    
    calculateEqualSplit(parseFloat(amount) || 150);
    showScreen("split-expense-screen");
  });
}

if (splitExpenseConfirm) {
  splitExpenseConfirm.addEventListener("click", () => {
    historyStack.length = 0;
    historyStack.push("overview-screen");
    showScreen("details-screen", { pushHistory: false });
  });
}

// Payer card selection
payerCards.forEach((card) => {
  card.addEventListener("click", () => {
    payerCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
  });
});

// Split option selection
splitOptions.forEach((option) => {
  option.addEventListener("click", () => {
    splitOptions.forEach((opt) => opt.classList.remove("active"));
    option.classList.add("active");
    
    const splitType = option.dataset.split;
    switchSplitMode(splitType);
    
    if (splitType === "equal") {
      const amount = parseFloat(expenseAmountInput?.value || 150);
      calculateEqualSplit(amount);
    } else if (splitType === "percent") {
      initializePercentSplit();
    } else if (splitType === "custom") {
      initializeCustomSplit();
    }
  });
});

// Switch between split modes
function switchSplitMode(mode) {
  const equalWrappers = document.querySelectorAll(".split-input-wrapper.equal-mode");
  const percentWrappers = document.querySelectorAll(".split-input-wrapper.percent-mode");
  const customWrappers = document.querySelectorAll(".split-input-wrapper.custom-mode");
  const splitSummary = document.getElementById("split-summary");
  
  equalWrappers.forEach((w) => (w.style.display = mode === "equal" ? "flex" : "none"));
  percentWrappers.forEach((w) => (w.style.display = mode === "percent" ? "flex" : "none"));
  customWrappers.forEach((w) => (w.style.display = mode === "custom" ? "flex" : "none"));
  
  if (splitSummary) {
    splitSummary.style.display = mode !== "equal" ? "block" : "none";
  }
}

// Calculate equal split
function calculateEqualSplit(totalAmount) {
  const memberCount = memberAmounts.length;
  const perPerson = totalAmount / memberCount;
  
  memberAmounts.forEach((element) => {
    element.textContent = `₱ ${perPerson.toFixed(2)}`;
  });
  
  updateSplitSummary();
}

// Initialize percent split
function initializePercentSplit() {
  const totalAmount = parseFloat(expenseAmountInput?.value || 150);
  const memberCount = memberAmounts.length;
  const equalPercent = (100 / memberCount).toFixed(2);
  
  const percentInputs = document.querySelectorAll(".percent-input");
  percentInputs.forEach((input) => {
    input.value = equalPercent;
    input.addEventListener("input", calculatePercentSplit);
  });
  
  calculatePercentSplit();
}

// Calculate percent split
function calculatePercentSplit() {
  const totalAmount = parseFloat(expenseAmountInput?.value || 150);
  const percentInputs = document.querySelectorAll(".percent-input");
  let totalPercent = 0;
  
  percentInputs.forEach((input) => {
    const percent = parseFloat(input.value) || 0;
    totalPercent += percent;
    
    const member = input.dataset.member;
    const amount = (totalAmount * percent) / 100;
    const amountElement = document.querySelector(
      `.member-amount[data-member="${member}"]`
    );
    if (amountElement) {
      amountElement.textContent = `₱ ${amount.toFixed(2)}`;
    }
  });
  
  updateSplitSummary(totalPercent);
}

// Initialize custom split
function initializeCustomSplit() {
  const totalAmount = parseFloat(expenseAmountInput?.value || 150);
  const memberCount = memberAmounts.length;
  const equalAmount = (totalAmount / memberCount).toFixed(2);
  
  const customInputs = document.querySelectorAll(".custom-amount-input");
  customInputs.forEach((input) => {
    input.value = equalAmount;
    input.addEventListener("input", calculateCustomSplit);
  });
  
  calculateCustomSplit();
}

// Calculate custom split
function calculateCustomSplit() {
  const totalAmount = parseFloat(expenseAmountInput?.value || 150);
  const customInputs = document.querySelectorAll(".custom-amount-input");
  let totalCustom = 0;
  
  customInputs.forEach((input) => {
    const amount = parseFloat(input.value) || 0;
    totalCustom += amount;
    
    const member = input.dataset.member;
    const amountElement = document.querySelector(
      `.member-amount[data-member="${member}"]`
    );
    if (amountElement) {
      amountElement.textContent = `₱ ${amount.toFixed(2)}`;
    }
  });
  
  updateSplitSummary(null, totalCustom, totalAmount);
}

// Update split summary
function updateSplitSummary(totalPercent = null, totalCustom = null, totalAmount = null) {
  const splitSummary = document.getElementById("split-summary");
  const calculatedTotal = document.getElementById("split-calculated-total");
  const remainingLabel = document.getElementById("split-remaining-label");
  
  if (!splitSummary || !calculatedTotal || !remainingLabel) return;
  
  const expenseTotal = totalAmount || parseFloat(expenseAmountInput?.value || 150);
  let calculated = 0;
  let remaining = 0;
  
  if (totalPercent !== null) {
    // Percent mode
    const percentAmount = (expenseTotal * totalPercent) / 100;
    calculated = percentAmount;
    remaining = expenseTotal - percentAmount;
    
    if (totalPercent === 100) {
      remainingLabel.textContent = "Perfect! 100% allocated";
      remainingLabel.className = "split-remaining-label valid";
    } else if (totalPercent > 100) {
      remainingLabel.textContent = `Over by ₱${Math.abs(remaining).toFixed(2)}`;
      remainingLabel.className = "split-remaining-label invalid";
    } else {
      remainingLabel.textContent = `Remaining: ₱${remaining.toFixed(2)} (${(100 - totalPercent).toFixed(2)}%)`;
      remainingLabel.className = "split-remaining-label warning";
    }
  } else if (totalCustom !== null) {
    // Custom mode
    calculated = totalCustom;
    remaining = expenseTotal - totalCustom;
    
    if (Math.abs(remaining) < 0.01) {
      remainingLabel.textContent = "Perfect! Amount fully allocated";
      remainingLabel.className = "split-remaining-label valid";
    } else if (remaining < 0) {
      remainingLabel.textContent = `Over by ₱${Math.abs(remaining).toFixed(2)}`;
      remainingLabel.className = "split-remaining-label invalid";
    } else {
      remainingLabel.textContent = `Remaining: ₱${remaining.toFixed(2)}`;
      remainingLabel.className = "split-remaining-label warning";
    }
  }
  
  calculatedTotal.textContent = `₱ ${calculated.toFixed(2)}`;
}

// Update split when amount changes
if (expenseAmountInput) {
  expenseAmountInput.addEventListener("input", () => {
    const amount = parseFloat(expenseAmountInput.value) || 0;
    if (splitTotalAmount) {
      splitTotalAmount.textContent = `₱ ${amount.toFixed(2)}`;
    }
    
    // Update based on active split mode
    const activeSplit = document.querySelector(".split-option.active");
    const splitType = activeSplit?.dataset.split;
    
    if (splitType === "equal") {
      calculateEqualSplit(amount);
    } else if (splitType === "percent") {
      calculatePercentSplit();
    } else if (splitType === "custom") {
      calculateCustomSplit();
    }
  });
}

// Settle Up Flow
const settleButtons = document.querySelectorAll(".settle-button");
const settleAmountInput = document.getElementById("settle-amount");
const settleContinue = document.querySelector("[data-action='settle-up-continue']");
const settleSubmit = document.querySelector("[data-action='settle-up-submit']");
const settleSubmitBtn = document.getElementById("settle-up-submit-btn");
const settleRecipientAvatar = document.getElementById("settle-recipient-avatar");
const settleRecipientName = document.getElementById("settle-recipient-name");
const settleRecipientPhone = document.getElementById("settle-recipient-phone");
const settleConfirmAvatar = document.getElementById("settle-confirm-avatar");
const settleConfirmName = document.getElementById("settle-confirm-name");
const settleConfirmPhone = document.getElementById("settle-confirm-phone");
const settleConfirmRecipientName = document.getElementById("settle-confirm-recipient-name");
const settleConfirmInitial = document.getElementById("settle-confirm-initial");
const settleConfirmAmount = document.getElementById("settle-confirm-amount");
const settleConfirmTotal = document.getElementById("settle-confirm-total");

// Store settle-up data
let settleUpData = {
  amount: "200.00",
  payerName: "Juan Cruz",
  payerPhone: "0927 103 5498",
  payerInitial: "J",
};

settleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    settleUpData.amount = button.dataset.settleAmount || "200.00";
    settleUpData.payerName = button.dataset.settlePayer || "Juan Cruz";
    settleUpData.payerPhone = button.dataset.settlePayerPhone || "0927 103 5498";
    settleUpData.payerInitial = button.dataset.settlePayerInitial || "J";
    
    // Extract first name from full name
    const firstName = settleUpData.payerName.split(" ")[0];
    
    // Populate settle-up screen
    if (settleAmountInput) {
      settleAmountInput.value = settleUpData.amount;
    }
    if (settleRecipientAvatar) {
      settleRecipientAvatar.textContent = settleUpData.payerInitial;
    }
    if (settleRecipientName) {
      settleRecipientName.textContent = firstName;
    }
    if (settleRecipientPhone) {
      settleRecipientPhone.textContent = settleUpData.payerPhone;
    }
    
    // Pre-select the quick amount button
    const quickBtns = document.querySelectorAll("#settle-up-screen .quick-btn");
    quickBtns.forEach((btn) => {
      if (btn.dataset.amount === settleUpData.amount) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
    
    showScreen("settle-up-screen");
  });
});

// Quick amount buttons for settle-up
const settleQuickBtns = document.querySelectorAll("#settle-up-screen .quick-btn");
settleQuickBtns.forEach((button) => {
  button.addEventListener("click", () => {
    settleQuickBtns.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    
    if (settleAmountInput) {
      settleAmountInput.value = button.dataset.amount || "";
    }
  });
});

if (settleContinue) {
  settleContinue.addEventListener("click", () => {
    const amount = parseFloat(settleAmountInput?.value || settleUpData.amount || 0);
    const firstName = settleUpData.payerName.split(" ")[0];
    
    // Populate confirmation screen
    if (settleConfirmAmount) {
      settleConfirmAmount.textContent = amount.toFixed(2);
    }
    if (settleConfirmTotal) {
      settleConfirmTotal.textContent = `₱ ${amount.toFixed(2)}`;
    }
    if (settleConfirmInitial) {
      settleConfirmInitial.textContent = settleUpData.payerInitial;
    }
    if (settleConfirmAvatar) {
      settleConfirmAvatar.textContent = settleUpData.payerInitial;
    }
    if (settleConfirmName) {
      settleConfirmName.textContent = firstName;
    }
    if (settleConfirmPhone) {
      // Format phone number with +63
      const formattedPhone = settleUpData.payerPhone.startsWith("+63")
        ? settleUpData.payerPhone
        : `+63 ${settleUpData.payerPhone.substring(1)}`;
      settleConfirmPhone.textContent = formattedPhone;
    }
    if (settleConfirmRecipientName) {
      // Use full name
      settleConfirmRecipientName.textContent = settleUpData.payerName;
    }
    if (settleSubmitBtn) {
      settleSubmitBtn.textContent = `Send ₱${amount.toFixed(2)}`;
    }
    
    showScreen("settle-up-confirm-screen");
  });
}

if (settleSubmit) {
  settleSubmit.addEventListener("click", () => {
    historyStack.length = 0;
    historyStack.push("overview-screen");
    showScreen("details-screen", { pushHistory: false });
  });
}

// Update settle submit button text when amount changes
if (settleAmountInput) {
  settleAmountInput.addEventListener("input", () => {
    const amount = parseFloat(settleAmountInput.value || 0);
    if (settleSubmitBtn && amount > 0) {
      settleSubmitBtn.textContent = `Send ₱${amount.toFixed(2)}`;
    }
  });
}

// Create Group Flow
const createGroupCTA = document.getElementById("create-group-cta");
const groupTypeCards = document.querySelectorAll(".group-type-card");
const groupTypeNext = document.querySelector(
  "[data-action='create-group-type-next']"
);
const groupDetailsNext = document.querySelector(
  "[data-action='create-group-details-next']"
);
const addMemberBtn = document.getElementById("add-member-btn");
const createGroupConfirm = document.querySelector(
  "[data-action='create-group-confirm']"
);
const memberNameInput = document.getElementById("member-name");
const memberNumberInput = document.getElementById("member-number");
const membersList = document.getElementById("members-list");
const membersCountLabel = document.getElementById("members-count-label");

// Store create group data
let createGroupData = {
  type: "long-term",
  icon: null,
  name: "",
  purpose: "",
  members: [
    {
      name: "You",
      number: "0917 456 7821",
      initial: "Y",
    },
  ],
};

// Initialize create group flow
if (createGroupCTA) {
  createGroupCTA.addEventListener("click", () => {
    // Reset data
    createGroupData = {
      type: "long-term",
      icon: null,
      name: "",
      purpose: "",
      members: [
        {
          name: "You",
          number: "0917 456 7821",
          initial: "Y",
        },
      ],
    };
    
    // Reset UI
    groupTypeCards.forEach((card) => {
      if (card.dataset.type === "long-term") {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });
    
    showScreen("create-group-type-screen");
  });
}

// Group type selection
groupTypeCards.forEach((card) => {
  card.addEventListener("click", () => {
    groupTypeCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    createGroupData.type = card.dataset.type;
  });
});

// Navigate from type selection to details
if (groupTypeNext) {
  groupTypeNext.addEventListener("click", () => {
    showScreen("create-group-details-screen");
  });
}

// Navigate from details to members
if (groupDetailsNext) {
  groupDetailsNext.addEventListener("click", () => {
    createGroupData.name = document.getElementById("group-name")?.value || "";
    createGroupData.purpose =
      document.getElementById("group-purpose")?.value || "";
    showScreen("create-group-members-screen");
    updateMembersList();
  });
}

// Add member functionality
if (addMemberBtn) {
  addMemberBtn.addEventListener("click", () => {
    const name = memberNameInput?.value.trim() || "";
    const number = memberNumberInput?.value.trim() || "";

    if (!name || !number) {
      alert("Please enter both name and number");
      return;
    }

    // Extract initial from name
    const initial = name.charAt(0).toUpperCase();

    // Add member to data
    createGroupData.members.push({
      name,
      number,
      initial,
    });

    // Clear inputs
    if (memberNameInput) memberNameInput.value = "";
    if (memberNumberInput) memberNumberInput.value = "";

    // Update UI
    updateMembersList();
  });
}

// Update members list display
function updateMembersList() {
  if (!membersList || !membersCountLabel) return;

  const count = createGroupData.members.length;
  membersCountLabel.textContent = `Members (${count})`;

  membersList.innerHTML = createGroupData.members
    .map(
      (member) => `
    <div class="member-card">
      <div class="avatar">${member.initial}</div>
      <div>
        <p class="name">${member.name}</p>
        <p class="number">${member.number}</p>
      </div>
    </div>
  `
    )
    .join("");
}

// Confirm group creation
if (createGroupConfirm) {
  createGroupConfirm.addEventListener("click", () => {
    // Reset history and return to overview
    historyStack.length = 0;
    historyStack.push("overview-screen");
    showScreen("overview-screen", { pushHistory: false });
    
    // In a real app, you would save the group data here
    console.log("Group created:", createGroupData);
  });
}

backButton.addEventListener("click", () => {
  if (!historyStack.length) return;
  const previousScreen = historyStack.pop();
  showScreen(previousScreen, { pushHistory: false });
});

// Initialize view
showScreen("overview-screen", { pushHistory: false, resetHistory: true });

