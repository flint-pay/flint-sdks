import { d8796 as c0, d8794 as c8, d8795 as c9 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9123 as c1, d9124 as c3, d9128 as c4, d9120 as c6, d9121 as c7, d9125 as c10, d9126 as c11, d9127 as c12 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9787 as c2 } from '../descriptors/data/449.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c5 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9787 as d9787 } from '../descriptors/data/449.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9787;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerOnAccountRequest"]:c3(),["DocumentTaxIDRequest"]:c4(),["MetadataRequest"]:c5(),["SharedCodec1876"]:c6(),["SharedCodec1877"]:c7(),["SharedCodec2"]:c8(),["SharedCodec3"]:c9(),["SharedCodec427"]:c10(),["SharedCodec800"]:c11(),["TaxIdentityPatch"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
