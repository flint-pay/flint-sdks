import { d8682 as c0, d8683 as c1, d8673 as c4, d8675 as c13, d8676 as c14, d8674 as c15 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8684 as c2, d8698 as c16 } from '../descriptors/data/386.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9366 as c3, d9363 as c30, d9364 as c31, d9365 as c32 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c5 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8923 as c6 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9535 as c7 } from '../descriptors/data/434.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c8 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11859 as c9, d11860 as c10, d11861 as c11, d11862 as c12, d11858 as c38 } from '../descriptors/data/571.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9050 as c17 } from '../descriptors/data/407.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11866 as c18, d11867 as c19, d11868 as c20, d11869 as c21 } from '../descriptors/data/572.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9393 as c22, d9394 as c24, d9395 as c27, d9396 as c28, d9397 as c29 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9384 as c23, d9385 as c25, d9386 as c26 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11874 as c33, d11875 as c34, d11876 as c35, d11877 as c36, d11879 as c37, d11882 as c39, d11884 as c41 } from '../descriptors/data/573.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8595 as c40 } from '../descriptors/data/379.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8416 as c42 } from '../descriptors/data/360.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8416 as d8416 } from '../descriptors/data/360.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec220"]:c7(),["SharedCodec221"]:c8(),["SharedCodec3249"]:c9(),["SharedCodec3250"]:c10(),["SharedCodec3251"]:c11(),["SharedCodec3252"]:c12(),["SharedCodec3355"]:c13(),["SharedCodec3356"]:c14(),["SharedCodec3357"]:c15(),["SharedCodec3359"]:c16(),["SharedCodec3361"]:c17(),["SharedCodec3505"]:c18(),["SharedCodec3506"]:c19(),["SharedCodec3507"]:c20(),["SharedCodec3508"]:c21(),["SharedCodec552"]:c22(),["SharedCodec553"]:c23(),["SharedCodec554"]:c24(),["SharedCodec555"]:c25(),["SharedCodec556"]:c26(),["SharedCodec568"]:c27(),["SharedCodec569"]:c28(),["SharedCodec570"]:c29(),["SharedCodec662"]:c30(),["SharedCodec663"]:c31(),["SharedCodec664"]:c32(),["SharedCodec679"]:c33(),["SharedCodec680"]:c34(),["SharedCodec681"]:c35(),["SharedCodec682"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
