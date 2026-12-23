import { d9129 as c0 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10785 as c2 } from '../descriptors/data/506.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10793 as c3, d10796 as c11, d10805 as c26, d10806 as c27, d10807 as c28, d10808 as c29, d10809 as c30, d10810 as c31 } from '../descriptors/data/507.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10100 as c4, d10101 as c5, d10102 as c6, d10103 as c7, d10104 as c8, d10105 as c9, d10106 as c10, d10108 as c12, d10109 as c13, d10110 as c14, d10111 as c15, d10112 as c16, d10113 as c17 } from '../descriptors/data/465.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10114 as c18, d10115 as c19, d10116 as c20, d10117 as c21, d10118 as c22, d10119 as c23, d10120 as c24, d10121 as c25, d10132 as c38, d10133 as c39 } from '../descriptors/data/466.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8663 as c32 } from '../descriptors/data/384.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8952 as c33, d8953 as c34 } from '../descriptors/data/401.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8954 as c35, d8955 as c36 } from '../descriptors/data/402.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10889 as c37 } from '../descriptors/data/511.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10796 as d10796 } from '../descriptors/data/507.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10796;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2244"]:c12(),["SharedCodec2245"]:c13(),["SharedCodec2246"]:c14(),["SharedCodec2247"]:c15(),["SharedCodec2248"]:c16(),["SharedCodec2249"]:c17(),["SharedCodec2253"]:c18(),["SharedCodec2254"]:c19(),["SharedCodec2255"]:c20(),["SharedCodec2256"]:c21(),["SharedCodec2257"]:c22(),["SharedCodec2258"]:c23(),["SharedCodec2261"]:c24(),["SharedCodec2262"]:c25(),["SharedCodec2274"]:c26(),["SharedCodec2275"]:c27(),["SharedCodec2276"]:c28(),["SharedCodec2277"]:c29(),["SharedCodec2278"]:c30(),["SharedCodec2279"]:c31(),["SharedCodec44"]:c32(),["SharedCodec804"]:c33(),["SharedCodec805"]:c34(),["SharedCodec806"]:c35(),["SharedCodec807"]:c36(),["TaxCalculationRequestModel"]:c37(),["TaxComponentRequestModel"]:c38(),["TaxJurisdictionRequestModel"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
