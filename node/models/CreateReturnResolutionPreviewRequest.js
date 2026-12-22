import { d11495 as c0 } from '../descriptors/data/551.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9387 as c1, d9388 as c2, d9389 as c4, d9390 as c5, d9391 as c6 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c7 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11512 as c8, d11514 as c9, d11507 as c23, d11509 as c24, d11508 as c25, d11510 as c26, d11511 as c27 } from '../descriptors/data/552.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10569 as c10, d10570 as c11 } from '../descriptors/data/495.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c12 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11515 as c13, d11516 as c14, d11517 as c15, d11518 as c16, d11519 as c17, d11520 as c18, d11521 as c19, d11522 as c20, d11523 as c21, d11524 as c22 } from '../descriptors/data/553.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11495 as d11495 } from '../descriptors/data/551.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11495;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftLineItemTaxRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec122"]:c11(),["SharedCodec220"]:c12(),["SharedCodec3053"]:c13(),["SharedCodec3054"]:c14(),["SharedCodec3055"]:c15(),["SharedCodec3056"]:c16(),["SharedCodec3057"]:c17(),["SharedCodec3059"]:c18(),["SharedCodec3060"]:c19(),["SharedCodec3061"]:c20(),["SharedCodec626"]:c21(),["SharedCodec627"]:c22(),["SharedCodec628"]:c23(),["SharedCodec629"]:c24(),["SharedCodec630"]:c25(),["SharedCodec631"]:c26(),["SharedCodec632"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
