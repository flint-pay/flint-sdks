import { d8917 as c0, d8912 as c7, d8913 as c8, d8924 as c12, d8925 as c13, d8926 as c17 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11147 as c1, d11148 as c2, d11143 as c9 } from '../descriptors/data/528.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11151 as c3, d11158 as c10, d11159 as c11 } from '../descriptors/data/529.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11097 as c4 } from '../descriptors/data/524.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1927 as c5 } from '../descriptors/data/96.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c6 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9384 as c14, d9385 as c15, d9386 as c16 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1927 as d1927 } from '../descriptors/data/96.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1927;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PublicCatalogModifierRequest"]:c2(),["PublicCatalogTextModifierRequest"]:c3(),["ResolvePaymentLinkLineItemModifiers"]:c4(),["ResolvePaymentLinkRequest"]:c5(),["SharedCodec247"]:c6(),["SharedCodec263"]:c7(),["SharedCodec264"]:c8(),["SharedCodec2694"]:c9(),["SharedCodec2769"]:c10(),["SharedCodec2770"]:c11(),["SharedCodec359"]:c12(),["SharedCodec360"]:c13(),["SharedCodec553"]:c14(),["SharedCodec555"]:c15(),["SharedCodec556"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
