const REPLACEMENTS: Array<[RegExp, string]> = [
  [/\boptimisations\b/gi, "optimizations"],
  [/\boptimisation\b/gi, "optimization"],
  [/\boptimising\b/gi, "optimizing"],
  [/\boptimised\b/gi, "optimized"],
  [/\boptimise\b/gi, "optimize"],
  [/\bpersonalisations\b/gi, "personalizations"],
  [/\bpersonalisation\b/gi, "personalization"],
  [/\bpersonalising\b/gi, "personalizing"],
  [/\bpersonalised\b/gi, "personalized"],
  [/\bpersonalise\b/gi, "personalize"],
  [/\bitemised\b/gi, "itemized"],
  [/\bitemise\b/gi, "itemize"],
  [/\bcolours\b/gi, "colors"],
  [/\bcolour\b/gi, "color"],
  [/\blicences\b/gi, "licenses"],
  [/\blicence\b/gi, "license"],
  [/\bprogrammes\b/gi, "programs"],
  [/\bprogramme\b/gi, "program"],
  [/\bmodernisations\b/gi, "modernizations"],
  [/\bmodernisation\b/gi, "modernization"],
  [/\bmodernising\b/gi, "modernizing"],
  [/\bmodernised\b/gi, "modernized"],
  [/\bmodernise\b/gi, "modernize"],
  [/\borganisations\b/gi, "organizations"],
  [/\borganisation\b/gi, "organization"],
  [/\borganisational\b/gi, "organizational"],
  [/\borganising\b/gi, "organizing"],
  [/\borganised\b/gi, "organized"],
  [/\borganise\b/gi, "organize"],
  [/\bcatalogues\b/gi, "catalogs"],
  [/\bcatalogue\b/gi, "catalog"],
  [/\bcatalogued\b/gi, "cataloged"],
  [/\bcategorisations\b/gi, "categorizations"],
  [/\bcategorisation\b/gi, "categorization"],
  [/\bcategorising\b/gi, "categorizing"],
  [/\bcategorised\b/gi, "categorized"],
  [/\bcategorise\b/gi, "categorize"],
  [/\bspecialisations\b/gi, "specializations"],
  [/\bspecialisation\b/gi, "specialization"],
  [/\bspecialising\b/gi, "specializing"],
  [/\bspecialised\b/gi, "specialized"],
  [/\bspecialise\b/gi, "specialize"],
  [/\brecognising\b/gi, "recognizing"],
  [/\brecognised\b/gi, "recognized"],
  [/\brecognise\b/gi, "recognize"],
  [/\bprioritising\b/gi, "prioritizing"],
  [/\bprioritised\b/gi, "prioritized"],
  [/\bprioritise\b/gi, "prioritize"],
  [/\bcustomising\b/gi, "customizing"],
  [/\bcustomised\b/gi, "customized"],
  [/\bcustomise\b/gi, "customize"],
  [/\bmodellings\b/gi, "modelings"],
  [/\bmodelling\b/gi, "modeling"],
  [/\bsummarisations\b/gi, "summarizations"],
  [/\bsummarisation\b/gi, "summarization"],
  [/\bsummarising\b/gi, "summarizing"],
  [/\bsummarised\b/gi, "summarized"],
  [/\bsummarise\b/gi, "summarize"],
  [/\bpractising\b/gi, "practicing"],
  [/\bpractised\b/gi, "practiced"],
  [/\bbehaviours\b/gi, "behaviors"],
  [/\bbehaviour\b/gi, "behavior"],
  [/\bfavourites\b/gi, "favorites"],
  [/\bfavourite\b/gi, "favorite"],
  [/\bfavours\b/gi, "favors"],
  [/\bfavour\b/gi, "favor"],
  [/\bwhilst\b/gi, "while"],
  [/\bamongst\b/gi, "among"],
  [/\bGynaecology\b/g, "Gynecology"],
  [/\bgynaecology\b/g, "gynecology"],
  [/\bjewellery\b/gi, "jewelry"],
  [/\bcentres\b/gi, "centers"],
  [/\bcentre\b/gi, "center"],
];

function matchCase(source: string, replacement: string): string {
  if (source === source.toUpperCase()) return replacement.toUpperCase();
  if (source[0] === source[0]?.toUpperCase()) {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

/** Convert common UK spellings in public copy to US English. */
export function toUsEnglish(input: string): string {
  if (!input) return input;
  return REPLACEMENTS.reduce((text, [pattern, replacement]) => {
    return text.replace(pattern, (matched) => matchCase(matched, replacement));
  }, input);
}
