import { d300 as c0 } from '../descriptors/data/15.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9402 as c1 } from '../descriptors/data/431.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9359 as c2, d9342 as c21, d9343 as c22, d9344 as c23, d9345 as c24, d9346 as c25, d9347 as c26, d9348 as c27, d9349 as c28 } from '../descriptors/data/429.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9406 as c3, d9408 as c4, d9409 as c5, d9418 as c7, d9419 as c8 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c6 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9330 as c9, d9331 as c10, d9332 as c11, d9333 as c12, d9334 as c13, d9335 as c14, d9336 as c15, d9337 as c16, d9338 as c17, d9339 as c18, d9340 as c19, d9341 as c20 } from '../descriptors/data/428.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d300 as d300 } from '../descriptors/data/15.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d300;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1476"]:c7(),["SharedCodec1477"]:c8(),["SharedCodec428"]:c9(),["SharedCodec429"]:c10(),["SharedCodec431"]:c11(),["SharedCodec432"]:c12(),["SharedCodec433"]:c13(),["SharedCodec434"]:c14(),["SharedCodec435"]:c15(),["SharedCodec436"]:c16(),["SharedCodec437"]:c17(),["SharedCodec438"]:c18(),["SharedCodec439"]:c19(),["SharedCodec440"]:c20(),["SharedCodec441"]:c21(),["SharedCodec442"]:c22(),["SharedCodec443"]:c23(),["SharedCodec444"]:c24(),["SharedCodec445"]:c25(),["SharedCodec446"]:c26(),["SharedCodec447"]:c27(),["SharedCodec448"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
