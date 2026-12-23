// Small browser helpers shared by the page scripts.

/** A Mac with a keyboard and mouse. iPads also report a Mac, but have a touchscreen. */
export const isMac = /^Mac/.test(navigator.platform) && navigator.maxTouchPoints < 2;

/** A phone or tablet, where Wardlume can't be installed. */
export const isPhone = /Android|iPhone|iPad|iPod/.test(navigator.userAgent)
  || (/^Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);

/** Count an anonymous GoatCounter event: a name and nothing else. */
export function track(path: string, title: string) {
  (window as any).goatcounter?.count?.({ path, title, event: true });
}
