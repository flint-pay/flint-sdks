import { d9144 as c0 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10801 as c2 } from '../descriptors/data/508.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10809 as c3, d10812 as c11, d10821 as c26, d10822 as c27, d10823 as c28, d10824 as c29, d10825 as c30, d10826 as c31 } from '../descriptors/data/509.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10124 as c4, d10125 as c5, d10126 as c6, d10127 as c7, d10128 as c8, d10129 as c9, d10130 as c10, d10132 as c12, d10133 as c13, d10134 as c14, d10135 as c15, d10136 as c16, d10137 as c17 } from '../descriptors/data/467.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10138 as c18, d10139 as c19, d10140 as c20, d10141 as c21, d10142 as c22, d10143 as c23, d10144 as c24, d10145 as c25, d10156 as c38, d10157 as c39 } from '../descriptors/data/468.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8678 as c32 } from '../descriptors/data/385.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8968 as c33, d8969 as c34, d8970 as c35 } from '../descriptors/data/402.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8971 as c36 } from '../descriptors/data/403.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10908 as c37 } from '../descriptors/data/513.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10812 as d10812 } from '../descriptors/data/509.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10812;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2249"]:c12(),["SharedCodec2250"]:c13(),["SharedCodec2251"]:c14(),["SharedCodec2252"]:c15(),["SharedCodec2253"]:c16(),["SharedCodec2254"]:c17(),["SharedCodec2258"]:c18(),["SharedCodec2259"]:c19(),["SharedCodec2260"]:c20(),["SharedCodec2261"]:c21(),["SharedCodec2262"]:c22(),["SharedCodec2263"]:c23(),["SharedCodec2266"]:c24(),["SharedCodec2267"]:c25(),["SharedCodec2279"]:c26(),["SharedCodec2280"]:c27(),["SharedCodec2281"]:c28(),["SharedCodec2282"]:c29(),["SharedCodec2283"]:c30(),["SharedCodec2284"]:c31(),["SharedCodec47"]:c32(),["SharedCodec804"]:c33(),["SharedCodec805"]:c34(),["SharedCodec806"]:c35(),["SharedCodec807"]:c36(),["TaxCalculationRequestModel"]:c37(),["TaxComponentRequestModel"]:c38(),["TaxJurisdictionRequestModel"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
