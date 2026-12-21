import { d9146 as c0 } from '../descriptors/data/412.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10120 as c1, d10124 as c3, d10125 as c4, d10126 as c5, d10127 as c6, d10128 as c7, d10129 as c8, d10130 as c9, d10131 as c10, d10132 as c11, d10133 as c12, d10134 as c13, d10135 as c14, d10136 as c15, d10137 as c16 } from '../descriptors/data/467.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c2 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10138 as c17, d10139 as c18, d10140 as c19, d10141 as c20, d10142 as c21, d10143 as c22, d10144 as c23, d10145 as c24, d10146 as c25, d10147 as c26, d10148 as c27, d10149 as c28, d10156 as c34, d10157 as c35 } from '../descriptors/data/468.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8680 as c29 } from '../descriptors/data/385.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8970 as c30, d8971 as c31, d8972 as c32 } from '../descriptors/data/402.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8973 as c33 } from '../descriptors/data/403.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10131 as d10131 } from '../descriptors/data/467.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10131;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2245"]:c11(),["SharedCodec2246"]:c12(),["SharedCodec2247"]:c13(),["SharedCodec2248"]:c14(),["SharedCodec2249"]:c15(),["SharedCodec2250"]:c16(),["SharedCodec2254"]:c17(),["SharedCodec2255"]:c18(),["SharedCodec2256"]:c19(),["SharedCodec2257"]:c20(),["SharedCodec2258"]:c21(),["SharedCodec2259"]:c22(),["SharedCodec2262"]:c23(),["SharedCodec2263"]:c24(),["SharedCodec2271"]:c25(),["SharedCodec2272"]:c26(),["SharedCodec2273"]:c27(),["SharedCodec2274"]:c28(),["SharedCodec47"]:c29(),["SharedCodec804"]:c30(),["SharedCodec805"]:c31(),["SharedCodec806"]:c32(),["SharedCodec807"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
