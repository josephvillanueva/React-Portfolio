import bantay from "./bantay.json";
import bayad from "./bayad.json";
import desensitizer from "./desensitizer.json";
import kain from "./kain.json";
import sapi from "./sapi.json";
import slotwise from "./slotwise.json";
import tanaw from "./tanaw.json";

// The screens are recordings of the real apps with made-up data. The videos and
// the .json files are generated together, so change them together.
const note = "The real app with made-up data, just tap along";
export const demos = {
  desensitizer: { demo: desensitizer, title: "Take the names out,", highlight: "then give it to AI", note },
  bantay: { demo: bantay, title: "Stop refreshing,", highlight: "it'll message you", note },
  tanaw: { demo: tanaw, title: "It asks first,", highlight: "and you can stop it", note },
  sapi: { demo: sapi, title: "Let it click,", highlight: "take over anytime", note },
  kain: { demo: kain, title: "Not eating?", highlight: "Someone else will", note },
  bayad: { demo: bayad, title: "From the bill", highlight: "to all settled up", note },
  slotwise: { demo: slotwise, title: "Pay on your phone,", highlight: "skip the kiosk", note },
};
