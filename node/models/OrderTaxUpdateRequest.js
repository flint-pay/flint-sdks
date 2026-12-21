import { d9152 as c0 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10807 as c2 } from '../descriptors/data/509.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10815 as c3, d10818 as c11, d10827 as c26, d10828 as c27, d10829 as c28, d10830 as c29, d10831 as c30, d10832 as c31 } from '../descriptors/data/510.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10130 as c4, d10131 as c5, d10132 as c6, d10133 as c7, d10134 as c8, d10135 as c9, d10136 as c10, d10138 as c12, d10139 as c13, d10140 as c14, d10141 as c15, d10142 as c16, d10143 as c17 } from '../descriptors/data/468.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10144 as c18, d10145 as c19, d10146 as c20, d10147 as c21, d10148 as c22, d10149 as c23, d10150 as c24, d10151 as c25, d10162 as c38, d10163 as c39 } from '../descriptors/data/469.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8686 as c32 } from '../descriptors/data/386.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8976 as c33, d8977 as c34, d8978 as c35 } from '../descriptors/data/403.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8979 as c36 } from '../descriptors/data/404.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10914 as c37 } from '../descriptors/data/514.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10818 as d10818 } from '../descriptors/data/510.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10818;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2246"]:c12(),["SharedCodec2247"]:c13(),["SharedCodec2248"]:c14(),["SharedCodec2249"]:c15(),["SharedCodec2250"]:c16(),["SharedCodec2251"]:c17(),["SharedCodec2255"]:c18(),["SharedCodec2256"]:c19(),["SharedCodec2257"]:c20(),["SharedCodec2258"]:c21(),["SharedCodec2259"]:c22(),["SharedCodec2260"]:c23(),["SharedCodec2263"]:c24(),["SharedCodec2264"]:c25(),["SharedCodec2276"]:c26(),["SharedCodec2277"]:c27(),["SharedCodec2278"]:c28(),["SharedCodec2279"]:c29(),["SharedCodec2280"]:c30(),["SharedCodec2281"]:c31(),["SharedCodec47"]:c32(),["SharedCodec804"]:c33(),["SharedCodec805"]:c34(),["SharedCodec806"]:c35(),["SharedCodec807"]:c36(),["TaxCalculationRequestModel"]:c37(),["TaxComponentRequestModel"]:c38(),["TaxJurisdictionRequestModel"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
