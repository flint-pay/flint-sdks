import { d9387 as c0, d9388 as c1, d9389 as c4, d9390 as c5, d9391 as c6 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c2 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c7 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11590 as c8 } from '../descriptors/data/557.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11597 as c9, d11598 as c10 } from '../descriptors/data/558.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11599 as c11, d11601 as c12, d11606 as c16, d11607 as c17 } from '../descriptors/data/559.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11512 as c13, d11514 as c14 } from '../descriptors/data/552.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c15 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11515 as c18, d11516 as c19, d11517 as c20, d11518 as c21, d11519 as c22, d11520 as c23, d11521 as c24, d11522 as c25, d11523 as c26, d11524 as c27 } from '../descriptors/data/553.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11590 as d11590 } from '../descriptors/data/557.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11590;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftLineItemTaxRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ProcessExistingReturnLineItemRequest"]:c8(),["ReturnProcessDecision"]:c9(),["ReturnProcessDispositionRequest"]:c10(),["ReturnProcessInspectionRequest"]:c11(),["ReturnProcessResolutionRequest"]:c12(),["ReturnReplacementLineItemRequest"]:c13(),["ReturnResolutionAdjustmentRequest"]:c14(),["SharedCodec220"]:c15(),["SharedCodec2981"]:c16(),["SharedCodec2982"]:c17(),["SharedCodec3053"]:c18(),["SharedCodec3054"]:c19(),["SharedCodec3055"]:c20(),["SharedCodec3056"]:c21(),["SharedCodec3057"]:c22(),["SharedCodec3059"]:c23(),["SharedCodec3060"]:c24(),["SharedCodec3061"]:c25(),["SharedCodec626"]:c26(),["SharedCodec627"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
