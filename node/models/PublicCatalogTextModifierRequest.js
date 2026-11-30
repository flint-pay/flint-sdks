import { d10626 as c0 } from '../descriptors/data/503.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8229 as c1 } from '../descriptors/data/363.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10626 as d10626 } from '../descriptors/data/503.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10626;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogTextModifierRequest"]:c0(),["TextModifierRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogTextModifierRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
