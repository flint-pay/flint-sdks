import { d9129 as c0 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10096 as c1, d10100 as c3, d10101 as c4, d10102 as c5, d10103 as c6, d10104 as c7, d10105 as c8, d10106 as c9, d10107 as c10, d10108 as c11, d10109 as c12, d10110 as c13, d10111 as c14, d10112 as c15, d10113 as c16 } from '../descriptors/data/465.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10114 as c17, d10115 as c18, d10116 as c19, d10117 as c20, d10118 as c21, d10119 as c22, d10120 as c23, d10121 as c24, d10122 as c25, d10123 as c26, d10124 as c27, d10125 as c28, d10132 as c34, d10133 as c35 } from '../descriptors/data/466.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8663 as c29 } from '../descriptors/data/384.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8952 as c30, d8953 as c31 } from '../descriptors/data/401.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8954 as c32, d8955 as c33 } from '../descriptors/data/402.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10107 as d10107 } from '../descriptors/data/465.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10107;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2244"]:c11(),["SharedCodec2245"]:c12(),["SharedCodec2246"]:c13(),["SharedCodec2247"]:c14(),["SharedCodec2248"]:c15(),["SharedCodec2249"]:c16(),["SharedCodec2253"]:c17(),["SharedCodec2254"]:c18(),["SharedCodec2255"]:c19(),["SharedCodec2256"]:c20(),["SharedCodec2257"]:c21(),["SharedCodec2258"]:c22(),["SharedCodec2261"]:c23(),["SharedCodec2262"]:c24(),["SharedCodec2270"]:c25(),["SharedCodec2271"]:c26(),["SharedCodec2272"]:c27(),["SharedCodec2273"]:c28(),["SharedCodec44"]:c29(),["SharedCodec804"]:c30(),["SharedCodec805"]:c31(),["SharedCodec806"]:c32(),["SharedCodec807"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
