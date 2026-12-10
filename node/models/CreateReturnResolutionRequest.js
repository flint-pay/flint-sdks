import { d429 as c0 } from '../descriptors/data/26.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9339 as c1, d9340 as c2 } from '../descriptors/data/423.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c3 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c4 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9341 as c5, d9342 as c6, d9343 as c7 } from '../descriptors/data/424.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11448 as c8, d11449 as c9, d11451 as c10, d11452 as c14, d11453 as c15, d11454 as c16, d11455 as c17, d11456 as c18, d11457 as c19, d11445 as c24, d11446 as c25, d11447 as c26 } from '../descriptors/data/550.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10513 as c11, d10514 as c12 } from '../descriptors/data/492.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9452 as c13 } from '../descriptors/data/430.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11458 as c20, d11459 as c21, d11460 as c22, d11461 as c23 } from '../descriptors/data/551.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11516 as c27, d11517 as c28 } from '../descriptors/data/554.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d429 as d429 } from '../descriptors/data/26.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d429;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["OrderDraftLineItemTaxCalculationRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnReplacementTaxRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["ReturnResolutionLineItemRequest"]:c11(),["SharedCodec104"]:c12(),["SharedCodec203"]:c13(),["SharedCodec3006"]:c14(),["SharedCodec3007"]:c15(),["SharedCodec3008"]:c16(),["SharedCodec3009"]:c17(),["SharedCodec3010"]:c18(),["SharedCodec3012"]:c19(),["SharedCodec3013"]:c20(),["SharedCodec3014"]:c21(),["SharedCodec598"]:c22(),["SharedCodec599"]:c23(),["SharedCodec601"]:c24(),["SharedCodec603"]:c25(),["SharedCodec604"]:c26(),["SharedCodec605"]:c27(),["SharedCodec606"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
