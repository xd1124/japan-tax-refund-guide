import { stores } from "../../data/stores.js?v=8092c6691aed";
import { providers } from "../../data/providers.js?v=8092c6691aed";
import { guideContent } from "../../data/guides.js?v=8092c6691aed";
import { checklistItems } from "../../data/checklist.js?v=8092c6691aed";
import { changelogEntries } from "../../data/changelog.js?v=8092c6691aed";
import { initNavigation } from "./navigation.js?v=8092c6691aed";
import { initProviders } from "./providers.js?v=8092c6691aed";
import { initGuides } from "./guides.js?v=8092c6691aed";
import { initChecklist } from "./checklist.js?v=8092c6691aed";
import { initCalculator } from "./calculator.js?v=8092c6691aed";
import { initStoreFinder } from "./stores.js?v=8092c6691aed";
import { initScrollControls } from "./scroll.js?v=8092c6691aed";
import { initChangelog } from "./changelog.js?v=8092c6691aed";

import { initBeginner } from "./beginner.js?v=8092c6691aed";

const initialized = new WeakMap();
export function initApp(document, window, data = {}) {
  if (initialized.has(document)) return initialized.get(document);
  let storage;
  try {
    storage = window.localStorage;
  } catch {
    /* Privacy settings can block access. */
  }
  const calculator = initCalculator(document, {
    storage,
    fetchRate: (...args) => window.fetch(...args),
  });
  let storeFinder;
  const navigation = initNavigation(document, window, (page) => {
    if (page === "summary") calculator.refresh();
    storeFinder?.enter(page);
  });
  const providerData = data.providers || providers;
  let guideView;
  const providerView = initProviders(document, providerData,
    () => {},
    () => { guideView.showReceive(); navigation.navigate("beforehome"); },
  );
  guideView = initGuides(document, data.guideContent || guideContent, providerData,
    () => { guideView.showRegistration(); navigation.navigate("afterbuy"); },
  );
  initChecklist(document, storage, data.checklistItems || checklistItems);
  storeFinder = initStoreFinder(
    document,
    data.stores || stores,
    providerData,
    navigation.navigate,
    providerView.select,
  );
  initScrollControls(document, window);
  initChangelog(document, data.changelogEntries || changelogEntries);
  const app = { navigation, calculator };
  initialized.set(document, app);
  navigation.start();
  initBeginner(document, window, storage, navigation, guideView);
  return app;
}

if (typeof document !== "undefined" && typeof window !== "undefined")
  initApp(document, window);
