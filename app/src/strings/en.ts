// Entity. The English string table (D-006): every text the interface shows. Its keys are the closed
// set of keys (StringKey), so a text asked for by a missing key does not compile.
export const en = {
  'app.title': 'Ballistic Calculator',
  'skeleton.drop500': 'Reference drop at 500 yd, in',
} as const;

export type StringKey = keyof typeof en;
