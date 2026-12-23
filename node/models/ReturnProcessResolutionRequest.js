import { d9387 as c0, d9388 as c1, d9389 as c4, d9390 as c5, d9391 as c6 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c2 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c7 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11600 as c8 } from '../descriptors/data/558.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11511 as c9, d11513 as c10 } from '../descriptors/data/551.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c11 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11514 as c12, d11515 as c13, d11516 as c14, d11517 as c15, d11518 as c16, d11519 as c17, d11520 as c18, d11521 as c19, d11522 as c20, d11523 as c21 } from '../descriptors/data/552.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11600 as d11600 } from '../descriptors/data/558.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11600;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftLineItemTaxRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnProcessResolutionRequest"]:c8(),["ReturnReplacementLineItemRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["SharedCodec221"]:c11(),["SharedCodec3052"]:c12(),["SharedCodec3053"]:c13(),["SharedCodec3054"]:c14(),["SharedCodec3055"]:c15(),["SharedCodec3056"]:c16(),["SharedCodec3058"]:c17(),["SharedCodec3059"]:c18(),["SharedCodec3060"]:c19(),["SharedCodec628"]:c20(),["SharedCodec629"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnProcessResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
