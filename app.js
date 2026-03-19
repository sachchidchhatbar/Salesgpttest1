const DEFAULT_PROMPT =
  "Find SaaS companies based in the US with their founders' email addresses, and create a 4-email campaign for them promoting my sales consulting services. Make a hyper-personalised first email for all the founders you come across.";

const companies = [
  ["Aperture Software", "Software Development", "Aperture Software is a US-based software development company focused on workflow tools.", "1-10 employees", "Private", "San Francisco, CA", "United States", "aperturesoftware.com", "$500K-$1.5M", "7", "Enrich", "High", "View"],
  ["Catalyst Tech", "Software Development", "A US-based software development company serving modern B2B operations teams.", "1-10 employees", "Partnership", "Boston, MA", "United States", "catalysttech.com", "$5-10 million", "8", "Enrich", "Medium", "View"],
  ["Celerity Software", "Software Development", "Private software development company specializing in internal business systems.", "1-10 employees", "Private", "Austin, Texas", "United States", "celeritysoftware.io", "$500K-$5M", "20", "Enrich", "High", "View"],
  ["Devsphere", "Software Development", "A software development company providing cloud and product engineering services.", "1-10 employees", "Private", "Seattle, WA", "United States", "devsphere.com", "$5-20 million", "10", "Enrich", "Medium", "View"],
  ["Eclipsedev", "Software Development", "A software development company that provides custom engineering for SaaS teams.", "1-10 employees", "Private", "Boston, MA", "United States", "eclipsedev.com", "$500K-$1M", "10", "Enrich", "High", "View"],
  ["Luminari Labs", "Software Development", "Private startup focused on AI-powered software for enterprise productivity.", "1-10 employees", "Private", "New York City, NY", "United States", "luminarilabs.com", "$1M-10M", "30", "Enrich", "High", "View"],
  ["Lumina Technologies", "Software Development", "Private software development company specializing in product delivery systems.", "1-10 employees", "Private", "Chicago, Illinois", "United States", "luminatech.com", "$1M-10M", "35", "Enrich", "Medium", "View"],
  ["Luminate Labs", "Software Development", "Luminate Labs is a software development company building SaaS infrastructure tools.", "1-10 employees", "Private", "San Francisco, CA", "United States", "luminatelabs.com", "$500K-$5M", "8", "Enrich", "High", "View"],
  ["Nexatech", "Software Development", "Private software company specializing in revenue workflow automation.", "1-10 employees", "Private", "Seattle, WA", "United States", "nexatech.com", "$1M-10M", "35", "Enrich", "High", "View"],
  ["Nexgendev", "Software Development", "A software development company that provides modern business applications.", "1-10 employees", "Private", "Seattle, WA", "United States", "nexgendev.com", "$1M-$5M", "7", "Enrich", "Medium", "View"],
  ["Pulsecode", "Software Development", "A US-based software development company serving scaling B2B SaaS firms.", "1-10 employees", "Private", "Austin, Texas", "United States", "pulsecode.com", "$5-10 million", "9", "Enrich", "High", "View"],
  ["Securenet", "Data Security Software", "Mid-sized company offering IT security solutions and SaaS monitoring workflows.", "1-10 employees", "Private", "Boston, MA", "United States", "securenetsolutions.com", "$1M-$3M", "9", "Enrich", "Medium", "View"],
  ["Softgenie", "Software Development", "A software development company specializing in digital workflow modernization.", "1-10 employees", "Private", "Los Angeles, CA", "United States", "softgenie.com", "$1-5 million", "5", "Enrich", "Medium", "View"],
  ["Sharp Electronics", "Embedded Software", "Sharp electronics is a technology-driven company with software-led business lines.", "11-50 employees", "Self Owned", "Montvale, NJ", "United States", "N/A", "$1B+", "150,000", "Enrich", "Low", "View"],
  ["DeepLearning.AI", "Software Development", "DeepLearning.AI is making AI education and tooling accessible for modern teams.", "11-50 employees", "Private", "Mountain View, CA", "United States", "deeplearning.ai", "<$50M", "50", "Enrich", "High", "View"],
  ["Laravel", "Software Development", "Laravel is a web application framework with a large developer ecosystem.", "11-50 employees", "Private", "Benton, Arkansas", "United States", "laravel.com", "<$50M", "50", "Enrich", "Medium", "View"],
  ["Rarible", "Software Development", "Rarible offers infrastructure for creators and digital asset experiences.", "11-50 employees", "Private", "New York, NY", "United States", "rarible.com", "$500M+", "50", "Enrich", "Low", "View"],
  ["FlowPilot", "Software Development", "FlowPilot helps operations teams automate approvals and internal workflows.", "11-50 employees", "Private", "Denver, CO", "United States", "flowpilot.io", "$10M-$20M", "42", "Enrich", "High", "View"],
  ["ReplySprint", "Sales Software", "ReplySprint provides AI-driven lead response and qualification workflows.", "11-50 employees", "Private", "Miami, FL", "United States", "replysprint.com", "$5M-$10M", "38", "Enrich", "High", "View"],
  ["QuotaForge", "Revenue Software", "QuotaForge builds tools for sales planning, forecasting, and pipeline discipline.", "11-50 employees", "Private", "Austin, TX", "United States", "quotaforge.com", "$10M-$25M", "46", "Enrich", "High", "View"],
  ["SupportLoop", "Customer Support Software", "SupportLoop offers AI-guided support operations and routing for SaaS teams.", "11-50 employees", "Private", "Chicago, IL", "United States", "supportloop.ai", "$5M-$10M", "29", "Enrich", "Medium", "View"],
  ["RevStack", "Revenue Operations Software", "RevStack unifies revenue workflows for pipeline, process, and reporting teams.", "11-50 employees", "Private", "New York, NY", "United States", "revstack.com", "$10M-$20M", "33", "Enrich", "High", "View"],
  ["ClinicCloud", "Healthcare Software", "ClinicCloud automates practice operations and patient communication workflows.", "11-50 employees", "Private", "Phoenix, AZ", "United States", "cliniccloud.io", "$5M-$10M", "22", "Enrich", "Medium", "View"],
  ["NorthstarOS", "Operations Software", "NorthstarOS builds workflow visibility and handoff tools for service businesses.", "11-50 employees", "Private", "Atlanta, GA", "United States", "northstaros.com", "$10M-$15M", "26", "Enrich", "High", "View"]
];

const people = [
  ["Mia Thompson", "Aperture Software", "Founder & CEO", "San Francisco, USA", "1-10 employees", "mia@aperturesoftware.com", "linkedin.com/in/miathompson", "X, LinkedIn", "Leads product vision and GTM narrative", "Outbound strategy, SaaS sales", "HubSpot, Apollo"],
  ["Elena Park", "Aperture Software", "VP of Sales", "San Francisco, USA", "1-10 employees", "elena@aperturesoftware.com", "linkedin.com/in/elenapark", "LinkedIn", "Builds outbound pipeline motion", "Sales leadership, enablement", "Apollo, HubSpot"],
  ["Noah Patel", "Catalyst Tech", "Co-Founder", "Boston, USA", "1-10 employees", "noah@catalysttech.com", "linkedin.com/in/noahpatel", "LinkedIn", "Focused on revops transformation", "RevOps, pipeline design", "Salesforce, Clay"],
  ["Marcus Hale", "Catalyst Tech", "Head of Growth", "Boston, USA", "1-10 employees", "marcus@catalysttech.com", "linkedin.com/in/marcushale", "LinkedIn", "Runs growth experiments and funnel design", "Growth, PLG", "Mixpanel, HubSpot"],
  ["Ava Reed", "Celerity Software", "Founder", "Austin, USA", "1-10 employees", "ava@celeritysoftware.io", "linkedin.com/in/avareed", "LinkedIn, GitHub", "Writes about go-to-market systems", "Demand gen, sales ops", "HubSpot, Notion"],
  ["Jon Carter", "Devsphere", "Founder", "Seattle, USA", "1-10 employees", "jon@devsphere.com", "linkedin.com/in/joncarter", "LinkedIn", "Founder-led enterprise deals", "Founder sales, partnerships", "Apollo, Notion"],
  ["Sophia Kim", "Luminari Labs", "Founder & CEO", "New York, USA", "1-10 employees", "sophia@luminarilabs.com", "linkedin.com/in/sophiakim", "X, LinkedIn", "Active on AI workflow topics", "AI GTM, B2B sales", "OpenAI, HubSpot"],
  ["Daniel Brooks", "RevStack", "Founder", "New York, USA", "11-50 employees", "daniel@revstack.com", "linkedin.com/in/danielbrooks", "LinkedIn", "Owns revenue workflow messaging", "RevOps, SaaS growth", "Salesforce, Gong"],
  ["Priya Shah", "RevStack", "VP Revenue Operations", "New York, USA", "11-50 employees", "priya@revstack.com", "linkedin.com/in/priyashah", "LinkedIn", "Owns forecasting and pipeline hygiene", "RevOps, forecasting", "Salesforce, Gong"],
  ["Clara Benson", "FlowPilot", "Founder", "Denver, USA", "11-50 employees", "clara@flowpilot.io", "linkedin.com/in/clarabenson", "LinkedIn", "Founder-led operations software growth", "Workflow sales, SaaS GTM", "HubSpot, Clay"],
  ["Theo Martinez", "ReplySprint", "CEO", "Miami, USA", "11-50 employees", "theo@replysprint.com", "linkedin.com/in/theomartinez", "LinkedIn", "Leads AI response automation positioning", "Lead gen, SaaS sales", "Apollo, HubSpot"],
  ["Rachel Wong", "QuotaForge", "Founder", "Austin, USA", "11-50 employees", "rachel@quotaforge.com", "linkedin.com/in/rachelwong", "LinkedIn", "Owns forecasting and pipeline discipline narrative", "Forecasting, sales execution", "Salesforce, Gong"]
];

const emmaScreen = document.getElementById("emmaScreen");
const alexScreen = document.getElementById("alexScreen");
const jimScreen = document.getElementById("jimScreen");
const mayaScreen = document.getElementById("mayaScreen");

const emmaThread = document.getElementById("emmaThread");
const alexThread = document.getElementById("alexThread");
const jimThread = document.getElementById("jimThread");
const mayaContent = document.getElementById("mayaContent");

const promptField = document.getElementById("prompt");
const alexPrompt = document.getElementById("alexPrompt");
const jimPrompt = document.getElementById("jimPrompt");

const runSimulationButton = document.getElementById("runSimulation");
const alexSendButton = document.getElementById("alexSendButton");
const jimSendButton = document.getElementById("jimSendButton");

const companyTable = document.getElementById("companyTable");
const peopleTable = document.getElementById("peopleTable");
const selectAllCompanies = document.getElementById("selectAllCompanies");
const selectAllPeople = document.getElementById("selectAllPeople");

const alexLayout = document.getElementById("alexLayout");
const jimLayout = document.getElementById("jimLayout");
const closeChatButton = document.getElementById("closeChat");
const expandChatButton = document.getElementById("expandChat");
const jimCloseChatButton = document.getElementById("jimCloseChat");
const jimExpandChatButton = document.getElementById("jimExpandChat");
const openChatButton = document.getElementById("openChatButton");
const closedActionsButton = document.getElementById("closedActionsButton");
const generationOverlay = document.getElementById("generationOverlay");
const goBackButton = document.getElementById("goBackButton");
const goForwardButton = document.getElementById("goForwardButton");

const workflowSteps = ["emma-compose", "alex-open", "jim-open", "maya-processing", "maya-draft", "alex-collapsed", "jim-collapsed"];

let workflowIndex = 0;
let currentPromptText = DEFAULT_PROMPT;
let selectedCompanies = [];
let selectedPeople = [];
let lastExpandedSplitStep = 1;
let jimChatMode = "intro";

function setScreen(name) {
  emmaScreen.classList.toggle("active", name === "emma");
  alexScreen.classList.toggle("active", name === "alex");
  jimScreen.classList.toggle("active", name === "jim");
  mayaScreen.classList.toggle("active", name === "maya");
}

function showOverlay(show) {
  generationOverlay.classList.toggle("hidden", !show);
}

function sizePill(value) {
  return `<span class="pill ${value.startsWith("1-10") ? "blue" : "teal"}">${value}</span>`;
}

function renderCompanies() {
  companyTable.innerHTML = companies
    .map(
      ([name, industry, description, size, type, location, country, domain, revenue, employees, events, intent, linkedin], index) => `
        <tr>
          <td class="checkbox-cell">
            <input class="company-checkbox row-checkbox" type="checkbox" aria-label="Select ${name}" />
            <span class="row-number">${index + 1}</span>
          </td>
          <td><a href="#" class="name-link">${name}</a></td>
          <td>${industry}</td>
          <td class="description-cell">${description}</td>
          <td>${sizePill(size)}</td>
          <td>${type}</td>
          <td>${location}</td>
          <td>${country}</td>
          <td><span class="mini-link">${domain}</span></td>
          <td>${revenue}</td>
          <td>${employees}</td>
          <td class="events-cell"><span class="enrich-link">${events}</span><span>↗</span></td>
          <td>${intent}</td>
          <td class="linkedin-cell"><span>${linkedin}</span><span>↗</span></td>
        </tr>
      `
    )
    .join("");
}

function getSelectedCompanyNames() {
  return Array.from(document.querySelectorAll(".company-checkbox:checked"))
    .map((checkbox) => checkbox.closest("tr")?.children[1]?.textContent?.trim())
    .filter(Boolean);
}

function getFilteredPeople() {
  if (selectedCompanies.length === 0) {
    return [];
  }
  return people.filter((person) => selectedCompanies.includes(person[1]));
}

function renderPeople() {
  const filtered = getFilteredPeople();
  peopleTable.innerHTML = filtered
    .map(
      ([name, companyName, jobTitle, location, size, workEmail, linkedinUrl, socialProfiles, highlights, skills, technologies], index) => `
        <tr>
          <td class="checkbox-cell">
            <input class="people-checkbox row-checkbox" type="checkbox" aria-label="Select ${name}" />
            <span class="row-number">${index + 1}</span>
          </td>
          <td>${name}</td>
          <td>${companyName}</td>
          <td>${jobTitle}</td>
          <td>${location}</td>
          <td>${size}</td>
          <td>${workEmail}</td>
          <td>${linkedinUrl}</td>
          <td>${socialProfiles}</td>
          <td>${highlights}</td>
          <td>${skills}</td>
          <td>${technologies}</td>
        </tr>
      `
    )
    .join("");
}

function getSelectedPeopleNames() {
  return Array.from(document.querySelectorAll(".people-checkbox:checked"))
    .map((checkbox) => checkbox.closest("tr")?.children[1]?.textContent?.trim())
    .filter(Boolean);
}

function renderEmmaCompose() {
  emmaThread.innerHTML = `<div class="empty-state"></div>`;
  promptField.value = "";
}

function renderAlexChat() {
  alexThread.innerHTML = `
    <article class="user-bubble">${currentPromptText}</article>
    <div class="user-meta">04:16 pm</div>
    <section class="assistant-message">
      <p><strong>I've analysed your request and opened Alex.</strong></p>
      <p>I found a set of US-based SaaS companies that match your criteria. Select the companies you want to target, then move to the next step to review decision makers.</p>
    </section>
  `;
  alexPrompt.value = "";
}

function renderJimChat() {
  const selectedCompanyText = selectedCompanies.join(", ");

  if (jimChatMode === "intro") {
    jimThread.innerHTML = `
      <section class="assistant-message">
        <p><strong>I've analysed the selected companies and opened Jim.</strong></p>
        <p>I'm showing decision makers associated only with these companies: <span class="assistant-note">${selectedCompanyText}</span>.</p>
        <p>Select the contacts you want to target and I'll prepare the next step.</p>
      </section>
    `;
    jimPrompt.value = "";
    return;
  }

  if (jimChatMode === "ask-email") {
    jimThread.innerHTML = `
      <section class="assistant-message">
        <p><strong>I've finished analysing the selected contacts.</strong></p>
        <p>Should I draft personalised emails for these contacts?</p>
        <p class="assistant-note">${selectedPeople.join(", ")}</p>
        <p class="assistant-note">Reply with <strong>Yes</strong> or <strong>No</strong>.</p>
      </section>
    `;
    jimPrompt.value = "";
    jimPrompt.focus();
    return;
  }

  if (jimChatMode === "invalid") {
    jimThread.innerHTML = `
      <section class="assistant-message">
        <p><strong>I've finished analysing the selected contacts.</strong></p>
        <p>Should I draft personalised emails for these contacts?</p>
        <p class="assistant-note">${selectedPeople.join(", ")}</p>
      </section>
      <article class="user-bubble">${jimPrompt.dataset.lastReply || ""}</article>
      <div class="user-meta">04:20 pm</div>
      <section class="assistant-message">
        <p>I'm waiting for a clear instruction before executing the next step.</p>
        <p class="assistant-note">Please reply with <strong>Yes</strong> or <strong>No</strong>.</p>
      </section>
    `;
    jimPrompt.value = "";
    jimPrompt.focus();
    return;
  }

  if (jimChatMode === "approved") {
    jimThread.innerHTML = `
      <section class="assistant-message">
        <p><strong>I've finished analysing the selected contacts.</strong></p>
        <p>Should I draft personalised emails for these contacts?</p>
        <p class="assistant-note">${selectedPeople.join(", ")}</p>
      </section>
      <article class="user-bubble">Yes</article>
      <div class="user-meta">04:20 pm</div>
      <div class="processing-row"><span class="spark">✦</span><span>Emma is processing your approval and executing the content generation workflow...</span></div>
      <section class="assistant-message">
        <p><strong>Execution confirmed.</strong></p>
        <p>I'm now preparing a personalised cadence for the selected contacts and routing the drafting step to Maya.</p>
      </section>
    `;
    jimPrompt.value = "";
    return;
  }

  if (jimChatMode === "declined") {
    jimThread.innerHTML = `
      <section class="assistant-message">
        <p><strong>I've finished analysing the selected contacts.</strong></p>
        <p>Should I draft personalised emails for these contacts?</p>
        <p class="assistant-note">${selectedPeople.join(", ")}</p>
      </section>
      <article class="user-bubble">No</article>
      <div class="user-meta">04:20 pm</div>
      <section class="assistant-message">
        <p>Understood. I won't execute the drafting step yet.</p>
        <p class="assistant-note">You can keep reviewing the people list or select a different set of contacts.</p>
      </section>
    `;
    jimPrompt.value = "";
  }
}

function renderMayaDraft() {
  mayaContent.innerHTML = `
    <h4>Email 1</h4>
    <p><strong>Subject:</strong> Boost Your SaaS Sales Today<br><strong>Preheader:</strong> Struggling to hit your targets? Let's chat.</p>
    <p><strong>Body:</strong><br>Hitting sales targets in the SaaS world can feel like an uphill battle. If your team is facing challenges in converting leads or retaining customers, you're not alone. Many SaaS founders experience this, and that's where I come in.</p>
    <p>I specialize in helping SaaS companies refine their sales strategies. By focusing on tailored outreach and effective follow-ups, I can help you increase your conversion rates. Imagine transforming your sales process into a well-oiled machine.</p>
    <p>Are you open to a quick chat? I'd love to share some insights that could make a real difference for your business.<br><strong>CTA:</strong> [Book a Demo]</p>
    <hr>
    <h4>Email 2</h4>
    <p><strong>Subject:</strong> Unlock Your Sales Potential<br><strong>Preheader:</strong> Let's turn your leads into loyal customers.</p>
    <p><strong>Body:</strong><br>Many SaaS companies struggle with turning initial interest into long-term clients. If your sales cycle feels too long or your churn rates are high, it's time to rethink your approach.</p>
    <p>I've worked with SaaS founders like you, helping them identify gaps in their sales processes and implement strategies that work. Together, we can craft a sales plan that not only attracts leads but also nurtures them into committed customers.</p>
  `;
}

function setChatCollapsed(collapsed) {
  if (alexScreen.classList.contains("active")) {
    alexLayout.classList.toggle("chat-collapsed", collapsed);
  }
  if (jimScreen.classList.contains("active")) {
    jimLayout.classList.toggle("chat-collapsed", collapsed);
  }
  openChatButton.classList.toggle("hidden", !collapsed);
  closedActionsButton.classList.toggle("hidden", !collapsed);
}

function collapseCurrentSplitScreen() {
  if (workflowSteps[workflowIndex] === "alex-open") {
    lastExpandedSplitStep = workflowIndex;
    applyWorkflowStep(5);
    return;
  }
  if (workflowSteps[workflowIndex] === "jim-open") {
    lastExpandedSplitStep = workflowIndex;
    applyWorkflowStep(6);
  }
}

function reopenCurrentSplitScreen() {
  if (workflowSteps[workflowIndex] === "alex-collapsed" || workflowSteps[workflowIndex] === "jim-collapsed") {
    applyWorkflowStep(lastExpandedSplitStep);
  }
}

function syncNavButtons() {
  goBackButton.disabled = workflowIndex === 0;
  goForwardButton.disabled =
    workflowSteps[workflowIndex] === "emma-compose" ||
    workflowSteps[workflowIndex] === "jim-open" ||
    workflowSteps[workflowIndex] === "maya-processing" ||
    workflowSteps[workflowIndex] === "maya-draft" ||
    (workflowSteps[workflowIndex] === "alex-open" && selectedCompanies.length === 0);
}

function applyWorkflowStep(index) {
  workflowIndex = Math.max(0, Math.min(index, workflowSteps.length - 1));
  showOverlay(false);

  if (workflowSteps[workflowIndex] === "emma-compose") {
    setScreen("emma");
    setChatCollapsed(false);
    renderEmmaCompose();
  }

  if (workflowSteps[workflowIndex] === "alex-open") {
    setScreen("alex");
    setChatCollapsed(false);
    renderAlexChat();
  }

  if (workflowSteps[workflowIndex] === "jim-open") {
    setScreen("jim");
    setChatCollapsed(false);
    renderPeople();
    renderJimChat();
  }

  if (workflowSteps[workflowIndex] === "maya-processing") {
    showOverlay(true);
  }

  if (workflowSteps[workflowIndex] === "maya-draft") {
    setScreen("maya");
    renderMayaDraft();
  }

  if (workflowSteps[workflowIndex] === "alex-collapsed") {
    setScreen("alex");
    setChatCollapsed(true);
    renderAlexChat();
  }

  if (workflowSteps[workflowIndex] === "jim-collapsed") {
    setScreen("jim");
    setChatCollapsed(true);
    renderPeople();
    renderJimChat();
  }

  syncNavButtons();
}

function runSimulation() {
  currentPromptText = promptField.value.trim() || DEFAULT_PROMPT;
  promptField.value = "";
  applyWorkflowStep(1);
}

function advanceToJim() {
  selectedCompanies = getSelectedCompanyNames();
  if (selectedCompanies.length === 0) {
    return;
  }
  selectedPeople = [];
  jimChatMode = "intro";
  applyWorkflowStep(2);
}

function handlePeopleSelection() {
  selectedPeople = getSelectedPeopleNames();
  if (selectedPeople.length === 0) {
    jimChatMode = "intro";
    renderJimChat();
    return;
  }

  if (workflowSteps[workflowIndex] === "jim-collapsed") {
    applyWorkflowStep(2);
  } else {
    setChatCollapsed(false);
  }

  jimChatMode = "ask-email";
  renderJimChat();
}

function handleJimDecision() {
  const decision = jimPrompt.value.trim().toLowerCase();
  jimPrompt.dataset.lastReply = jimPrompt.value.trim();

  if (jimChatMode !== "ask-email" && jimChatMode !== "invalid") {
    jimPrompt.value = "";
    return;
  }

  if (decision === "yes") {
    jimChatMode = "approved";
    renderJimChat();
    window.setTimeout(() => {
      applyWorkflowStep(3);
      window.setTimeout(() => applyWorkflowStep(4), 1500);
    }, 300);
    return;
  }

  if (decision === "no") {
    jimChatMode = "declined";
    renderJimChat();
    return;
  }

  jimChatMode = "invalid";
  renderJimChat();
}

renderCompanies();
renderPeople();
applyWorkflowStep(0);

runSimulationButton.addEventListener("click", runSimulation);
alexSendButton.addEventListener("click", () => {
  alexPrompt.value = "";
});
jimSendButton.addEventListener("click", handleJimDecision);

promptField.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    runSimulationButton.click();
  }
});

jimPrompt.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    jimSendButton.click();
  }
});

goBackButton.addEventListener("click", () => applyWorkflowStep(workflowIndex - 1));
goForwardButton.addEventListener("click", () => {
  if (workflowSteps[workflowIndex] === "alex-open") {
    advanceToJim();
    return;
  }
  applyWorkflowStep(workflowIndex + 1);
});

closeChatButton.addEventListener("click", collapseCurrentSplitScreen);
jimCloseChatButton.addEventListener("click", collapseCurrentSplitScreen);
expandChatButton.addEventListener("click", () => applyWorkflowStep(1));
jimExpandChatButton.addEventListener("click", () => applyWorkflowStep(2));
openChatButton.addEventListener("click", reopenCurrentSplitScreen);
closedActionsButton.addEventListener("click", reopenCurrentSplitScreen);

selectAllCompanies.addEventListener("change", () => {
  document.querySelectorAll(".company-checkbox").forEach((checkbox) => {
    checkbox.checked = selectAllCompanies.checked;
  });
  selectedCompanies = getSelectedCompanyNames();
  syncNavButtons();
});

selectAllPeople.addEventListener("change", () => {
  document.querySelectorAll(".people-checkbox").forEach((checkbox) => {
    checkbox.checked = selectAllPeople.checked;
  });
  handlePeopleSelection();
});

document.addEventListener("change", (event) => {
  if (event.target instanceof HTMLInputElement && event.target.classList.contains("company-checkbox")) {
    selectedCompanies = getSelectedCompanyNames();
    syncNavButtons();
  }

  if (event.target instanceof HTMLInputElement && event.target.classList.contains("people-checkbox")) {
    handlePeopleSelection();
  }
});
