import { d9359 as c0, d9342 as c18, d9343 as c19, d9344 as c20, d9345 as c21, d9346 as c22, d9347 as c23, d9348 as c24, d9349 as c25 } from '../descriptors/data/429.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9408 as c1, d9409 as c2, d9418 as c4, d9419 as c5 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c3 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9330 as c6, d9331 as c7, d9332 as c8, d9333 as c9, d9334 as c10, d9335 as c11, d9336 as c12, d9337 as c13, d9338 as c14, d9339 as c15, d9340 as c16, d9341 as c17 } from '../descriptors/data/428.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9409 as d9409 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9409;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1476"]:c4(),["SharedCodec1477"]:c5(),["SharedCodec428"]:c6(),["SharedCodec429"]:c7(),["SharedCodec431"]:c8(),["SharedCodec432"]:c9(),["SharedCodec433"]:c10(),["SharedCodec434"]:c11(),["SharedCodec435"]:c12(),["SharedCodec436"]:c13(),["SharedCodec437"]:c14(),["SharedCodec438"]:c15(),["SharedCodec439"]:c16(),["SharedCodec440"]:c17(),["SharedCodec441"]:c18(),["SharedCodec442"]:c19(),["SharedCodec443"]:c20(),["SharedCodec444"]:c21(),["SharedCodec445"]:c22(),["SharedCodec446"]:c23(),["SharedCodec447"]:c24(),["SharedCodec448"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
