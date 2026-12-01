const KEY = "briefly-research-briefs-v2";
const starter = [{
  id: "g05",
  group: "G05",
  topic: "Aspect-Based Sentiment Analysis of Student Feedback Using Hybrid NLP Features",
  research: "RQ: Transfer aspect extraction to small anonymized student-feedback annotations",
  metrics: "Primary: Aspect F1; sentiment macro-F1; exact span F1",
  mandatoryTables: "Table 1: dataset statistics; Table 2: all 10 baseline scores; Table 3: proposed vs strongest baseline; Table 4: ablation/slice analysis",
  mandatoryFigures: "Figure 1: pipeline; Figure 2: Aspect-category matrix; span-F1 bar; annotation agreement; Figure 3: runtime/robustness or qualitative error analysis",
  topicTables: "Aspect extraction; sentiment classification; transfer gap",
  topicFigures: "Aspect-category matrix; span-F1 bar; annotation agreement",
  fairness: "Do not claim academic-domain validation without consented labels"
}];
const fields = ["group", "topic", "research", "metrics", "mandatoryTables", "mandatoryFigures", "topicTables", "topicFigures", "fairness"];
const labels = ["Group", "Topic", "Research question / novelty hypothesis", "Evaluation metrics", "Mandatory result tables", "Mandatory figures", "Topic-specific tables", "Topic-specific figures", "Split / fairness rules"];
const rows = document.querySelector("#brief-rows");
const search = document.querySelector("#search");
const groupFilter = document.querySelector("#group-filter");
let briefs = load();
let cards = false;

function load() {
  try { const data = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(data) ? data : starter; }
  catch { return starter; }
}
function save() { localStorage.setItem(KEY, JSON.stringify(briefs)); }
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]); }
function render() {
  const term = search.value.trim().toLowerCase();
  const groups = [...new Set(briefs.map(x => x.group).filter(Boolean))].sort();
  const chosen = groupFilter.value;
  groupFilter.innerHTML = '<option value="all">All groups</option>' + groups.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join("");
  if (groups.includes(chosen)) groupFilter.value = chosen;
  const shown = briefs.filter(b => (groupFilter.value === "all" || b.group === groupFilter.value) && (!term || fields.some(k => String(b[k] || "").toLowerCase().includes(term))));
  document.querySelector("#brief-count").textContent = `${briefs.length} ${briefs.length === 1 ? "brief" : "briefs"}`;
  document.querySelector("#showing-count").textContent = shown.length;
  document.querySelector("#total-count").textContent = briefs.length;
  document.querySelector("#empty-state").hidden = shown.length !== 0;
  document.querySelector(".table-scroll").hidden = shown.length === 0;
  rows.innerHTML = shown.map(b => `<tr>${fields.map((field, i) => `<td><span class="mobile-label">${labels[i]}</span>${field === "group" ? `<span class="tag">${escapeHtml(b[field])}</span>` : field === "topic" ? `<span class="topic-cell">${escapeHtml(b[field])}</span>` : `<span class="cell-copy">${escapeHtml(b[field] || "—")}</span>`}</td>`).join("")}<td><button class="delete" data-delete="${escapeHtml(b.id)}" aria-label="Delete ${escapeHtml(b.topic)}">×</button></td></tr>`).join("");
  document.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", () => { briefs = briefs.filter(b => b.id !== button.dataset.delete); save(); render(); }));
}
const dialog = document.querySelector("#brief-dialog");
function openDialog() { dialog.showModal(); }
document.querySelector("#new-brief").addEventListener("click", openDialog);
document.querySelector("#empty-new").addEventListener("click", openDialog);
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
document.querySelector("#cancel-dialog").addEventListener("click", () => dialog.close());
document.querySelector("#brief-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  briefs.unshift({ id: crypto.randomUUID(), ...data });
  save(); event.currentTarget.reset(); dialog.close(); search.value = ""; groupFilter.value = "all"; render();
});
search.addEventListener("input", render);
groupFilter.addEventListener("change", render);
document.querySelector("#card-view").addEventListener("click", event => { cards = !cards; event.currentTarget.classList.toggle("active", cards); document.querySelector(".view-toggle button:first-child").classList.toggle("active", !cards); document.querySelector(".table-scroll").classList.toggle("card-mode", cards); });
render();
