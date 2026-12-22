import { d10554 as c0, d10556 as c10, d10558 as c11, d10561 as c15, d10564 as c18 } from '../descriptors/data/494.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d427 as c1 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11495 as c2 } from '../descriptors/data/551.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9387 as c3, d9388 as c4, d9389 as c6, d9390 as c7, d9391 as c8 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c5 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c9 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11512 as c12, d11514 as c13, d11507 as c32, d11509 as c33, d11508 as c34, d11510 as c35, d11511 as c36 } from '../descriptors/data/552.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10569 as c14, d10570 as c16, d10566 as c19, d10567 as c20, d10568 as c21 } from '../descriptors/data/495.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c17 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11515 as c22, d11516 as c23, d11517 as c24, d11518 as c25, d11519 as c26, d11520 as c27, d11521 as c28, d11522 as c29, d11523 as c30, d11524 as c31 } from '../descriptors/data/553.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d427 as d427 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequestEligibility"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftLineItemTaxRequestModel"]:c7(),["OrderDraftTaxComponentRequestModel"]:c8(),["OrderDraftTaxJurisdictionRequestModel"]:c9(),["ReturnEligibilityLineItemRequestModel"]:c10(),["ReturnEligibilitySelectionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec119"]:c15(),["SharedCodec122"]:c16(),["SharedCodec220"]:c17(),["SharedCodec2944"]:c18(),["SharedCodec2946"]:c19(),["SharedCodec2947"]:c20(),["SharedCodec2948"]:c21(),["SharedCodec3053"]:c22(),["SharedCodec3054"]:c23(),["SharedCodec3055"]:c24(),["SharedCodec3056"]:c25(),["SharedCodec3057"]:c26(),["SharedCodec3059"]:c27(),["SharedCodec3060"]:c28(),["SharedCodec3061"]:c29(),["SharedCodec626"]:c30(),["SharedCodec627"]:c31(),["SharedCodec628"]:c32(),["SharedCodec629"]:c33(),["SharedCodec630"]:c34(),["SharedCodec631"]:c35(),["SharedCodec632"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
