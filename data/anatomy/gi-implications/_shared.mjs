// Shared phrasing for GI "Implications for the internist" blocks.
// Timing vocabulary (rendered as a chip): keep to these three so they read consistently.
export const E = 'early (<30 d)';
export const L = 'late (months–years)';
export const A = 'any time';
export const c = (text, timing) => ({ text, timing });

export const ROUX_HERNIA = c('Internal hernia through a mesenteric defect: intermittent colicky pain, often after weight loss; CT can be normal between episodes', A);
export const ROUX_HERNIA_RF = 'Crampy abdominal pain after any Roux reconstruction that is out of proportion to the exam: surgical review the same day, even with a reassuring CT';
export const MARGINAL = c('Marginal ulcer at the gastrojejunal anastomosis (NSAIDs, smoking, H. pylori, ischemia): pain, bleeding, perforation', A);
export const NO_NSAID = 'Avoid NSAIDs; if unavoidable, add a PPI and tell the surgical team';
export const PNEUMOBILIA = 'Pneumobilia is expected after a bilioenteric anastomosis or sphincterotomy and is not by itself a sign of infection';
export const ASPLENIA = 'No spleen: pneumococcal, meningococcal and Hib vaccination, and an emergency plan for fever (treat as possible overwhelming post-splenectomy infection)';
export const LEAK_RF = 'Fever, tachycardia, new abdominal or shoulder pain, or rising CRP in the first 1–2 weeks: think anastomotic leak and get CT with oral and IV contrast and a surgical review';
export const BLIND_NG = 'Avoid blind nasogastric tube placement through a fresh upper-GI anastomosis; place under endoscopic or fluoroscopic guidance after discussing with the surgeon';
