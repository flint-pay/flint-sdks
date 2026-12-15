import { d8783 as c0, d8781 as c8, d8782 as c9 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9109 as c1, d9110 as c3, d9114 as c4, d9106 as c6, d9107 as c7, d9111 as c10, d9112 as c11, d9113 as c12 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9780 as c2 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c5 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9780 as d9780 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9780;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerOnAccountRequest"]:c3(),["DocumentTaxIDRequest"]:c4(),["MetadataRequest"]:c5(),["SharedCodec1859"]:c6(),["SharedCodec1860"]:c7(),["SharedCodec2"]:c8(),["SharedCodec3"]:c9(),["SharedCodec409"]:c10(),["SharedCodec782"]:c11(),["TaxIdentityPatch"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
