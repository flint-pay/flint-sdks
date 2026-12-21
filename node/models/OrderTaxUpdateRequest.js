import { d9144 as c0 } from '../descriptors/data/412.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10800 as c2 } from '../descriptors/data/508.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10808 as c3, d10811 as c11, d10820 as c26, d10821 as c27, d10822 as c28, d10823 as c29, d10824 as c30, d10825 as c31 } from '../descriptors/data/509.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10123 as c4, d10124 as c5, d10125 as c6, d10126 as c7, d10127 as c8, d10128 as c9, d10129 as c10, d10131 as c12, d10132 as c13, d10133 as c14, d10134 as c15, d10135 as c16, d10136 as c17 } from '../descriptors/data/467.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10137 as c18, d10138 as c19, d10139 as c20, d10140 as c21, d10141 as c22, d10142 as c23, d10143 as c24, d10144 as c25, d10155 as c38, d10156 as c39 } from '../descriptors/data/468.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8678 as c32 } from '../descriptors/data/385.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8968 as c33, d8969 as c34, d8970 as c35 } from '../descriptors/data/402.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8971 as c36 } from '../descriptors/data/403.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10907 as c37 } from '../descriptors/data/513.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10811 as d10811 } from '../descriptors/data/509.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10811;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2247"]:c12(),["SharedCodec2248"]:c13(),["SharedCodec2249"]:c14(),["SharedCodec2250"]:c15(),["SharedCodec2251"]:c16(),["SharedCodec2252"]:c17(),["SharedCodec2256"]:c18(),["SharedCodec2257"]:c19(),["SharedCodec2258"]:c20(),["SharedCodec2259"]:c21(),["SharedCodec2260"]:c22(),["SharedCodec2261"]:c23(),["SharedCodec2264"]:c24(),["SharedCodec2265"]:c25(),["SharedCodec2277"]:c26(),["SharedCodec2278"]:c27(),["SharedCodec2279"]:c28(),["SharedCodec2280"]:c29(),["SharedCodec2281"]:c30(),["SharedCodec2282"]:c31(),["SharedCodec47"]:c32(),["SharedCodec804"]:c33(),["SharedCodec805"]:c34(),["SharedCodec806"]:c35(),["SharedCodec807"]:c36(),["TaxCalculationRequestModel"]:c37(),["TaxComponentRequestModel"]:c38(),["TaxJurisdictionRequestModel"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
