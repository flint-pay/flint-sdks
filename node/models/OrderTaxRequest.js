import { d9144 as c0 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10120 as c1, d10124 as c3, d10125 as c4, d10126 as c5, d10127 as c6, d10128 as c7, d10129 as c8, d10130 as c9, d10131 as c10, d10132 as c11, d10133 as c12, d10134 as c13, d10135 as c14, d10136 as c15, d10137 as c16 } from '../descriptors/data/467.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10138 as c17, d10139 as c18, d10140 as c19, d10141 as c20, d10142 as c21, d10143 as c22, d10144 as c23, d10145 as c24, d10146 as c25, d10147 as c26, d10148 as c27, d10149 as c28, d10156 as c34, d10157 as c35 } from '../descriptors/data/468.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8678 as c29 } from '../descriptors/data/385.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8968 as c30, d8969 as c31, d8970 as c32 } from '../descriptors/data/402.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8971 as c33 } from '../descriptors/data/403.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10131 as d10131 } from '../descriptors/data/467.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10131;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2249"]:c11(),["SharedCodec2250"]:c12(),["SharedCodec2251"]:c13(),["SharedCodec2252"]:c14(),["SharedCodec2253"]:c15(),["SharedCodec2254"]:c16(),["SharedCodec2258"]:c17(),["SharedCodec2259"]:c18(),["SharedCodec2260"]:c19(),["SharedCodec2261"]:c20(),["SharedCodec2262"]:c21(),["SharedCodec2263"]:c22(),["SharedCodec2266"]:c23(),["SharedCodec2267"]:c24(),["SharedCodec2275"]:c25(),["SharedCodec2276"]:c26(),["SharedCodec2277"]:c27(),["SharedCodec2278"]:c28(),["SharedCodec47"]:c29(),["SharedCodec804"]:c30(),["SharedCodec805"]:c31(),["SharedCodec806"]:c32(),["SharedCodec807"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
