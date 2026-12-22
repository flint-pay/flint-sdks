import { d437 as c0 } from '../descriptors/data/26.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9387 as c1, d9388 as c2, d9389 as c5, d9390 as c6, d9391 as c7 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c8 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11512 as c9, d11514 as c10, d11509 as c24, d11510 as c25, d11511 as c26 } from '../descriptors/data/552.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10569 as c11, d10570 as c12 } from '../descriptors/data/495.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c13 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11515 as c14, d11516 as c15, d11517 as c16, d11518 as c17, d11519 as c18, d11520 as c19, d11521 as c20, d11522 as c21, d11523 as c22, d11524 as c23 } from '../descriptors/data/553.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11582 as c27, d11583 as c28 } from '../descriptors/data/556.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d437 as d437 } from '../descriptors/data/26.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d437;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["OrderDraftLineItemTaxCalculationRequestModel"]:c5(),["OrderDraftLineItemTaxRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnReplacementLineItemRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["ReturnResolutionLineItemRequest"]:c11(),["SharedCodec122"]:c12(),["SharedCodec220"]:c13(),["SharedCodec3053"]:c14(),["SharedCodec3054"]:c15(),["SharedCodec3055"]:c16(),["SharedCodec3056"]:c17(),["SharedCodec3057"]:c18(),["SharedCodec3059"]:c19(),["SharedCodec3060"]:c20(),["SharedCodec3061"]:c21(),["SharedCodec626"]:c22(),["SharedCodec627"]:c23(),["SharedCodec629"]:c24(),["SharedCodec631"]:c25(),["SharedCodec632"]:c26(),["SharedCodec633"]:c27(),["SharedCodec634"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
