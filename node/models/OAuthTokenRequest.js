import { d1333 as c0 } from '../descriptors/data/66.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10205 as c1, d10206 as c2, d10207 as c3, d10208 as c4, d10209 as c5, d10210 as c6, d10211 as c7, d10212 as c8 } from '../descriptors/data/477.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10213 as c9, d10214 as c10 } from '../descriptors/data/478.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1333 as d1333 } from '../descriptors/data/66.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1333;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec1946"]:c1(),["SharedCodec1947"]:c2(),["SharedCodec1948"]:c3(),["SharedCodec1949"]:c4(),["SharedCodec1950"]:c5(),["SharedCodec1951"]:c6(),["SharedCodec1952"]:c7(),["SharedCodec1953"]:c8(),["SharedCodec1954"]:c9(),["SharedCodec1955"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
