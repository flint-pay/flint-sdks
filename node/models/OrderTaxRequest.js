import { d9152 as c0 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10126 as c1, d10130 as c3, d10131 as c4, d10132 as c5, d10133 as c6, d10134 as c7, d10135 as c8, d10136 as c9, d10137 as c10, d10138 as c11, d10139 as c12, d10140 as c13, d10141 as c14, d10142 as c15, d10143 as c16 } from '../descriptors/data/468.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10144 as c17, d10145 as c18, d10146 as c19, d10147 as c20, d10148 as c21, d10149 as c22, d10150 as c23, d10151 as c24, d10152 as c25, d10153 as c26, d10154 as c27, d10155 as c28, d10162 as c34, d10163 as c35 } from '../descriptors/data/469.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8686 as c29 } from '../descriptors/data/386.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8976 as c30, d8977 as c31, d8978 as c32 } from '../descriptors/data/403.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8979 as c33 } from '../descriptors/data/404.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10137 as d10137 } from '../descriptors/data/468.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10137;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2246"]:c11(),["SharedCodec2247"]:c12(),["SharedCodec2248"]:c13(),["SharedCodec2249"]:c14(),["SharedCodec2250"]:c15(),["SharedCodec2251"]:c16(),["SharedCodec2255"]:c17(),["SharedCodec2256"]:c18(),["SharedCodec2257"]:c19(),["SharedCodec2258"]:c20(),["SharedCodec2259"]:c21(),["SharedCodec2260"]:c22(),["SharedCodec2263"]:c23(),["SharedCodec2264"]:c24(),["SharedCodec2272"]:c25(),["SharedCodec2273"]:c26(),["SharedCodec2274"]:c27(),["SharedCodec2275"]:c28(),["SharedCodec47"]:c29(),["SharedCodec804"]:c30(),["SharedCodec805"]:c31(),["SharedCodec806"]:c32(),["SharedCodec807"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
