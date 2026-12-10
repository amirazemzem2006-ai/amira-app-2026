const form = document.getElementById("check-form");
const emptyState = document.getElementById("empty-state");
const resultContent = document.getElementById("result-content");

function normalize(text) {
  return text.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function words(text) {
  return normalize(text).match(/[a-z0-9]+/g) || [];
}
function analyseClaim(claim, official) {
  const claimWords = words(claim).filter(w => w.length > 2);
  const officialText = normalize(official);
  const matched = [...new Set(claimWords)].filter(w => officialText.includes(w));
  const numberMatches = (claim.match(/\d+(?:[.,]\d+)?\s*(?:h|heures?|jours?|%|ans?|mois)?/gi) || []);
  const numbersFound = numberMatches.filter(n => normalize(official).includes(normalize(n)));
  const enoughOverlap = claimWords.length > 0 && matched.length / claimWords.length >= 0.45;
  const numericConflict = numberMatches.length > 0 && numbersFound.length < numberMatches.length;

  if (enoughOverlap && !numericConflict) {
    return {
      status: "confirmed",
      label: "Éléments concordants",
      title: "Promesse partiellement étayée",
      summary: "Certains termes de la promesse apparaissent dans les informations officielles fournies. Cela constitue un indice de concordance, mais ne prouve pas à lui seul toute la promesse.",
      evidence: matched.length ? "Termes retrouvés : " + matched.join(", ") + (numbersFound.length ? ". Valeur(s) retrouvée(s) : " + numbersFound.join(", ") : ".") : "Aucun élément précis n'a été identifié."
    };
  }
  if (matched.length > 0 || numberMatches.length > 0) {
    return {
      status: "warning",
      label: "Non confirmé",
      title: "La promesse n'est pas confirmée",
      summary: "Les informations officielles saisies ne confirment pas clairement la promesse publicitaire. Une différence ou une information manquante a été détectée.",
      evidence: (matched.length ? "Termes retrouvés : " + matched.join(", ") + ". " : "Aucun terme significatif de la promesse n'a été retrouvé. ") +
        (numberMatches.length ? "Valeur(s) annoncée(s) : " + numberMatches.join(", ") + ". Valeur(s) correspondante(s) dans la fiche : " + (numbersFound.join(", ") || "aucune") + "." : "")
    };
  }
  return {
    status: "unknown",
    label: "Informations insuffisantes",
    title: "Vérification impossible",
    summary: "Les informations fournies ne permettent pas d'établir un lien suffisant entre la promesse et la fiche produit. Consultez une source officielle plus détaillée.",
    evidence: "Aucun élément suffisamment pertinent n'a été détecté dans le texte officiel fourni."
  };
}

form.addEventListener("submit", function(event) {
  event.preventDefault();
  const product = document.getElementById("product").value.trim();
  const claim = document.getElementById("claim").value.trim();
  const official = document.getElementById("official").value.trim();
  const source = document.getElementById("source").value.trim();
  if (!product || !claim || !official) return;

  const result = analyseClaim(claim, official);
  const styles = {
    confirmed: { color: "#1c7775", bg: "#e7f3ee", icon: "✓" },
    warning: { color: "#b87955", bg: "#f8eee7", icon: "!" },
    unknown: { color: "#777f89", bg: "#edf0f2", icon: "?" }
  };
  const style = styles[result.status];

  emptyState.hidden = true;
  resultContent.hidden = false;
  document.getElementById("status-icon").textContent = style.icon;
  document.getElementById("status-icon").style.color = style.color;
  document.getElementById("status-icon").style.background = style.bg;
  document.getElementById("status-label").textContent = result.label;
  document.getElementById("status-label").style.color = style.color;
  document.getElementById("result-title").textContent = result.title;
  document.getElementById("result-summary").textContent = product + " — " + result.summary;
  document.getElementById("result-claim").textContent = claim;
  document.getElementById("result-evidence").textContent = result.evidence;
  document.getElementById("report-date").textContent = new Date().toLocaleDateString("fr-FR");
  const sourceRow = document.getElementById("source-row");
  if (source && /^https?:\/\//i.test(source)) {
    document.getElementById("source-link").href = source;
    sourceRow.hidden = false;
  } else {
    sourceRow.hidden = true;
  }
  document.getElementById("result-panel").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("reset-btn").addEventListener("click", () => {
  form.reset();
  resultContent.hidden = true;
  emptyState.hidden = false;
  document.getElementById("checker").scrollIntoView({ behavior: "smooth" });
});
