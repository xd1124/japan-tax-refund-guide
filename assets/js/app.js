import { stores } from "../../data/stores.js?v=6db153478ffc";
import { providers } from "../../data/providers.js?v=6db153478ffc";
import { guideContent } from "../../data/guides.js?v=6db153478ffc";
import { checklistItems } from "../../data/checklist.js?v=6db153478ffc";
import { changelogEntries } from "../../data/changelog.js?v=6db153478ffc";
import { initNavigation } from "./navigation.js?v=6db153478ffc";
import { initProviders } from "./providers.js?v=6db153478ffc";
import { initGuides } from "./guides.js?v=6db153478ffc";
import { initChecklist } from "./checklist.js?v=6db153478ffc";
import { initCalculator } from "./calculator.js?v=6db153478ffc";
import { initStoreFinder } from "./stores.js?v=6db153478ffc";
import { initScrollControls } from "./scroll.js?v=6db153478ffc";
import { initChangelog } from "./changelog.js?v=6db153478ffc";

import { initBeginner } from "./beginner.js?v=6db153478ffc";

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
