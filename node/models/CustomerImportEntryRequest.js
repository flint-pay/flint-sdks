import { d8426 as c0, d8424 as c10, d8425 as c11 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8752 as c1, d8753 as c4, d8757 as c5, d8749 as c8, d8750 as c9, d8754 as c12, d8755 as c13, d8756 as c14 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9417 as c2, d9419 as c3 } from '../descriptors/data/432.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9424 as c6 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c7 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9419 as d9419 } from '../descriptors/data/432.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9419;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerImportEntryRequest"]:c3(),["CustomerOnAccountRequest"]:c4(),["DocumentTaxIDRequest"]:c5(),["ImportEntryRejection"]:c6(),["MetadataRequest"]:c7(),["SharedCodec1817"]:c8(),["SharedCodec1818"]:c9(),["SharedCodec2"]:c10(),["SharedCodec3"]:c11(),["SharedCodec378"]:c12(),["SharedCodec746"]:c13(),["TaxIdentityPatch"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomerImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
