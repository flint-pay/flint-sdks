import { d459 as c0 } from '../descriptors/data/28.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8682 as c1, d8683 as c2, d8673 as c5 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8684 as c3 } from '../descriptors/data/386.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9366 as c4, d9363 as c25, d9364 as c26, d9365 as c27 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c6 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8923 as c7 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9535 as c8 } from '../descriptors/data/434.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c9 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11859 as c10, d11860 as c11, d11861 as c12, d11862 as c13, d11863 as c14, d11864 as c15, d11865 as c16, d11858 as c33 } from '../descriptors/data/571.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9393 as c17, d9394 as c19, d9395 as c22, d9396 as c23, d9397 as c24 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9384 as c18, d9385 as c20, d9386 as c21 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11874 as c28, d11875 as c29, d11876 as c30, d11877 as c31, d11879 as c32, d11882 as c34, d11883 as c35 } from '../descriptors/data/573.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8595 as c36 } from '../descriptors/data/379.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d459 as d459 } from '../descriptors/data/28.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d459;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec220"]:c8(),["SharedCodec221"]:c9(),["SharedCodec3249"]:c10(),["SharedCodec3250"]:c11(),["SharedCodec3251"]:c12(),["SharedCodec3252"]:c13(),["SharedCodec3254"]:c14(),["SharedCodec3255"]:c15(),["SharedCodec3256"]:c16(),["SharedCodec552"]:c17(),["SharedCodec553"]:c18(),["SharedCodec554"]:c19(),["SharedCodec555"]:c20(),["SharedCodec556"]:c21(),["SharedCodec568"]:c22(),["SharedCodec569"]:c23(),["SharedCodec570"]:c24(),["SharedCodec662"]:c25(),["SharedCodec663"]:c26(),["SharedCodec664"]:c27(),["SharedCodec679"]:c28(),["SharedCodec680"]:c29(),["SharedCodec681"]:c30(),["SharedCodec682"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
