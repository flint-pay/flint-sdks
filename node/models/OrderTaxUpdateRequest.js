import { d9080 as c0 } from '../descriptors/data/409.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10730 as c2 } from '../descriptors/data/504.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10738 as c3, d10740 as c11, d10750 as c26, d10751 as c27, d10752 as c28, d10753 as c29, d10754 as c30 } from '../descriptors/data/505.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10058 as c4, d10059 as c5, d10060 as c6, d10061 as c7, d10062 as c8, d10063 as c9, d10064 as c10, d10066 as c12, d10067 as c13, d10068 as c14, d10069 as c15, d10070 as c16, d10071 as c17, d10072 as c18, d10073 as c19, d10074 as c20 } from '../descriptors/data/464.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10075 as c21, d10076 as c22, d10077 as c23, d10078 as c24, d10079 as c25, d10090 as c38, d10091 as c39 } from '../descriptors/data/465.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10755 as c31 } from '../descriptors/data/506.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9658 as c32 } from '../descriptors/data/443.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8904 as c33, d8905 as c34 } from '../descriptors/data/399.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8906 as c35, d8907 as c36 } from '../descriptors/data/400.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10833 as c37 } from '../descriptors/data/509.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10740 as d10740 } from '../descriptors/data/505.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10740;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2198"]:c12(),["SharedCodec2199"]:c13(),["SharedCodec2200"]:c14(),["SharedCodec2201"]:c15(),["SharedCodec2202"]:c16(),["SharedCodec2203"]:c17(),["SharedCodec2207"]:c18(),["SharedCodec2208"]:c19(),["SharedCodec2209"]:c20(),["SharedCodec2210"]:c21(),["SharedCodec2211"]:c22(),["SharedCodec2212"]:c23(),["SharedCodec2215"]:c24(),["SharedCodec2216"]:c25(),["SharedCodec2228"]:c26(),["SharedCodec2229"]:c27(),["SharedCodec2230"]:c28(),["SharedCodec2231"]:c29(),["SharedCodec2232"]:c30(),["SharedCodec2233"]:c31(),["SharedCodec229"]:c32(),["SharedCodec774"]:c33(),["SharedCodec775"]:c34(),["SharedCodec776"]:c35(),["SharedCodec777"]:c36(),["TaxCalculationRequestModel"]:c37(),["TaxComponentRequestModel"]:c38(),["TaxJurisdictionRequestModel"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
