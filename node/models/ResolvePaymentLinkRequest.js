import { d8917 as c0, d8912 as c7, d8913 as c8, d8924 as c12, d8925 as c13, d8926 as c17 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11148 as c1, d11149 as c2, d11144 as c9 } from '../descriptors/data/529.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11152 as c3, d11159 as c10, d11160 as c11 } from '../descriptors/data/530.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11098 as c4 } from '../descriptors/data/525.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1927 as c5 } from '../descriptors/data/96.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c6 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9384 as c14, d9385 as c15, d9386 as c16 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1927 as d1927 } from '../descriptors/data/96.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1927;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PublicCatalogModifierRequest"]:c2(),["PublicCatalogTextModifierRequest"]:c3(),["ResolvePaymentLinkLineItemModifiers"]:c4(),["ResolvePaymentLinkRequest"]:c5(),["SharedCodec246"]:c6(),["SharedCodec262"]:c7(),["SharedCodec263"]:c8(),["SharedCodec2695"]:c9(),["SharedCodec2770"]:c10(),["SharedCodec2771"]:c11(),["SharedCodec358"]:c12(),["SharedCodec359"]:c13(),["SharedCodec551"]:c14(),["SharedCodec553"]:c15(),["SharedCodec554"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
