let selectedCategory = "Arithmetic";
let selectedAnswer = null;
let currentInputMode = "choice";
let authMode = "register";
let memoryTimer = null;

function showAuth(mode) {
  authMode = mode;
  document.getElementById("authPanel").classList.remove("hidden");
  document.getElementById("authTitle").textContent = mode === "register" ? "Create your account" : "Welcome back";
  document.getElementById("registerFields").classList.toggle("hidden", mode === "login");
  document.getElementById("authSwitch").innerHTML = mode === "register" ? `Already have an account? <a onclick="showAuth('login')">Log in</a>` : `New to BrainBoost? <a onclick="showAuth('register')">Create account</a>`;
  document.getElementById("authNotice").textContent = "";
  document.getElementById("authPanel").scrollIntoView({ behavior: "smooth" });
}
function hideAuth() { document.getElementById("authPanel").classList.add("hidden"); }

async function api(url, method = "GET", body = null) {
  const options = { method, headers: { "Content-Type": "application/json" } };
  if (body !== null) options.body = JSON.stringify(body);
  let response;
  try { response = await fetch(url, options); }
  catch (_) { throw new Error("Cannot connect to the website server. Check that Flask is running."); }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status}).`);
  return data;
}

async function submitAuth() {
  const data = { email: document.getElementById("authEmail").value.trim(), password: document.getElementById("authPassword").value };
  if (authMode === "register") data.name = document.getElementById("regName").value.trim();
  try { await api("/" + authMode, "POST", data); location.reload(); }
  catch (error) { document.getElementById("authNotice").textContent = error.message; }
}
function startFromHero() {
  if (!IS_LOGGED_IN) showAuth("register");
  else document.getElementById("appArea").scrollIntoView({ behavior: "smooth" });
}
async function logout() {
  try { await api("/logout", "POST", {}); location.reload(); }
  catch (error) { alert("Logout failed: " + error.message); }
}
function chooseCategory(category) {
  selectedCategory = category;
  document.getElementById("setup").classList.add("hidden");
  document.getElementById("questionArea").classList.remove("hidden");
  document.getElementById("challengeTitle").textContent = category + " challenge";
  loadQuestion();
}

async function loadQuestion() {
  if (memoryTimer) clearInterval(memoryTimer);
  try {
    const difficulty = document.getElementById("difficulty").value;
    const data = await api("/api/question", "POST", { category: selectedCategory, difficulty });
    document.getElementById("qCategory").textContent = selectedCategory;
    document.getElementById("qDifficulty").textContent = difficulty;
    document.getElementById("questionText").textContent = data.question;
    currentInputMode = data.input_mode;
    selectedAnswer = null;
    const area = document.getElementById("answerOptions");
    area.innerHTML = "";
    if (currentInputMode === "text") {
      const sequence = document.createElement("div");
      sequence.id = "memorySequence";
      sequence.className = "memory-sequence";
      sequence.textContent = data.memory_sequence;
      area.appendChild(sequence);
      const timerNote = document.createElement("p");
      timerNote.id = "memoryTimerNote";
      timerNote.className = "muted";
      timerNote.textContent = `Memorize now — hiding in ${data.memory_seconds} seconds...`;
      area.appendChild(timerNote);
      const input = document.createElement("input");
      input.id = "typedAnswer";
      input.placeholder = "Enter the digits in order";
      input.autocomplete = "off";
      input.inputMode = "numeric";
      input.className = "memory-input hidden";
      area.appendChild(input);
      let remaining = data.memory_seconds;
      memoryTimer = setInterval(() => {
        remaining -= 1;
        if (remaining > 0) timerNote.textContent = `Memorize now — hiding in ${remaining} seconds...`;
        else {
          clearInterval(memoryTimer);
          memoryTimer = null;
          sequence.textContent = "Sequence hidden";
          sequence.classList.add("memory-hidden");
          timerNote.textContent = "Now enter the sequence from memory.";
          input.classList.remove("hidden");
          input.focus();
        }
      }, 1000);
    } else {
      data.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "answer-option";
        button.textContent = option;
        button.onclick = () => {
          selectedAnswer = option;
          document.querySelectorAll(".answer-option").forEach(item => item.classList.remove("selected"));
          button.classList.add("selected");
        };
        area.appendChild(button);
      });
    }
    document.getElementById("resultBox").classList.add("hidden");
    document.getElementById("nextQuestion").classList.add("hidden");
    document.getElementById("submitAnswer").classList.remove("hidden");
  } catch (error) { alert(error.message); }
}

async function submitAnswer() {
  const input = document.getElementById("typedAnswer");
  const answer = currentInputMode === "text" ? (input ? input.value : "") : selectedAnswer;
  if (answer === null || String(answer).trim() === "") { alert("Choose or enter an answer first."); return; }
  try {
    if (memoryTimer) { clearInterval(memoryTimer); memoryTimer = null; }
    const data = await api("/api/answer", "POST", { answer });
    const box = document.getElementById("resultBox");
    box.classList.remove("hidden", "wrong");
    if (!data.correct) box.classList.add("wrong");
    box.textContent = (data.correct ? "Correct! " : "Not quite. ") + data.explanation + " Correct answer: " + data.correct_answer + ". " + (data.points ? "+" + data.points + " XP " : "") + (data.new_badges.length ? "🏅 New badge: " + data.new_badges.join(", ") : "");
    document.getElementById("submitAnswer").classList.add("hidden");
    document.getElementById("nextQuestion").classList.remove("hidden");
    await Promise.all([loadDashboard(), loadHistory(), loadLeaderboard()]);
  } catch (error) { alert(error.message); }
}

async function loadDashboard() {
  try {
    const data = await api("/api/dashboard");
    document.getElementById("welcomeName").textContent = data.name;
    document.getElementById("xpValue").textContent = data.xp;
    document.getElementById("levelValue").textContent = data.level;
    document.getElementById("totalValue").textContent = data.total;
    document.getElementById("correctValue").textContent = data.correct;
    document.getElementById("accuracyValue").textContent = data.accuracy + "%";
    document.getElementById("badges").innerHTML = data.badges.length ? data.badges.map(b => '<span class="badge">🏅 ' + escapeHtml(b.badge_code.replaceAll("_", " ")) + '</span>').join("") : '<p class="muted">Complete challenges to earn badges.</p>';
  } catch (error) { console.warn("Dashboard:", error.message); }
}
async function loadLeaderboard() {
  try {
    const data = await api("/api/leaderboard");
    document.getElementById("leaderboard").innerHTML = data.length ? data.map((user, index) => '<div class="leaderboard-row"><span>' + (index + 1) + '. ' + escapeHtml(user.name) + '</span><b>' + user.xp + ' XP</b></div>').join("") : '<p class="muted">Be the first to join!</p>';
  } catch (error) { document.getElementById("leaderboard").textContent = error.message; }
}
async function loadHistory() {
  try {
    const data = await api("/api/history");
    document.getElementById("historyList").innerHTML = data.length ? data.map(item => '<div class="history-row"><span>' + escapeHtml(item.category) + ' · ' + escapeHtml(item.difficulty) + '</span><b class="' + (item.is_correct ? 'correct' : 'incorrect') + '">' + (item.is_correct ? 'Correct' : 'Try again') + '</b><span>+' + item.points + ' XP</span></div>').join("") : '<p class="muted">No attempts yet. Start your first challenge!</p>';
  } catch (error) { document.getElementById("historyList").textContent = error.message; }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
if (IS_LOGGED_IN) { loadDashboard(); loadLeaderboard(); loadHistory(); }
