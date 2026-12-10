import { d10493 as c0, d10495 as c9, d10497 as c10, d10501 as c15, d10502 as c16, d10504 as c19, d10506 as c20, d10507 as c21, d10508 as c22 } from '../descriptors/data/491.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d418 as c1 } from '../descriptors/data/25.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11431 as c2, d11441 as c31, d11442 as c32 } from '../descriptors/data/549.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9339 as c3, d9340 as c4 } from '../descriptors/data/423.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c5 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9341 as c6, d9342 as c7, d9343 as c8 } from '../descriptors/data/424.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11448 as c11, d11449 as c12, d11451 as c13, d11452 as c23, d11453 as c24, d11454 as c25, d11455 as c26, d11456 as c27, d11457 as c28, d11443 as c35, d11445 as c36, d11444 as c37, d11446 as c38, d11447 as c39 } from '../descriptors/data/550.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10513 as c14, d10514 as c17 } from '../descriptors/data/492.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9452 as c18 } from '../descriptors/data/430.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11458 as c29, d11459 as c30, d11460 as c33, d11461 as c34 } from '../descriptors/data/551.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d418 as d418 } from '../descriptors/data/25.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d418;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec101"]:c15(),["SharedCodec103"]:c16(),["SharedCodec104"]:c17(),["SharedCodec203"]:c18(),["SharedCodec2894"]:c19(),["SharedCodec2896"]:c20(),["SharedCodec2897"]:c21(),["SharedCodec2898"]:c22(),["SharedCodec3006"]:c23(),["SharedCodec3007"]:c24(),["SharedCodec3008"]:c25(),["SharedCodec3009"]:c26(),["SharedCodec3010"]:c27(),["SharedCodec3012"]:c28(),["SharedCodec3013"]:c29(),["SharedCodec3014"]:c30(),["SharedCodec596"]:c31(),["SharedCodec597"]:c32(),["SharedCodec598"]:c33(),["SharedCodec599"]:c34(),["SharedCodec600"]:c35(),["SharedCodec601"]:c36(),["SharedCodec602"]:c37(),["SharedCodec603"]:c38(),["SharedCodec604"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
