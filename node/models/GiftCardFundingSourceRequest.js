import { d897 as c0 } from '../descriptors/data/49.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9342 as c1, d9343 as c2, d9344 as c3, d9345 as c4, d9346 as c5, d9347 as c6, d9348 as c7, d9349 as c8, d9350 as c9 } from '../descriptors/data/428.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9351 as c10, d9352 as c11, d9353 as c12, d9354 as c13, d9355 as c14, d9356 as c15, d9357 as c16, d9358 as c17 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d897 as d897 } from '../descriptors/data/49.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d897;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec432"]:c1(),["SharedCodec433"]:c2(),["SharedCodec434"]:c3(),["SharedCodec435"]:c4(),["SharedCodec436"]:c5(),["SharedCodec437"]:c6(),["SharedCodec438"]:c7(),["SharedCodec439"]:c8(),["SharedCodec440"]:c9(),["SharedCodec441"]:c10(),["SharedCodec442"]:c11(),["SharedCodec443"]:c12(),["SharedCodec444"]:c13(),["SharedCodec445"]:c14(),["SharedCodec446"]:c15(),["SharedCodec447"]:c16(),["SharedCodec448"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
