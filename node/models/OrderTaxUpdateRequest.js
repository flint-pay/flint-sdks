import { d9129 as c0 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10786 as c2 } from '../descriptors/data/507.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10794 as c3, d10797 as c11, d10806 as c26, d10807 as c27, d10808 as c28, d10809 as c29, d10810 as c30, d10811 as c31 } from '../descriptors/data/508.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10102 as c4, d10103 as c5, d10104 as c6, d10105 as c7, d10106 as c8, d10107 as c9, d10108 as c10, d10110 as c12, d10111 as c13, d10112 as c14, d10113 as c15, d10114 as c16, d10115 as c17 } from '../descriptors/data/466.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10116 as c18, d10117 as c19, d10118 as c20, d10119 as c21, d10120 as c22, d10121 as c23, d10122 as c24, d10123 as c25, d10134 as c38, d10135 as c39 } from '../descriptors/data/467.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8663 as c32 } from '../descriptors/data/384.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8952 as c33, d8953 as c34 } from '../descriptors/data/401.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8954 as c35, d8955 as c36 } from '../descriptors/data/402.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10890 as c37 } from '../descriptors/data/512.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10797 as d10797 } from '../descriptors/data/508.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10797;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2245"]:c12(),["SharedCodec2246"]:c13(),["SharedCodec2247"]:c14(),["SharedCodec2248"]:c15(),["SharedCodec2249"]:c16(),["SharedCodec2250"]:c17(),["SharedCodec2254"]:c18(),["SharedCodec2255"]:c19(),["SharedCodec2256"]:c20(),["SharedCodec2257"]:c21(),["SharedCodec2258"]:c22(),["SharedCodec2259"]:c23(),["SharedCodec2262"]:c24(),["SharedCodec2263"]:c25(),["SharedCodec2275"]:c26(),["SharedCodec2276"]:c27(),["SharedCodec2277"]:c28(),["SharedCodec2278"]:c29(),["SharedCodec2279"]:c30(),["SharedCodec2280"]:c31(),["SharedCodec44"]:c32(),["SharedCodec802"]:c33(),["SharedCodec803"]:c34(),["SharedCodec804"]:c35(),["SharedCodec805"]:c36(),["TaxCalculationRequestModel"]:c37(),["TaxComponentRequestModel"]:c38(),["TaxJurisdictionRequestModel"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
