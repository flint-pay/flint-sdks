import { d10554 as c0, d10556 as c10, d10558 as c11, d10561 as c15, d10562 as c16, d10564 as c19 } from '../descriptors/data/494.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d426 as c1 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11495 as c2 } from '../descriptors/data/551.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9387 as c3, d9388 as c4, d9389 as c6, d9390 as c7, d9391 as c8 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c5 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c9 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11512 as c12, d11514 as c13, d11505 as c31, d11506 as c32, d11507 as c35, d11509 as c36, d11508 as c37, d11510 as c38, d11511 as c39 } from '../descriptors/data/552.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10569 as c14, d10570 as c17, d10566 as c20, d10567 as c21, d10568 as c22 } from '../descriptors/data/495.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c18 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11515 as c23, d11516 as c24, d11517 as c25, d11518 as c26, d11519 as c27, d11520 as c28, d11521 as c29, d11522 as c30, d11523 as c33, d11524 as c34 } from '../descriptors/data/553.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d426 as d426 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d426;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftLineItemTaxRequestModel"]:c7(),["OrderDraftTaxComponentRequestModel"]:c8(),["OrderDraftTaxJurisdictionRequestModel"]:c9(),["ReturnEligibilityLineItemRequestModel"]:c10(),["ReturnEligibilitySelectionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec119"]:c15(),["SharedCodec121"]:c16(),["SharedCodec122"]:c17(),["SharedCodec220"]:c18(),["SharedCodec2944"]:c19(),["SharedCodec2946"]:c20(),["SharedCodec2947"]:c21(),["SharedCodec2948"]:c22(),["SharedCodec3053"]:c23(),["SharedCodec3054"]:c24(),["SharedCodec3055"]:c25(),["SharedCodec3056"]:c26(),["SharedCodec3057"]:c27(),["SharedCodec3059"]:c28(),["SharedCodec3060"]:c29(),["SharedCodec3061"]:c30(),["SharedCodec624"]:c31(),["SharedCodec625"]:c32(),["SharedCodec626"]:c33(),["SharedCodec627"]:c34(),["SharedCodec628"]:c35(),["SharedCodec629"]:c36(),["SharedCodec630"]:c37(),["SharedCodec631"]:c38(),["SharedCodec632"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
