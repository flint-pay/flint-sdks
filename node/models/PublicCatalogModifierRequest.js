import { d11168 as c0, d11171 as c1, d11178 as c2 } from '../descriptors/data/532.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11179 as c3 } from '../descriptors/data/533.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9400 as c4, d9401 as c5, d9402 as c6 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11168 as d11168 } from '../descriptors/data/532.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11168;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec2772"]:c2(),["SharedCodec2773"]:c3(),["SharedCodec553"]:c4(),["SharedCodec555"]:c5(),["SharedCodec556"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
