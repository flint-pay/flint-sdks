import { d9080 as c0 } from '../descriptors/data/409.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10054 as c1 } from '../descriptors/data/463.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10058 as c3, d10059 as c4, d10060 as c5, d10061 as c6, d10062 as c7, d10063 as c8, d10064 as c9, d10065 as c10, d10066 as c11, d10067 as c12, d10068 as c13, d10069 as c14, d10070 as c15, d10071 as c16, d10072 as c17, d10073 as c18, d10074 as c19 } from '../descriptors/data/464.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10075 as c20, d10076 as c21, d10077 as c22, d10078 as c23, d10079 as c24, d10080 as c25, d10081 as c26, d10082 as c27, d10083 as c28, d10090 as c34, d10091 as c35 } from '../descriptors/data/465.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9658 as c29 } from '../descriptors/data/443.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8904 as c30, d8905 as c31, d8906 as c32, d8907 as c33 } from '../descriptors/data/400.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10065 as d10065 } from '../descriptors/data/464.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10065;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2198"]:c11(),["SharedCodec2199"]:c12(),["SharedCodec2200"]:c13(),["SharedCodec2201"]:c14(),["SharedCodec2202"]:c15(),["SharedCodec2203"]:c16(),["SharedCodec2207"]:c17(),["SharedCodec2208"]:c18(),["SharedCodec2209"]:c19(),["SharedCodec2210"]:c20(),["SharedCodec2211"]:c21(),["SharedCodec2212"]:c22(),["SharedCodec2215"]:c23(),["SharedCodec2216"]:c24(),["SharedCodec2224"]:c25(),["SharedCodec2225"]:c26(),["SharedCodec2226"]:c27(),["SharedCodec2227"]:c28(),["SharedCodec229"]:c29(),["SharedCodec774"]:c30(),["SharedCodec775"]:c31(),["SharedCodec776"]:c32(),["SharedCodec777"]:c33(),["TaxComponentRequestModel"]:c34(),["TaxJurisdictionRequestModel"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
