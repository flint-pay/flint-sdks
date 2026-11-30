import { d1333 as c0 } from '../descriptors/data/66.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10195 as c1, d10196 as c2, d10197 as c3, d10198 as c4, d10199 as c5, d10200 as c6, d10201 as c7, d10202 as c8 } from '../descriptors/data/477.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10203 as c9, d10204 as c10 } from '../descriptors/data/478.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1333 as d1333 } from '../descriptors/data/66.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1333;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec1946"]:c1(),["SharedCodec1947"]:c2(),["SharedCodec1948"]:c3(),["SharedCodec1949"]:c4(),["SharedCodec1950"]:c5(),["SharedCodec1951"]:c6(),["SharedCodec1952"]:c7(),["SharedCodec1953"]:c8(),["SharedCodec1954"]:c9(),["SharedCodec1955"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
