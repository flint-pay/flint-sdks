import { d307 as c0 } from '../descriptors/data/16.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9359 as c1, d9342 as c17, d9343 as c18, d9344 as c19, d9345 as c20, d9346 as c21, d9347 as c22, d9348 as c23, d9349 as c24 } from '../descriptors/data/429.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9311 as c3 } from '../descriptors/data/427.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9330 as c4, d9331 as c5, d9326 as c6, d9332 as c7, d9333 as c8, d9334 as c9, d9335 as c10, d9336 as c11, d9337 as c12, d9338 as c13, d9339 as c14, d9340 as c15, d9341 as c16, d9327 as c25, d9328 as c26, d9329 as c27 } from '../descriptors/data/428.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9396 as c28, d9397 as c29 } from '../descriptors/data/431.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d307 as d307 } from '../descriptors/data/16.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d307;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec211"]:c3(),["SharedCodec428"]:c4(),["SharedCodec429"]:c5(),["SharedCodec430"]:c6(),["SharedCodec431"]:c7(),["SharedCodec432"]:c8(),["SharedCodec433"]:c9(),["SharedCodec434"]:c10(),["SharedCodec435"]:c11(),["SharedCodec436"]:c12(),["SharedCodec437"]:c13(),["SharedCodec438"]:c14(),["SharedCodec439"]:c15(),["SharedCodec440"]:c16(),["SharedCodec441"]:c17(),["SharedCodec442"]:c18(),["SharedCodec443"]:c19(),["SharedCodec444"]:c20(),["SharedCodec445"]:c21(),["SharedCodec446"]:c22(),["SharedCodec447"]:c23(),["SharedCodec448"]:c24(),["SharedCodec449"]:c25(),["SharedCodec450"]:c26(),["SharedCodec451"]:c27(),["SharedCodec455"]:c28(),["SharedCodec456"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
