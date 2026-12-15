import { d9115 as c0 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10768 as c2 } from '../descriptors/data/507.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10776 as c3, d10779 as c11, d10789 as c26, d10790 as c27, d10791 as c28, d10792 as c29, d10793 as c30 } from '../descriptors/data/508.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10093 as c4, d10094 as c5, d10095 as c6, d10096 as c7, d10097 as c8, d10098 as c9, d10099 as c10, d10101 as c12, d10102 as c13, d10103 as c14, d10104 as c15, d10105 as c16, d10106 as c17 } from '../descriptors/data/466.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10107 as c18, d10108 as c19, d10109 as c20, d10110 as c21, d10111 as c22, d10112 as c23, d10113 as c24, d10114 as c25, d10125 as c38, d10126 as c39 } from '../descriptors/data/467.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10794 as c31 } from '../descriptors/data/509.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9693 as c32 } from '../descriptors/data/445.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8939 as c33, d8940 as c34, d8941 as c35 } from '../descriptors/data/401.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8942 as c36 } from '../descriptors/data/402.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10873 as c37 } from '../descriptors/data/512.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10779 as d10779 } from '../descriptors/data/508.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10779;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2211"]:c12(),["SharedCodec2212"]:c13(),["SharedCodec2213"]:c14(),["SharedCodec2214"]:c15(),["SharedCodec2215"]:c16(),["SharedCodec2216"]:c17(),["SharedCodec2220"]:c18(),["SharedCodec2221"]:c19(),["SharedCodec2222"]:c20(),["SharedCodec2223"]:c21(),["SharedCodec2224"]:c22(),["SharedCodec2225"]:c23(),["SharedCodec2228"]:c24(),["SharedCodec2229"]:c25(),["SharedCodec2241"]:c26(),["SharedCodec2242"]:c27(),["SharedCodec2243"]:c28(),["SharedCodec2244"]:c29(),["SharedCodec2245"]:c30(),["SharedCodec2246"]:c31(),["SharedCodec229"]:c32(),["SharedCodec786"]:c33(),["SharedCodec787"]:c34(),["SharedCodec788"]:c35(),["SharedCodec789"]:c36(),["TaxCalculationRequestModel"]:c37(),["TaxComponentRequestModel"]:c38(),["TaxJurisdictionRequestModel"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
