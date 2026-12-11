import { d11090 as c0, d11093 as c1, d11100 as c3, d11101 as c4 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11039 as c2 } from '../descriptors/data/522.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9336 as c5, d9337 as c6, d9338 as c7 } from '../descriptors/data/423.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11039 as d11039 } from '../descriptors/data/522.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11039;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["ResolvePaymentLinkLineItemModifiers"]:c2(),["SharedCodec2725"]:c3(),["SharedCodec2726"]:c4(),["SharedCodec526"]:c5(),["SharedCodec528"]:c6(),["SharedCodec529"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkLineItemModifiers(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
