import { d9115 as c0 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10089 as c1, d10093 as c3, d10094 as c4, d10095 as c5, d10096 as c6, d10097 as c7, d10098 as c8, d10099 as c9, d10100 as c10, d10101 as c11, d10102 as c12, d10103 as c13, d10104 as c14, d10105 as c15, d10106 as c16 } from '../descriptors/data/466.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10107 as c17, d10108 as c18, d10109 as c19, d10110 as c20, d10111 as c21, d10112 as c22, d10113 as c23, d10114 as c24, d10115 as c25, d10116 as c26, d10117 as c27, d10118 as c28, d10125 as c34, d10126 as c35 } from '../descriptors/data/467.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9693 as c29 } from '../descriptors/data/445.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8939 as c30, d8940 as c31, d8941 as c32 } from '../descriptors/data/401.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8942 as c33 } from '../descriptors/data/402.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10100 as d10100 } from '../descriptors/data/466.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10100;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2211"]:c11(),["SharedCodec2212"]:c12(),["SharedCodec2213"]:c13(),["SharedCodec2214"]:c14(),["SharedCodec2215"]:c15(),["SharedCodec2216"]:c16(),["SharedCodec2220"]:c17(),["SharedCodec2221"]:c18(),["SharedCodec2222"]:c19(),["SharedCodec2223"]:c20(),["SharedCodec2224"]:c21(),["SharedCodec2225"]:c22(),["SharedCodec2228"]:c23(),["SharedCodec2229"]:c24(),["SharedCodec2237"]:c25(),["SharedCodec2238"]:c26(),["SharedCodec2239"]:c27(),["SharedCodec2240"]:c28(),["SharedCodec229"]:c29(),["SharedCodec786"]:c30(),["SharedCodec787"]:c31(),["SharedCodec788"]:c32(),["SharedCodec789"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
