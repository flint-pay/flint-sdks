import { d8673 as c0 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8923 as c2 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11860 as c3, d11861 as c4 } from '../descriptors/data/572.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9393 as c5, d9394 as c7, d9395 as c10, d9396 as c11, d9397 as c12 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9384 as c6, d9385 as c8, d9386 as c9 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8226 as c13 } from '../descriptors/data/348.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8595 as c14 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8226 as d8226 } from '../descriptors/data/348.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8226;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MetadataRequest"]:c0(),["MoneyValue"]:c1(),["OrderLineItemTaxRequest"]:c2(),["SharedCodec3250"]:c3(),["SharedCodec3251"]:c4(),["SharedCodec550"]:c5(),["SharedCodec551"]:c6(),["SharedCodec552"]:c7(),["SharedCodec553"]:c8(),["SharedCodec554"]:c9(),["SharedCodec566"]:c10(),["SharedCodec567"]:c11(),["SharedCodec568"]:c12(),["SubscriptionPlanLineItemInputBundle"]:c13(),["TextModifierRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionPlanLineItemInputBundle(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
