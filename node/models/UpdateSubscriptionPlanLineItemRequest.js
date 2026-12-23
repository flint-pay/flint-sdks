import { d8673 as c0 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8923 as c2 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9535 as c3 } from '../descriptors/data/434.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c4 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11859 as c5, d11860 as c6, d11861 as c7, d11862 as c8 } from '../descriptors/data/571.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11866 as c9, d11867 as c10, d11868 as c11 } from '../descriptors/data/572.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9393 as c12, d9394 as c14, d9395 as c17, d9396 as c18, d9397 as c19 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9384 as c13, d9385 as c15, d9386 as c16 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8595 as c20 } from '../descriptors/data/379.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11884 as c21 } from '../descriptors/data/573.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11884 as d11884 } from '../descriptors/data/573.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11884;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MetadataRequest"]:c0(),["MoneyValue"]:c1(),["OrderLineItemTaxRequest"]:c2(),["SharedCodec220"]:c3(),["SharedCodec221"]:c4(),["SharedCodec3249"]:c5(),["SharedCodec3250"]:c6(),["SharedCodec3251"]:c7(),["SharedCodec3252"]:c8(),["SharedCodec3505"]:c9(),["SharedCodec3506"]:c10(),["SharedCodec3507"]:c11(),["SharedCodec552"]:c12(),["SharedCodec553"]:c13(),["SharedCodec554"]:c14(),["SharedCodec555"]:c15(),["SharedCodec556"]:c16(),["SharedCodec568"]:c17(),["SharedCodec569"]:c18(),["SharedCodec570"]:c19(),["TextModifierRequest"]:c20(),["UpdateSubscriptionPlanLineItemRequest"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
