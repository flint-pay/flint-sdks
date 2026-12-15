import { d9115 as c0 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10095 as c1, d10103 as c2, d10104 as c3, d10105 as c4, d10106 as c5 } from '../descriptors/data/466.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10107 as c6, d10108 as c7, d10109 as c8 } from '../descriptors/data/467.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8939 as c9, d8940 as c10, d8941 as c11 } from '../descriptors/data/401.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8942 as c12 } from '../descriptors/data/402.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10095 as d10095 } from '../descriptors/data/466.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10095;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2213"]:c2(),["SharedCodec2214"]:c3(),["SharedCodec2215"]:c4(),["SharedCodec2216"]:c5(),["SharedCodec2220"]:c6(),["SharedCodec2221"]:c7(),["SharedCodec2222"]:c8(),["SharedCodec786"]:c9(),["SharedCodec787"]:c10(),["SharedCodec788"]:c11(),["SharedCodec789"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
