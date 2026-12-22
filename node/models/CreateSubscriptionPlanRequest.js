import { d459 as c0 } from '../descriptors/data/28.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8682 as c1, d8683 as c2, d8673 as c5 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8684 as c3 } from '../descriptors/data/386.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9366 as c4, d9363 as c25, d9364 as c26, d9365 as c27 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c6 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8923 as c7 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9537 as c8 } from '../descriptors/data/434.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c9 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11860 as c10, d11861 as c11, d11862 as c12, d11863 as c13, d11864 as c14, d11865 as c15, d11866 as c16, d11859 as c33 } from '../descriptors/data/572.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9393 as c17, d9394 as c19, d9395 as c22, d9396 as c23, d9397 as c24 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9384 as c18, d9385 as c20, d9386 as c21 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11875 as c28, d11876 as c29, d11877 as c30, d11878 as c31, d11880 as c32, d11883 as c34, d11884 as c35 } from '../descriptors/data/574.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8595 as c36 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d459 as d459 } from '../descriptors/data/28.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d459;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec219"]:c8(),["SharedCodec220"]:c9(),["SharedCodec3250"]:c10(),["SharedCodec3251"]:c11(),["SharedCodec3252"]:c12(),["SharedCodec3253"]:c13(),["SharedCodec3255"]:c14(),["SharedCodec3256"]:c15(),["SharedCodec3257"]:c16(),["SharedCodec550"]:c17(),["SharedCodec551"]:c18(),["SharedCodec552"]:c19(),["SharedCodec553"]:c20(),["SharedCodec554"]:c21(),["SharedCodec566"]:c22(),["SharedCodec567"]:c23(),["SharedCodec568"]:c24(),["SharedCodec660"]:c25(),["SharedCodec661"]:c26(),["SharedCodec662"]:c27(),["SharedCodec677"]:c28(),["SharedCodec678"]:c29(),["SharedCodec679"]:c30(),["SharedCodec680"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
