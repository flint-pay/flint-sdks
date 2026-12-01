import { d301 as c0 } from '../descriptors/data/15.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c1 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c2 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9339 as c3, d9340 as c4, d9335 as c5, d9341 as c6, d9342 as c7, d9343 as c8, d9344 as c9, d9345 as c10, d9346 as c11, d9347 as c12, d9348 as c13, d9349 as c14, d9350 as c15, d9336 as c24, d9337 as c25, d9338 as c26 } from '../descriptors/data/428.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9351 as c16, d9352 as c17, d9353 as c18, d9354 as c19, d9355 as c20, d9356 as c21, d9357 as c22, d9358 as c23 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d301 as d301 } from '../descriptors/data/15.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d301;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardLoadRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec211"]:c2(),["SharedCodec428"]:c3(),["SharedCodec429"]:c4(),["SharedCodec430"]:c5(),["SharedCodec431"]:c6(),["SharedCodec432"]:c7(),["SharedCodec433"]:c8(),["SharedCodec434"]:c9(),["SharedCodec435"]:c10(),["SharedCodec436"]:c11(),["SharedCodec437"]:c12(),["SharedCodec438"]:c13(),["SharedCodec439"]:c14(),["SharedCodec440"]:c15(),["SharedCodec441"]:c16(),["SharedCodec442"]:c17(),["SharedCodec443"]:c18(),["SharedCodec444"]:c19(),["SharedCodec445"]:c20(),["SharedCodec446"]:c21(),["SharedCodec447"]:c22(),["SharedCodec448"]:c23(),["SharedCodec449"]:c24(),["SharedCodec450"]:c25(),["SharedCodec451"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardLoadRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
