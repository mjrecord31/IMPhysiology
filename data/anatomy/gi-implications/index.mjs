// "Implications for the internist" for every GI anatomy view, authored separately from the ported
// reference data so `npm run port:gi` can be re-run without losing them. Merged into gi.json by the port script.
import upper from './upper.mjs';
import hpb from './hpb.mjs';
import lower from './lower.mjs';
import added from './added.mjs';
export default { ...upper, ...hpb, ...lower, ...added };
