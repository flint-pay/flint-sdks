import { d8796 as c0, d8794 as c10, d8795 as c11 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9123 as c1, d9124 as c4, d9128 as c5, d9120 as c8, d9121 as c9, d9125 as c12, d9126 as c13, d9127 as c14 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9787 as c2, d9789 as c3 } from '../descriptors/data/449.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9794 as c6 } from '../descriptors/data/450.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c7 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9789 as d9789 } from '../descriptors/data/449.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9789;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerImportEntryRequest"]:c3(),["CustomerOnAccountRequest"]:c4(),["DocumentTaxIDRequest"]:c5(),["ImportEntryRejection"]:c6(),["MetadataRequest"]:c7(),["SharedCodec1876"]:c8(),["SharedCodec1877"]:c9(),["SharedCodec2"]:c10(),["SharedCodec3"]:c11(),["SharedCodec427"]:c12(),["SharedCodec800"]:c13(),["TaxIdentityPatch"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomerImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
