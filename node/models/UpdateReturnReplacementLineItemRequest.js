import { d9387 as c0, d9388 as c1, d9389 as c3, d9390 as c4, d9391 as c5 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c6 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c7 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11515 as c8, d11516 as c9, d11517 as c10, d11518 as c11, d11519 as c12 } from '../descriptors/data/553.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11558 as c13, d11559 as c14, d11560 as c15 } from '../descriptors/data/555.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11584 as c16 } from '../descriptors/data/557.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11584 as d11584 } from '../descriptors/data/557.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11584;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderDraftLineItemTaxCalculationRequestModel"]:c3(),["OrderDraftLineItemTaxRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["SharedCodec220"]:c7(),["SharedCodec3053"]:c8(),["SharedCodec3054"]:c9(),["SharedCodec3055"]:c10(),["SharedCodec3056"]:c11(),["SharedCodec3057"]:c12(),["SharedCodec3468"]:c13(),["SharedCodec3469"]:c14(),["SharedCodec3470"]:c15(),["UpdateReturnReplacementLineItemRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateReturnReplacementLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
