import { stores } from "../../data/stores.js?v=d0e51a959e1b";
import { providers } from "../../data/providers.js?v=d0e51a959e1b";
import { guideContent } from "../../data/guides.js?v=d0e51a959e1b";
import { checklistItems } from "../../data/checklist.js?v=d0e51a959e1b";
import { changelogEntries } from "../../data/changelog.js?v=d0e51a959e1b";
import { initNavigation } from "./navigation.js?v=d0e51a959e1b";
import { initProviders } from "./providers.js?v=d0e51a959e1b";
import { initGuides } from "./guides.js?v=d0e51a959e1b";
import { initChecklist } from "./checklist.js?v=d0e51a959e1b";
import { initCalculator } from "./calculator.js?v=d0e51a959e1b";
import { initStoreFinder } from "./stores.js?v=d0e51a959e1b";
import { initScrollControls } from "./scroll.js?v=d0e51a959e1b";
import { initChangelog } from "./changelog.js?v=d0e51a959e1b";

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
    key => guideView?.selectProvider(key),
    () => { guideView.showReceive(); navigation.navigate("beforehome"); },
  );
  guideView = initGuides(document, data.guideContent || guideContent, providerData,
    key => providerView.selectRegistration(key),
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
  return app;
}

if (typeof document !== "undefined" && typeof window !== "undefined")
  initApp(document, window);
