import { d9129 as c0 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10098 as c1, d10102 as c3, d10103 as c4, d10104 as c5, d10105 as c6, d10106 as c7, d10107 as c8, d10108 as c9, d10109 as c10, d10110 as c11, d10111 as c12, d10112 as c13, d10113 as c14, d10114 as c15, d10115 as c16 } from '../descriptors/data/466.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10116 as c17, d10117 as c18, d10118 as c19, d10119 as c20, d10120 as c21, d10121 as c22, d10122 as c23, d10123 as c24, d10124 as c25, d10125 as c26, d10126 as c27, d10127 as c28, d10134 as c34, d10135 as c35 } from '../descriptors/data/467.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8663 as c29 } from '../descriptors/data/384.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8952 as c30, d8953 as c31 } from '../descriptors/data/401.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8954 as c32, d8955 as c33 } from '../descriptors/data/402.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10109 as d10109 } from '../descriptors/data/466.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10109;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2245"]:c11(),["SharedCodec2246"]:c12(),["SharedCodec2247"]:c13(),["SharedCodec2248"]:c14(),["SharedCodec2249"]:c15(),["SharedCodec2250"]:c16(),["SharedCodec2254"]:c17(),["SharedCodec2255"]:c18(),["SharedCodec2256"]:c19(),["SharedCodec2257"]:c20(),["SharedCodec2258"]:c21(),["SharedCodec2259"]:c22(),["SharedCodec2262"]:c23(),["SharedCodec2263"]:c24(),["SharedCodec2271"]:c25(),["SharedCodec2272"]:c26(),["SharedCodec2273"]:c27(),["SharedCodec2274"]:c28(),["SharedCodec44"]:c29(),["SharedCodec802"]:c30(),["SharedCodec803"]:c31(),["SharedCodec804"]:c32(),["SharedCodec805"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
