import { d9144 as c0 } from '../descriptors/data/412.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10119 as c1, d10123 as c3, d10124 as c4, d10125 as c5, d10126 as c6, d10127 as c7, d10128 as c8, d10129 as c9, d10130 as c10, d10131 as c11, d10132 as c12, d10133 as c13, d10134 as c14, d10135 as c15, d10136 as c16 } from '../descriptors/data/467.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10137 as c17, d10138 as c18, d10139 as c19, d10140 as c20, d10141 as c21, d10142 as c22, d10143 as c23, d10144 as c24, d10145 as c25, d10146 as c26, d10147 as c27, d10148 as c28, d10155 as c34, d10156 as c35 } from '../descriptors/data/468.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8678 as c29 } from '../descriptors/data/385.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8968 as c30, d8969 as c31, d8970 as c32 } from '../descriptors/data/402.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8971 as c33 } from '../descriptors/data/403.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10130 as d10130 } from '../descriptors/data/467.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10130;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2247"]:c11(),["SharedCodec2248"]:c12(),["SharedCodec2249"]:c13(),["SharedCodec2250"]:c14(),["SharedCodec2251"]:c15(),["SharedCodec2252"]:c16(),["SharedCodec2256"]:c17(),["SharedCodec2257"]:c18(),["SharedCodec2258"]:c19(),["SharedCodec2259"]:c20(),["SharedCodec2260"]:c21(),["SharedCodec2261"]:c22(),["SharedCodec2264"]:c23(),["SharedCodec2265"]:c24(),["SharedCodec2273"]:c25(),["SharedCodec2274"]:c26(),["SharedCodec2275"]:c27(),["SharedCodec2276"]:c28(),["SharedCodec47"]:c29(),["SharedCodec804"]:c30(),["SharedCodec805"]:c31(),["SharedCodec806"]:c32(),["SharedCodec807"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
