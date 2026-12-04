// Facts publiés ou programmés sur LinkedIn : [numéro, accroche, chute, date et heure de publication].
// Un fact n'apparaît sur le site qu'à partir de sa date (heure locale du visiteur).
const FACTS = [
  [1, "Claude a remplacé une équipe de 10 développeurs.", "Il en a fallu 12 pour relire son code.", "2026-10-30T09:00"],
  [2, "Claude fait une mise en prod le vendredi à 17 h.", "C'est le week-end qui est décalé.", "2026-11-06T09:00"],
  [3, "L'ATS dopé à l'IA trie 1\u00a0000 candidatures à la seconde.", "Il n'en a gardé qu'une\u00a0: la sienne.", "2026-11-20T09:15"],
  [4, "Claude n'a pas besoin qu'on commente «\u00a0SKILLS\u00a0».", "Il vous a déjà MP son guide.", "2026-11-20T09:30"],
  [5, "Quand Claude fait le Black Friday,", "le Cyber Monday est annulé.", "2026-11-27T12:00"],
  [6, "Quand Claude ouvre son calendrier de l'Avent,", "Noël est avancé au 2\u00a0décembre.", "2026-12-04T09:45"],
  [7, "Quand Claude passe son entretien annuel,", "c'est son manager qui ressort augmenté.", "2026-12-11T09:30"],
  [8, "Quand Claude fait la tournée du Père Noël,", "les rennes passent en télétravail.", "2026-12-18T09:30"],
  [9, "Quand Claude choisit les cadeaux,", "personne ne les revend le\u00a026.", "2026-12-25T09:30"],
  [10, "Quand Claude prend ses bonnes résolutions,", "il les a toutes tenues à minuit\u00a0une.", "2027-01-01T09:30"],
].filter((fact) => new Date(fact[3]) <= new Date());

// Affichage sur une carte : trait d'union insécable, pour ne pas couper « week-end » en fin de ligne
const insecable = (texte) => texte.replace(/-/g, '\u2011');
