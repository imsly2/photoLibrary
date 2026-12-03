(function () {
  const main = document.getElementById("grid");
  const viewer = document.getElementById("viewer");
  const viewerImage = document.getElementById("viewer-image");
  const viewerOriginal = document.getElementById("viewer-original");
  const viewerVideo = document.getElementById("viewer-video");
  const viewerBack = document.getElementById("viewer-back");
  const viewerCrumb = document.getElementById("viewer-crumb");
  const viewerSource = document.getElementById("viewer-source");
  const viewerPrev = document.getElementById("viewer-prev");
  const viewerNext = document.getElementById("viewer-next");
  const viewerZoomSlider = document.getElementById("viewer-zoom-slider");
  const viewerRotate = document.getElementById("viewer-rotate");
  const viewerFavorite = document.getElementById("viewer-favorite");
  const viewerSlideshow = document.getElementById("viewer-slideshow");
  const viewerFullscreen = document.getElementById("viewer-fullscreen");
  const viewerInfo = document.getElementById("viewer-info");
  const viewerInfoPanel = document.getElementById("viewer-info-panel");
  const viewerFacts = document.getElementById("viewer-facts");
  const slideshowEmpty = document.getElementById("slideshow-empty");
  const unavailableBanner = document.getElementById("unavailable-banner");
  const disconnectedBanner = document.getElementById("disconnected-banner");
  const reconnectRetry = document.getElementById("reconnect-retry");
  const addBrowse = document.getElementById("add-browse");
  const viewerPlaceholder = document.getElementById("viewer-placeholder");
  const revealOriginalBtn = document.getElementById("reveal-original");
  const locateOriginalBtn = document.getElementById("locate-original");
  const openOriginalBtn = document.getElementById("open-original");
  const viewerFitBtn = document.getElementById("viewer-fit");
  const viewerFillBtn = document.getElementById("viewer-fill");
  const keyboardHelp = document.getElementById("keyboard-help");
  const keyboardHelpClose = document.getElementById("keyboard-help-close");
  const revealError = document.getElementById("reveal-error");
  const playPreviewBtn = document.getElementById("play-preview");
  const viewerScrubWrap = document.getElementById("viewer-scrub-wrap");
  const viewerScrub = document.getElementById("viewer-scrub");
  const viewerScrubTime = document.getElementById("viewer-scrub-time");
  const viewerMute = document.getElementById("viewer-mute");
  const viewerVolumeSlider = document.getElementById("viewer-volume");
  const updateLibraryBtn = document.getElementById("update-library");
  const updateStatus = document.getElementById("update-status");
  const libraryVersion = document.getElementById("library-version");
  const searchInput = document.getElementById("search");
  const searchChips = document.getElementById("search-chips");
  const languageSelect = document.getElementById("language");
  const I18N = window.LibraryI18n || {
    t: function (key) { return key; },
    setLanguage: function () { return "en"; },
    getLanguage: function () { return "en"; },
    applyStatic: function () {},
    queueLabel: function (id, fallback) { return fallback || id; },
    formatDateGroup: function (key) { return key; },
    normalize: function (code) { return code === "zh-Hans" ? "zh-Hans" : "en"; },
  };
  function t(key, vars) {
    return I18N.t(key, vars);
  }
  // Thumb version from the catalog index; fall back so older fixtures still cache-bust.
  const MEDIA_CACHE_KEY = "2";
  function mediaCacheVersion(itemId) {
    const index = itemIndexById[itemId];
    const item = index != null ? items[index] : (extraById && extraById[itemId]);
    if (item && item.thumbV != null && item.thumbV !== "") {
      return String(item.thumbV);
    }
    return MEDIA_CACHE_KEY;
  }
  function mediaUrl(itemId, which, extra) {
    return "/api/media/" + encodeURIComponent(itemId) + "?which=" + which + (extra || "") + "&v=" + mediaCacheVersion(itemId);
  }
  const inspector = document.getElementById("inspector");
  const inspectorName = document.getElementById("inspector-name");
  const inspectorCount = document.getElementById("inspector-count");
  const inspectorFiles = document.getElementById("inspector-filenames");
  const peopleLabels = document.getElementById("viewer-people");
  const placeLabels = document.getElementById("viewer-place");
  const thingsLabels = document.getElementById("viewer-things");
  const personField = document.getElementById("person-field");
  const placeField = document.getElementById("place-field");
  const thingField = document.getElementById("thing-field");
  const annotateError = document.getElementById("annotate-error");
  const addFolderBtn = document.getElementById("add-folder-btn");
  const addDialog = document.getElementById("add-folder");
  const addPath = document.getElementById("add-path");
  const addSubmit = document.getElementById("add-submit");
  const addCancel = document.getElementById("add-cancel");
  const addError = document.getElementById("add-error");
  const sortSelect = document.getElementById("sort");
  const dirSelect = document.getElementById("dir");
  const sortPresentable = document.getElementById("sort-presentable");
  const sizeSlider = document.getElementById("size-slider");
  const dateGroupSelect = document.getElementById("date-group");
  const viewerZoomPct = document.getElementById("viewer-zoom-pct");
  const filterAll = document.getElementById("filter-all");
  const filterPhotos = document.getElementById("filter-photos");
  const filterVideos = document.getElementById("filter-videos");
  const filterFavorites = document.getElementById("filter-favorites");
  const filterWithPeople = document.getElementById("filter-with-people");
  const filterRecent = document.getElementById("filter-recent");
  const filterFolder = document.getElementById("filter-folder");
  const filterBar = document.getElementById("filter-bar");
  const activeFilters = document.getElementById("active-filters");
  const clearFiltersBtn = document.getElementById("clear-filters");
  const arrangeSelect = document.getElementById("arrange");
  const tagNewInput = document.getElementById("tag-new");
  const tagCreateBtn = document.getElementById("tag-create");
  const tagPick = document.getElementById("tag-pick");
  const tagApplyBtn = document.getElementById("tag-apply");
  const tagRemoveBtn = document.getElementById("tag-remove");
  const tagsList = document.getElementById("tags-list");
  const tagsEmpty = document.getElementById("tags-empty");
  const viewerTags = document.getElementById("viewer-tags");
  const removeItemBtn = document.getElementById("remove-item");
  const deleteFileBtn = document.getElementById("delete-file");
  const selectionBar = document.getElementById("selection-bar");
  const selectionCount = document.getElementById("selection-count");
  const selectionFavoriteBtn = document.getElementById("selection-favorite");
  const selectionCompareBtn = document.getElementById("selection-compare");
  const selectionMoveBtn = document.getElementById("selection-move");
  const selectionRemoveBtn = document.getElementById("selection-remove");
  const selectionClearBtn = document.getElementById("selection-clear");
  const moveFolder = document.getElementById("move-folder");
  const moveFolderSources = document.getElementById("move-folder-sources");
  const moveFolderPath = document.getElementById("move-folder-path");
  const moveFolderBrowse = document.getElementById("move-folder-browse");
  const moveFolderConfirm = document.getElementById("move-folder-confirm");
  const moveFolderError = document.getElementById("move-folder-error");
  const moveFolderReport = document.getElementById("move-folder-report");
  const moveFolderCancel = document.getElementById("move-folder-cancel");
  const moveFolderOk = document.getElementById("move-folder-ok");
  const filterStars = document.getElementById("filter-stars");
  const filterPicks = document.getElementById("filter-picks");
  const filterHideRejects = document.getElementById("filter-hide-rejects");
  const filterBlurry = document.getElementById("filter-blurry");
  const viewerRating = document.getElementById("viewer-rating");
  const viewerPick = document.getElementById("viewer-pick");
  const viewerReject = document.getElementById("viewer-reject");
  const ratingWeightsReset = document.getElementById("rating-weights-reset");
  const filterDuplicatesBtn = document.getElementById("filter-duplicates");
  const duplicateCompare = document.getElementById("duplicate-compare");
  const duplicateCompareSides = document.getElementById("duplicate-compare-sides");
  const duplicateCompareEmpty = document.getElementById("duplicate-compare-empty");
  const duplicateCompareMeta = document.getElementById("duplicate-compare-meta");
  const duplicateCompareNav = document.getElementById("duplicate-compare-nav");
  const duplicateCompareIndex = document.getElementById("duplicate-compare-index");
  const duplicateComparePrev = document.getElementById("duplicate-compare-prev");
  const duplicateCompareNext = document.getElementById("duplicate-compare-next");
  const duplicateCompareApply = document.getElementById("duplicate-compare-apply");
  const duplicateCompareCancel = document.getElementById("duplicate-compare-cancel");
  const confirmRemoveTitle = document.getElementById("confirm-remove-title");
  const confirmRemoveHelp = document.getElementById("confirm-remove-help");
  const scanStatus = document.getElementById("scan-status");
  const scanStatusText = document.getElementById("scan-status-text");
  const scanErrorText = document.getElementById("scan-error-text");
  const scanRetry = document.getElementById("scan-retry");
  const confirmRemove = document.getElementById("confirm-remove");
  const confirmDeleteFile = document.getElementById("confirm-delete-file");
  const viewLibrary = document.getElementById("view-library");
  const viewGlobe = document.getElementById("view-globe");
  const viewSettings = document.getElementById("view-settings");
  const settingsView = document.getElementById("settings-view");
  const settingsSources = document.getElementById("settings-sources");
  const settingsSourcesEmpty = document.getElementById("settings-sources-empty");
  const settingsAddFolder = document.getElementById("settings-add-folder");
  const settingsRenditionNote = document.getElementById("settings-rendition-note");
  const confirmRemoveSource = document.getElementById("confirm-remove-source");
  const workspace = document.querySelector(".workspace");
  const globeView = document.getElementById("globe-view");
  const librarySide = document.getElementById("library-side");
  const librarySplitter = document.getElementById("library-splitter");
  const previewSplitter = document.getElementById("preview-splitter");
  const sideCollapse = document.getElementById("side-collapse");
  const peopleToggle = document.getElementById("people-toggle");
  const tagsToggle = document.getElementById("tags-toggle");
  const sideVsplit = document.getElementById("side-vsplit");
  const peopleList = document.getElementById("people-list");
  const peopleEmpty = document.getElementById("people-empty");
  const personProfile = document.getElementById("person-profile");
  const personNameInput = document.getElementById("person-name");
  const personFaces = document.getElementById("person-faces");
  const peopleMergeBtn = document.getElementById("people-merge");
  const peopleReviewBtn = document.getElementById("people-review");
  const confirmMerge = document.getElementById("confirm-merge");
  const confirmMergeTitle = document.getElementById("confirm-merge-title");
  const confirmMergeHelp = document.getElementById("confirm-merge-help");
  const mergeWizard = document.getElementById("merge-wizard");
  const mergeWizardProgress = document.getElementById("merge-wizard-progress");
  const mergeWizardKeepFace = document.getElementById("merge-wizard-keep-face");
  const mergeWizardDropFace = document.getElementById("merge-wizard-drop-face");
  const mergeWizardKeepName = document.getElementById("merge-wizard-keep-name");
  const mergeWizardDropName = document.getElementById("merge-wizard-drop-name");
  const viewerStack = document.getElementById("viewer-stack");
  const viewerPrintBtn = document.getElementById("viewer-print");
  const printSheet = document.getElementById("print-sheet");
  const printImage = document.getElementById("print-image");
  const viewerFaceCrops = document.getElementById("viewer-face-crops");
  const jobsStatus = document.getElementById("jobs-status");
  const jobsServe = document.getElementById("jobs-serve");
  let lastActivity = null;
  const jobsQueues = document.getElementById("jobs-queues");
  const jobsFolders = document.getElementById("jobs-folders");
  const jobsFolderHint = document.getElementById("jobs-folder-hint");
  const jobsPause = document.getElementById("jobs-pause");
  const jobsResume = document.getElementById("jobs-resume");
  const jobsRerunFaces = document.getElementById("jobs-rerun-faces");
  if (!main || !viewer || !viewerImage || !viewerVideo || !addFolderBtn || !addDialog) {
    return;
  }
  if (!unavailableBanner || !viewerPlaceholder || !playPreviewBtn || !viewerBack) {
    return;
  }
  if (!viewerPrev || !viewerNext || !viewerZoomSlider || !viewerRotate) {
    return;
  }
  if (!viewerFavorite || !revealOriginalBtn || !openOriginalBtn || !viewerInfo || !viewerInfoPanel) {
    return;
  }
  if (!viewerSlideshow || !viewerFullscreen || !viewerFacts || !slideshowEmpty) {
    return;
  }

  const PLACEHOLDER = "Preview is not available";
  const LEVELS = ["years", "months", "days", "all"];
  const DATE_MODES = ["years", "months", "days", "off"];
  const SIZE_STEPS = [36, 48, 72, 104, 144, 192, 256, 336, 420, 520];
  const DEFAULT_SIZE = { years: 2, months: 3, days: 5, all: 8 };
  const HEART_MIN = 144;
  const PLAY_ICON = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 2.1v7.8L10.2 6z"/></svg>';
  const HEART_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13.4S2.6 10 1.5 7.1C.6 5.1 1.6 3 3.8 3c1.2 0 2 .7 2.3 1.2C6.4 3.7 7.2 3 8.4 3c2.2 0 3.2 2.1 2.3 4.1C9.6 10 8 13.4 8 13.4z"/></svg>';
  const SLIDESHOW_MS = 5000;

  let settings = {
    sort: "date",
    dir: "desc",
    zoomLevel: "years",
    addFolderDefault: "ask",
    playProxies: "days-and-all",
    language: "en",
    ratingMode: "basic",
    ratingLearn: false,
  };
  let language = "en";
  let settingsWriteGeneration = 0;
  let settingsWritesPending = 0;
  let catalogInFlight = null;
  let catalogQueued = false;
  let catalogRequest = null;
  let catalogLoading = false;
  let catalogFailure = false;
  let queryResetPending = false;
  let catalogReady = false;
  let filterWait = false;
  let pinGridTop = false;
  let libraryCache = null;
  let catalogMaster = null;
  let catalogIndexPromise = null;
  let catalogIndexV = null;
  let catalogIndexSources = [];
  let catalogIndexPlaces = [];
  let catalogIndexPeople = [];
  let catalogIndexThings = [];
  let catalogRecentIds = null;
  let lastJobs = null;
  let items = [];
  let itemIndexById = Object.create(null);
  let groups = [];
  let hoveredId = null;
  let viewerIndex = -1;
  let viewerItemId = null;
  let savedScroll = 0;
  let savedLevel = "years";
  let savedFilter = { q: "", scope: "", person: "", place: "", thing: "", kind: "", favorite: "", source: "", recent: "", minStars: "", pick: "", hideRejects: "1", flag: "", hasPeople: "" };
  let savedSearch = "";
  let filter = { q: "", scope: "", person: "", place: "", thing: "", kind: "", favorite: "", source: "", recent: "", minStars: "", pick: "", hideRejects: "1", flag: "", hasPeople: "" };
  let fitMode = "fit";
  let selectedId = null;
  let pendingRemoveId = null;
  let pendingRemoveIds = [];
  let lastSources = [];
  let gridSize = 0;
  let gridSizeRevision = 0;
  let groupDates = true;
  let favoritesOpen = true;
  let togetherOpen = true;
  let togetherSolosOpen = {};
  let extraById = {};
  let togetherByPerson = {};
  let pendingMerge = null;
  let mergeSuggestions = [];
  let wizardIndex = 0;
  let peopleCatalog = [];
  let pendingThumb = null;
  let personOfInterestMin = 3;
  let tagsCatalog = [];
  let arrangeBy = "dates";
  let collapsedGroups = {};
  let selectedIds = [];
  let lastClickedId = null;
  let compareGroups = [];
  let compareIndex = 0;
  let compareChoices = {};
  let sideOpen = true;
  let sideWidth = 264;
  let splitDragging = false;
  let previewWidth = 480;
  let previewDragging = false;
  let viewerDocked = false;
  let vSplitDragging = false;
  let peopleOpen = true;
  let tagsOpen = false;
  let peopleShare = 0.62;
  let searchTimer = 0;
  let annotateBusy = false;
  let namingPersonId = "";
  let pollTimer = 0;
  let activityTimer = 0;
  let pollInFlight = false;
  let activityInFlight = null;
  let jobsInFlight = null;
  let activityReceivedAt = 0;
  let scanning = false;
  let levelWheelLock = false;
  let panning = false;
  let panMoved = false;
  let panCandidate = null;
  let panLastX = 0;
  let panLastY = 0;
  let scale = 1;
  let fitScale = 1;
  let tx = 0;
  let ty = 0;
  let naturalW = 0;
  let naturalH = 0;
  let layoutW = 0;
  let layoutH = 0;
  let rotation = 0;
  let originalPreload = null;
  let originalPreloadId = null;
  let originalSwapTimer = 0;
  let videoSourceState = "";
  let viewerWantPlay = false;
  const ORIGINAL_SWAP_MS = 20000;
  const PLAYBACK_WAIT_MS = 90000;
  const PLAYBACK_POLL_MS = 750;
  function sourceLabel(state) {
    if (state === "loading") {
      return t("loadingFull");
    }
    if (state === "original") {
      return t("original");
    }
    if (state === "full") {
      return t("full");
    }
    if (state === "unavailable") {
      return t("previewFullUnavailable");
    }
    return t("preview");
  }
  let scrubbingViewer = false;
  let showingOriginal = false;
  let fitOnLoad = false;
  const MIN_ZOOM_FACTOR = 0.25;
  const MAX_ZOOM_FACTOR = 16;
  let renderKey = "";
  let currentView = "library";
  let previousView = "library";
  let pendingSourceId = "";
  let settingsWired = false;
  let facesRerunNeeded = false;
  let appFullscreen = false;
  let slideshowActive = false;
  let slideshowPaused = false;
  let slideshowTimer = 0;
  let fullscreenExitRequested = false;

  function currentDateMode() {
    if (!groupDates) {
      return "off";
    }
    return settings.zoomLevel === "all" ? "days" : settings.zoomLevel;
  }

  function viewerBox() {
    const stage = document.getElementById("viewer-stage") || viewer;
    return { w: stage.clientWidth, h: stage.clientHeight };
  }

  function queryString(extra) {
    const params = new URLSearchParams();
    params.set("sort", settings.sort);
    params.set("dir", settings.dir);
    const merged = {};
    if (filter.q) {
      merged.q = filter.q;
    }
    if (filter.scope) {
      merged.scope = filter.scope;
    }
    if (filter.person) {
      merged.person = filter.person;
    }
    if (filter.place) {
      merged.place = filter.place;
    }
    if (filter.thing) {
      merged.thing = filter.thing;
    }
    if (filter.kind) {
      merged.kind = filter.kind;
    }
    if (filter.favorite) {
      merged.favorite = filter.favorite;
    }
    if (filter.source) {
      merged.source = filter.source;
    }
    if (filter.recent) {
      merged.recent = filter.recent;
    }
    if (filter.minStars) {
      merged.minStars = filter.minStars;
    }
    if (filter.pick) {
      merged.pick = filter.pick;
    }
    if (filter.hideRejects) {
      merged.hideRejects = filter.hideRejects;
    }
    if (filter.flag) {
      merged.flag = filter.flag;
    }
    if (filter.hasPeople) {
      merged.hasPeople = filter.hasPeople;
    }
    if (extra) {
      Object.keys(extra).forEach(function (key) {
        merged[key] = extra[key];
      });
    }
    Object.keys(merged).forEach(function (key) {
      if (merged[key] !== "" && merged[key] != null) {
        params.set(key, merged[key]);
      }
    });
    return params.toString();
  }

  function syncViewerIndex() {
    if (!viewerItemId) {
      viewerIndex = -1;
      return null;
    }
    const idx = items.findIndex(function (item) {
      return item.id === viewerItemId;
    });
    viewerIndex = idx;
    return idx >= 0 ? items[idx] : null;
  }

  function hasActiveFilter() {
    return !!(filter.q || filter.scope || filter.person || filter.place || filter.thing || filter.kind || filter.favorite || filter.source || filter.recent || filter.minStars || filter.pick || filter.flag || filter.hasPeople);
  }

  function emptySearchText() {
    const q = (filter.q || "").trim();
    if (q) {
      return t("noMatchesFor", { q: q });
    }
    return t("noMatches");
  }

  function catalogLooksPopulated() {
    if (lastSources.length) {
      return true;
    }
    if (peopleCatalog.some(function (person) { return person && person.visible !== false; })) {
      return true;
    }
    return tagsCatalog.length > 0;
  }

  function emptyFilter() {
    return { q: "", scope: "", person: "", place: "", thing: "", kind: "", favorite: "", source: "", recent: "", minStars: "", pick: "", hideRejects: "1", flag: "", hasPeople: "" };
  }

  function copyFilter(src) {
    const next = emptyFilter();
    Object.keys(next).forEach(function (key) {
      next[key] = (src && src[key]) || "";
    });
    return next;
  }

  function filtersEqual(a, b) {
    return a.q === b.q && a.scope === b.scope && a.person === b.person && a.place === b.place && a.thing === b.thing && a.kind === b.kind && a.favorite === b.favorite && a.source === b.source && a.recent === b.recent && a.minStars === b.minStars && a.pick === b.pick && a.hideRejects === b.hideRejects && a.flag === b.flag && a.hasPeople === b.hasPeople;
  }

  function selectedPeople() {
    return (filter.person || "").split(",").filter(Boolean);
  }

  function selectedThings() {
    return (filter.thing || "").split(",").filter(Boolean);
  }

  function selectedPlaces() {
    return (filter.place || "").split(",").filter(Boolean);
  }

  function csvWithout(csv, token) {
    return (csv || "").split(",").filter(function (part) {
      return part && part !== token;
    }).join(",");
  }

  function csvToggle(csv, token, additive) {
    const parts = (csv || "").split(",").filter(Boolean);
    const idx = parts.indexOf(token);
    if (additive) {
      if (idx >= 0) {
        parts.splice(idx, 1);
      } else {
        parts.push(token);
      }
      return parts.join(",");
    }
    if (idx >= 0) {
      parts.splice(idx, 1);
      return parts.join(",");
    }
    return token;
  }

  function sourceDisplayName(id) {
    if (!id) {
      return "";
    }
    for (let i = 0; i < lastSources.length; i += 1) {
      const source = lastSources[i];
      if (source && source.id === id) {
        return source.name || (source.origin && source.origin.lastKnownPath) || source.path || id;
      }
    }
    return id;
  }

  function fillFolderSelect(sources) {
    if (!filterFolder) {
      return;
    }
    const current = filter.source || "";
    filterFolder.innerHTML = "";
    const all = document.createElement("option");
    all.value = "";
    all.textContent = t("allFolders");
    filterFolder.appendChild(all);
    (sources || []).forEach(function (source) {
      if (!source || !source.id) {
        return;
      }
      const opt = document.createElement("option");
      opt.value = source.id;
      opt.textContent = source.name || (source.origin && source.origin.lastKnownPath) || source.path || source.id;
      filterFolder.appendChild(opt);
    });
    filterFolder.value = current;
  }

  function entityName(kind, id) {
    if (!id) {
      return "";
    }
    if (kind === "person") {
      for (let i = 0; i < peopleCatalog.length; i += 1) {
        if (peopleCatalog[i].id === id) {
          return personDisplayName(peopleCatalog[i]);
        }
      }
    }
    if (kind === "thing") {
      for (let i = 0; i < tagsCatalog.length; i += 1) {
        if (tagsCatalog[i].id === id) {
          return tagsCatalog[i].name || id;
        }
      }
    }
    for (let i = 0; i < items.length; i += 1) {
      const entities = (items[i] && items[i].entities) || {};
      const list = kind === "person" ? entities.people : kind === "place" ? entities.places : entities.things;
      for (let j = 0; j < (list || []).length; j += 1) {
        if (list[j] && list[j].id === id) {
          return list[j].name || (kind === "person" ? t("unnamed") : id);
        }
      }
    }
    return id;
  }

  function renderActiveFilters() {
    if (!activeFilters) {
      return;
    }
    activeFilters.innerHTML = "";
    function addChip(kind, id, label) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.dataset.kind = kind;
      btn.dataset.id = id;
      btn.setAttribute("aria-label", t("removeLabel", { name: label }));
      btn.textContent = label + " ";
      const x = document.createElement("span");
      x.className = "chip-x";
      x.setAttribute("aria-hidden", "true");
      x.textContent = "x";
      btn.appendChild(x);
      btn.addEventListener("click", function () {
        removeFilterToken(kind, id);
      });
      activeFilters.appendChild(btn);
    }
    selectedPeople().forEach(function (id) {
      addChip("person", id, t("personChip", { name: entityName("person", id) }));
    });
    selectedPlaces().forEach(function (id) {
      addChip("place", id, t("placeChip", { name: entityName("place", id) }));
    });
    selectedThings().forEach(function (id) {
      addChip("thing", id, t("tagChip", { name: entityName("thing", id) }));
    });
    if (filter.q) {
      addChip("q", filter.q, t("searchChip", { q: filter.q }));
    }
    if (filter.scope) {
      addChip("scope", filter.scope, t("scopeChip", { name: t(filter.scope) }));
    }
    if (filter.source) {
      addChip("source", filter.source, t("folderChip", { name: sourceDisplayName(filter.source) }));
    }
    if (filter.recent) {
      addChip("recent", "1", t("recentChip"));
    }
    const hasEntity = !!(filter.person || filter.place || filter.thing || filter.q || filter.scope || filter.kind || filter.favorite || filter.source || filter.recent || filter.hasPeople);
    if (clearFiltersBtn) {
      clearFiltersBtn.hidden = !hasEntity;
    }
    if (filterBar) {
      filterBar.dataset.active = hasEntity ? "1" : "0";
    }
  }

  function removeFilterToken(kind, token) {
    const next = copyFilter(filter);
    if (kind === "person") {
      next.person = csvWithout(next.person, token);
    } else if (kind === "place") {
      next.place = csvWithout(next.place, token);
    } else if (kind === "thing") {
      next.thing = csvWithout(next.thing, token);
    } else if (kind === "q") {
      next.q = "";
    } else if (kind === "scope") {
      next.scope = "";
    } else if (kind === "source") {
      next.source = "";
    } else if (kind === "recent") {
      next.recent = "";
    }
    applyFilterState(next, next.q);
    renderKey = "";
    loadCatalog();
  }

  function clearAllFilters() {
    applyFilterState(emptyFilter(), "");
    renderKey = "";
    return loadCatalog();
  }

  function syncFilterDataset() {
    main.dataset.q = filter.q;
    main.dataset.scope = filter.scope;
    main.dataset.person = filter.person;
    main.dataset.place = filter.place;
    main.dataset.thing = filter.thing;
    main.dataset.kind = filter.kind;
    main.dataset.favorite = filter.favorite;
    main.dataset.source = filter.source;
    main.dataset.recent = filter.recent;
    main.dataset.minStars = filter.minStars;
    main.dataset.pick = filter.pick;
    main.dataset.hideRejects = filter.hideRejects;
    main.dataset.flag = filter.flag;
    main.dataset.hasPeople = filter.hasPeople;
    const allOn = !filter.kind && !filter.favorite && !filter.recent;
    if (filterAll) {
      filterAll.setAttribute("aria-pressed", allOn ? "true" : "false");
    }
    if (filterPhotos) {
      filterPhotos.setAttribute("aria-pressed", filter.kind === "photo,live" ? "true" : "false");
    }
    if (filterVideos) {
      filterVideos.setAttribute("aria-pressed", filter.kind === "video" ? "true" : "false");
    }
    if (filterFavorites) {
      filterFavorites.setAttribute("aria-pressed", filter.favorite === "1" ? "true" : "false");
    }
    if (filterWithPeople) {
      filterWithPeople.setAttribute("aria-pressed", filter.hasPeople === "1" ? "true" : "false");
    }
    if (filterRecent) {
      filterRecent.setAttribute("aria-pressed", filter.recent === "1" ? "true" : "false");
    }
    if (filterFolder && filterFolder.value !== (filter.source || "")) {
      filterFolder.value = filter.source || "";
    }
    if (filterStars) {
      filterStars.setAttribute("aria-pressed", filter.minStars === "4" ? "true" : "false");
    }
    if (filterPicks) {
      filterPicks.setAttribute("aria-pressed", filter.pick === "1" ? "true" : "false");
    }
    if (filterHideRejects) {
      filterHideRejects.setAttribute("aria-pressed", filter.hideRejects === "1" ? "true" : "false");
    }
    if (filterBlurry) {
      filterBlurry.setAttribute("aria-pressed", filter.flag === "blurry" ? "true" : "false");
    }
    renderActiveFilters();
  }

  function presentableSortValue() {
    if (settings.sort === "name") {
      return "name";
    }
    if (settings.sort === "size") {
      return "size";
    }
    if (settings.sort === "location") {
      return "location";
    }
    if (settings.sort === "rating") {
      return "rating";
    }
    return settings.dir === "asc" ? "oldest" : "newest";
  }

  function syncPresentableSort() {
    if (sortPresentable) {
      sortPresentable.value = presentableSortValue();
    }
    if (sortSelect) {
      sortSelect.value = settings.sort;
    }
    if (dirSelect) {
      dirSelect.value = settings.dir;
    }
  }

  function applyPresentableSort(value) {
    if (value === "oldest") {
      settings.sort = "date";
      settings.dir = "asc";
    } else if (value === "name") {
      settings.sort = "name";
      settings.dir = "asc";
    } else if (value === "size") {
      settings.sort = "size";
      settings.dir = "desc";
    } else if (value === "location") {
      settings.sort = "location";
    } else if (value === "rating") {
      settings.sort = "rating";
      settings.dir = "desc";
    } else {
      settings.sort = "date";
      settings.dir = "desc";
    }
    syncPresentableSort();
  }

  function selectionFavoriteOn() {
    const ids = selectedIds.length ? selectedIds : selectedItemIds();
    if (!ids.length) {
      return true;
    }
    return !ids.every(function (id) {
      return !!(itemById(id) && itemById(id).favorite);
    });
  }

  function syncRemoveConfirm() {
    const n = pendingRemoveIds.length || (pendingRemoveId ? 1 : 0);
    if (confirmRemoveTitle) {
      confirmRemoveTitle.textContent = n > 1 ? t("removeTitleMany", { n: n }) : t("removeTitle");
    }
    if (confirmRemoveHelp) {
      confirmRemoveHelp.textContent = n > 1 ? t("removeHelpMany") : t("removeHelp");
    }
  }

  function syncSelectionChrome() {
    const ids = selectedIds.slice();
    const viewerOpen = !!(viewer && !viewer.hidden);
    const showBar = ids.length >= 1 && !viewerOpen && currentView === "library";
    if (selectionBar) {
      selectionBar.hidden = !showBar;
    }
    if (selectionCount) {
      selectionCount.textContent = t("selectedCount", { n: ids.length });
    }
    if (selectionFavoriteBtn) {
      const on = selectionFavoriteOn();
      selectionFavoriteBtn.textContent = on ? t("favorite") : t("unfavorite");
      selectionFavoriteBtn.setAttribute("aria-pressed", on ? "false" : "true");
      selectionFavoriteBtn.disabled = !ids.length;
    }
    if (selectionMoveBtn) {
      selectionMoveBtn.disabled = !ids.length;
    }
    if (selectionRemoveBtn) {
      selectionRemoveBtn.disabled = !ids.length;
    }
    if (selectionCompareBtn) {
      const canCompare = ids.length >= 2 && !viewerOpen && currentView === "library";
      selectionCompareBtn.hidden = !canCompare;
      selectionCompareBtn.disabled = !canCompare;
    }
    const id = viewerItemId || selectedId || (ids.length === 1 ? ids[0] : null);
    if (removeItemBtn) {
      removeItemBtn.disabled = !(viewerItemId || ids.length || selectedId);
    }
    if (deleteFileBtn) {
      deleteFileBtn.disabled = !id || (!viewerItemId && ids.length > 1);
    }
  }

  function clearSelection() {
    selectedIds = [];
    selectedId = null;
    lastClickedId = null;
    paintSelection();
    syncSelectionChrome();
  }

  function pruneSelection() {
    const live = {};
    items.forEach(function (item) {
      live[item.id] = true;
    });
    Object.keys(extraById).forEach(function (id) {
      live[id] = true;
    });
    selectedIds = selectedIds.filter(function (id) {
      return live[id];
    });
    if (selectedId && !live[selectedId]) {
      selectedId = selectedIds.length ? selectedIds[selectedIds.length - 1] : null;
    }
    if (lastClickedId && !live[lastClickedId]) {
      lastClickedId = selectedId;
    }
  }

  function syncChips() {
    if (!searchChips) {
      return;
    }
    searchChips.querySelectorAll("button[data-scope]").forEach(function (btn) {
      const on = filter.scope === btn.getAttribute("data-scope");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function hideInspector() {
    if (!inspector) {
      return;
    }
    inspector.hidden = true;
    inspector.removeAttribute("data-entity-id");
    inspector.removeAttribute("data-kind");
    inspector.removeAttribute("data-count");
    if (inspectorName) {
      inspectorName.textContent = "";
    }
    if (inspectorCount) {
      inspectorCount.textContent = "";
    }
    if (inspectorFiles) {
      inspectorFiles.innerHTML = "";
    }
  }

  function showInspector(kind, id, name, matchingItems) {
    if (!inspector || !inspectorName || !inspectorCount || !inspectorFiles) {
      return;
    }
    const seen = {};
    const filenames = [];
    let count = 0;
    (matchingItems || []).forEach(function (item) {
      if (!item || !item.id || seen[item.id]) {
        return;
      }
      seen[item.id] = true;
      count += 1;
      filenames.push(item.filename || "");
    });
    inspector.hidden = false;
    inspector.dataset.entityId = id;
    inspector.dataset.kind = kind;
    inspector.dataset.count = String(count);
    inspectorName.textContent = name || (kind === "person" ? t("unnamed") : "");
    inspectorCount.textContent = String(count);
    inspectorFiles.innerHTML = "";
    filenames.forEach(function (filename) {
      const li = document.createElement("li");
      li.textContent = filename;
      inspectorFiles.appendChild(li);
    });
  }

  function refreshInspectorFromItems() {
    let kind = "";
    let id = "";
    if (filter.person) {
      kind = "person";
      id = filter.person;
    } else if (filter.place) {
      kind = "place";
      id = filter.place;
    } else if (filter.thing) {
      kind = "thing";
      id = filter.thing;
    }
    if (!kind || !id) {
      hideInspector();
      return;
    }
    let name = "";
    items.forEach(function (item) {
      const entities = (item && item.entities) || {};
      const list = kind === "person" ? entities.people : kind === "place" ? entities.places : entities.things;
      (list || []).forEach(function (rec) {
        if (rec && rec.id === id) {
          name = rec.name || (kind === "person" ? t("unnamed") : "");
        }
      });
    });
    showInspector(kind, id, name, items);
  }

  function showView(name) {
    if (name !== "library" && name !== "globe" && name !== "settings") {
      return;
    }
    if (name === "globe" && viewer && !viewer.hidden) {
      hideViewerChrome();
    }
    if (name === "settings" && viewer && !viewer.hidden) {
      hideViewerChrome();
    }
    if (currentView !== name && currentView !== "settings") {
      previousView = currentView;
    }
    currentView = name;
    document.body.dataset.view = name;
    if (workspace) {
      workspace.hidden = name !== "library";
    }
    if (filterBar) {
      filterBar.hidden = name !== "library";
    }
    if (globeView) {
      globeView.hidden = name !== "globe";
    }
    if (settingsView) {
      settingsView.hidden = name !== "settings";
    }
    if (viewLibrary) {
      viewLibrary.setAttribute("aria-pressed", name === "library" ? "true" : "false");
    }
    if (viewGlobe) {
      viewGlobe.setAttribute("aria-pressed", name === "globe" ? "true" : "false");
    }
    if (viewSettings) {
      viewSettings.setAttribute("aria-pressed", name === "settings" ? "true" : "false");
    }
    if (window.libraryGlobe && window.libraryGlobe.setActive) {
      window.libraryGlobe.setActive(name === "globe");
    }
    if (name === "library") {
      renderKey = "";
      loadCatalog();
    }
    if (name === "settings") {
      renderSettingsSources(lastSources);
      fillSettingsForm(settings);
    }
    syncSelectionChrome();
  }

  function openSettings() {
    hideSlideshowEmpty();
    showView("settings");
    fetch("/api/settings").then(readJson).then(function (data) {
      applySettings(data);
      fillSettingsForm(data);
    }).catch(function () {});
    fetch("/api/sources").then(readJson).then(function (sources) {
      lastSources = Array.isArray(sources) ? sources : [];
      renderSettingsSources(lastSources);
      if (lastJobs) {
        renderJobs(lastJobs);
      }
    }).catch(function () {});
  }

  function openCluster(placeIds) {
    const ids = (placeIds || []).filter(Boolean);
    if (!ids.length) {
      return Promise.resolve();
    }
    applyFilterState({ q: "", scope: "", person: "", place: ids.join(","), thing: "", kind: "" }, "");
    renderKey = "";
    showView("library");
    return loadCatalog().then(function () {
      const newest = items[0];
      if (newest && newest.id) {
        openViewer(newest.id);
      }
    });
  }

  function applyFilterState(next, searchValue) {
    filter = copyFilter(next);
    if (searchInput) {
      searchInput.value = searchValue != null ? searchValue : filter.q;
    }
    syncChips();
    syncFilterDataset();
    if (!(filter.person || filter.place || filter.thing)) {
      hideInspector();
    }
    renderPeople();
    renderTags();
  }

  function readJson(res) {
    if (!res.ok) {
      return res.json().catch(function () {
        return {};
      }).then(function (body) {
        const err = new Error((body && body.error) || "request");
        err.status = res.status;
        err.body = body;
        throw err;
      });
    }
    return res.json();
  }

  function persist(patch) {
    const before = JSON.stringify(settings);
    const generation = ++settingsWriteGeneration;
    settingsWritesPending += 1;
    return fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    }).then(readJson).then(function (next) {
      if (generation === settingsWriteGeneration && JSON.stringify(settings) === before) { applySettings(next); }
      return next;
    }).finally(function () {
      settingsWritesPending -= 1;
    });
  }

  function applyLanguage(next, persistChange) {
    const lang = I18N.normalize(next);
    const changed = lang !== language;
    language = lang;
    settings.language = lang;
    I18N.setLanguage(lang);
    if (languageSelect && languageSelect.value !== lang) {
      languageSelect.value = lang;
    }
    document.title = t("library");
    if (slideshowEmpty) {
      slideshowEmpty.textContent = t("addPhotosFirst");
    }
    if (viewerPlaceholder) {
      viewerPlaceholder.textContent = t("previewUnavailable");
    }
    if (unavailableBanner) {
      unavailableBanner.textContent = t("originalMissing");
    }
    if (revealError) {
      revealError.textContent = t("originalMissing");
    }
    if (disconnectedBanner) {
      disconnectedBanner.textContent = t("disconnected");
    }
    const globeEmpty = document.getElementById("globe-empty");
    if (globeEmpty) {
      globeEmpty.textContent = t("noLocations");
    }
    renderKey = "";
    renderPeople();
    renderTags();
    applySectionLayout();
    paintServeLine();
    if (lastJobs) {
      renderJobs(lastJobs);
    }
    fillFolderSelect(lastSources);
    render();
    if (compareOpen()) {
      paintCompare();
    }
    if (!viewer.hidden && infoOpen() && viewerItemId) {
      const openItem = findItemById(viewerItemId);
      if (openItem) {
        renderFacts(openItem);
        renderTranscript(openItem);
      }
    }
    if (currentView === "settings") {
      renderSettingsSources(lastSources);
      fillSettingsForm(settings);
    }
    if (persistChange && changed) {
      return persist({ language: lang });
    }
    return Promise.resolve();
  }

  function applySettings(data) {
    if (!data) {
      return;
    }
    settings.sort = data.sort || settings.sort;
    settings.dir = data.dir || settings.dir;
    settings.zoomLevel = data.zoomLevel || settings.zoomLevel;
    settings.addFolderDefault = data.addFolderDefault || settings.addFolderDefault;
    settings.playProxies = data.playProxies || settings.playProxies;
    settings.previewStore = data.previewStore || settings.previewStore;
    settings.unavailableItems = data.unavailableItems || settings.unavailableItems;
    settings.listenHost = data.listenHost || settings.listenHost;
    settings.port = data.port != null ? data.port : settings.port;
    settings.thumbPx = data.thumbPx != null ? data.thumbPx : settings.thumbPx;
    settings.previewPx = data.previewPx != null ? data.previewPx : settings.previewPx;
    settings.proxyWidth = data.proxyWidth != null ? data.proxyWidth : settings.proxyWidth;
    settings.placeMatchMeters = data.placeMatchMeters != null ? data.placeMatchMeters : settings.placeMatchMeters;
    settings.tourOrbitSec = data.tourOrbitSec != null ? data.tourOrbitSec : settings.tourOrbitSec;
    settings.tourPictures = data.tourPictures != null ? data.tourPictures : settings.tourPictures;
    settings.tourPictureSec = data.tourPictureSec != null ? data.tourPictureSec : settings.tourPictureSec;
    settings.faceMatchThreshold = data.faceMatchThreshold != null ? data.faceMatchThreshold : settings.faceMatchThreshold;
    settings.faceMinSidePx = data.faceMinSidePx != null ? data.faceMinSidePx : settings.faceMinSidePx;
    settings.transcribeVideos = data.transcribeVideos !== false;
    settings.ratingMode = data.ratingMode || "basic";
    settings.ratingLearn = data.ratingLearn === true;
    if (data.language) {
      settings.language = I18N.normalize(data.language);
    }
    main.dataset.playProxies = settings.playProxies;
    syncPresentableSort();
    if (settings.language && settings.language !== language) {
      applyLanguage(settings.language, false);
    } else if (languageSelect && languageSelect.value !== language) {
      languageSelect.value = language;
    }
    if (currentView === "settings") {
      fillSettingsForm(data);
    }
  }

  function setRadioGroup(name, value) {
    document.querySelectorAll('input[name="' + name + '"]').forEach(function (node) {
      node.checked = node.value === value;
    });
  }

  function setFieldValue(id, value) {
    const node = document.getElementById(id);
    if (node && document.activeElement !== node) {
      node.value = value == null ? "" : String(value);
    }
  }

  function fillSettingsForm(data) {
    if (!data || !settingsView) {
      return;
    }
    setRadioGroup("set-previewStore", data.previewStore);
    setRadioGroup("set-unavailableItems", data.unavailableItems);
    setRadioGroup("set-addFolderDefault", data.addFolderDefault);
    setRadioGroup("set-playProxies", data.playProxies);
    setRadioGroup("set-listenHost", data.listenHost);
    setFieldValue("set-thumbPx", data.thumbPx);
    setFieldValue("set-previewPx", data.previewPx);
    setFieldValue("set-proxyWidth", data.proxyWidth);
    setFieldValue("set-port", data.port);
    setFieldValue("set-placeMatchMeters", data.placeMatchMeters);
    setFieldValue("set-tourOrbitSec", data.tourOrbitSec);
    setFieldValue("set-tourPictures", data.tourPictures);
    setFieldValue("set-tourPictureSec", data.tourPictureSec);
    setFieldValue("set-sort", data.sort);
    setFieldValue("set-dir", data.dir);
    setFieldValue("set-zoomLevel", data.zoomLevel);
    setFieldValue("set-faceMatchThreshold", data.faceMatchThreshold);
    syncFaceThresholdOutput(data.faceMatchThreshold);
    setFieldValue("set-faceMinSidePx", data.faceMinSidePx);
    setRadioGroup("set-transcribeVideos", data.transcribeVideos === false ? "false" : "true");
    setRadioGroup("set-ratingMode", data.ratingMode || "basic");
    setRadioGroup("set-ratingLearn", data.ratingLearn === true ? "true" : "false");
    showFaceRerunNote(facesRerunNeeded);
    if (settingsRenditionNote) {
      settingsRenditionNote.textContent = data.previewStore === "with-source"
        ? t("previewWithSourceNote")
        : t("previewWithServerNote");
    }
  }

  function formatFaceThreshold(value) {
    const number = Number(value);
    return isFinite(number) ? number.toFixed(2) : "0.45";
  }

  function syncFaceThresholdOutput(value) {
    const out = document.getElementById("set-faceMatchThreshold-value");
    if (out) {
      out.textContent = formatFaceThreshold(value);
    }
  }

  function showFaceRerunNote(show) {
    const note = document.getElementById("settings-faces-rerun");
    if (note) {
      note.hidden = !show;
    }
  }

  function commitSetting(key, value, revert) {
    persist({ [key]: value }).then(function (next) {
      if (key === "faceMatchThreshold") {
        facesRerunNeeded = true;
      }
      fillSettingsForm(next);
    }).catch(function () {
      if (typeof revert === "function") {
        revert();
      } else {
        fillSettingsForm(settings);
      }
    });
  }

  function parseSettingNumber(key, raw) {
    if (raw === "" || raw == null) {
      return null;
    }
    if (key === "placeMatchMeters" || key === "tourOrbitSec" || key === "tourPictureSec" || key === "faceMatchThreshold") {
      const number = Number(raw);
      if (!isFinite(number) || number <= 0) {
        return null;
      }
      if (key === "faceMatchThreshold" && number > 1) {
        return null;
      }
      return number;
    }
    const integer = Number(raw);
    if (!Number.isInteger(integer) || integer <= 0) {
      return null;
    }
    if (key === "port" && (integer < 1 || integer > 65535)) {
      return null;
    }
    return integer;
  }

  function sourceModeLabel(mode) {
    return mode === "copy-here" ? t("copyHereMode") : t("serveThereMode");
  }

  function scanProgressText(scan) {
    const record = scan || {};
    const scanned = Number(record.added || 0) + Number(record.skipped || 0);
    const total = Number(record.total || 0);
    const live = lastActivity && lastActivity.scan;
    if (record.state === "running" && live && live.phase === "scan") {
      if (live.detail === "Discovering pictures") {
        return live.done ? t("foundSoFar", { n: Number(live.done).toLocaleString() }) : t("discoveringPictures");
      }
      if (live.detail === "Sorting pictures" && live.total) {
        return t("sortingPictures") + ". " + t("progressCount", {
          done: Number(live.done || 0).toLocaleString(),
          total: Number(live.total).toLocaleString(),
        });
      }
      if (live.total) {
        return t("scanProgress", {
          scanned: Number(live.done || 0).toLocaleString(),
          total: Number(live.total).toLocaleString(),
        });
      }
    }
    if (total > 0) {
      return t("scanProgress", {
        scanned: scanned.toLocaleString(),
        total: total.toLocaleString(),
      });
    }
    if (scanned > 0) {
      return t("scanScannedOnly", { n: scanned.toLocaleString() });
    }
    return "";
  }

  function sourceScanLabel(scan) {
    const state = (scan && scan.state) || "idle";
    if (state === "running") {
      return t("scanRunning");
    }
    if (state === "interrupted") {
      return t("scanInterrupted");
    }
    if (state === "error") {
      return t("scanError");
    }
    if (state === "complete") {
      return t("scanComplete");
    }
    return t("scanIdle");
  }

  function sourceFolderName(source) {
    if (source && source.name) {
      return source.name;
    }
    const path = (source && (source.path || (source.origin && source.origin.lastKnownPath))) || "";
    const parts = String(path).replace(/\\/g, "/").split("/").filter(Boolean);
    if (parts.length) {
      return parts[parts.length - 1];
    }
    return (source && source.id) || "";
  }

  function renderSettingsSources(sources) {
    if (!settingsSources) {
      return;
    }
    const list = Array.isArray(sources) ? sources : [];
    settingsSources.innerHTML = "";
    if (settingsSourcesEmpty) {
      settingsSourcesEmpty.hidden = list.length > 0;
    }
    list.forEach(function (source) {
      const li = document.createElement("li");
      li.className = "settings-source" + (source.available ? "" : " is-away");
      li.dataset.sourceId = source.id || "";
      const path = document.createElement("p");
      path.className = "source-path";
      path.textContent = source.path || (source.origin && source.origin.lastKnownPath) || source.name || source.id || "";
      const meta = document.createElement("p");
      const stats = source.stats || {};
      const counts = [
        t("photosCount", { n: Number(stats.photos || 0) }),
        t("videosCount", { n: Number(stats.videos || 0) }),
      ].join(" · ");
      meta.textContent = [
        source.available ? t("available") : t("unavailable"),
        sourceModeLabel(source.mode),
        counts,
        t("itemsCount", { n: Number(stats.total || 0) }),
      ].join(" · ");
      const process = document.createElement("p");
      process.textContent = t("previewsDone", {
        done: Number(stats.renditionsDone || 0),
        queued: Number(stats.renditionsQueued || 0),
        error: Number(stats.renditionsError || 0),
      });
      const scanLine = document.createElement("p");
      const scan = source.scan || {};
      const bits = [sourceScanLabel(scan)];
      const progress = scanProgressText(scan);
      if (progress) {
        bits.push(progress);
      }
      scanLine.textContent = bits.join(" · ");
      const actions = document.createElement("div");
      actions.className = "source-actions";
      const showBtn = document.createElement("button");
      showBtn.type = "button";
      showBtn.className = "source-show";
      showBtn.textContent = t("showFolder");
      showBtn.addEventListener("click", function () {
        browseSource(source.id);
      });
      const refresh = document.createElement("button");
      refresh.type = "button";
      refresh.className = "source-rescan";
      refresh.textContent = t("refresh");
      refresh.disabled = !!scanning || scan.state === "running";
      refresh.addEventListener("click", function () {
        rescanSource(source.id);
      });
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "source-remove";
      removeBtn.textContent = t("removeFolder");
      removeBtn.addEventListener("click", function () {
        askRemoveSource(source.id);
      });
      actions.appendChild(showBtn);
      actions.appendChild(refresh);
      actions.appendChild(removeBtn);
      li.appendChild(path);
      li.appendChild(meta);
      li.appendChild(process);
      li.appendChild(scanLine);
      li.appendChild(actions);
      settingsSources.appendChild(li);
    });
  }

  function browseSource(sourceId) {
    const next = copyFilter(filter);
    next.source = sourceId || "";
    applyFilterState(next, next.q);
    renderKey = "";
    showView("library");
    return loadCatalog();
  }

  function rescanSource(sourceId) {
    if (!sourceId) {
      return;
    }
    fetch("/api/sources/" + encodeURIComponent(sourceId) + "/rescan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(readJson).then(function () {
      showStatus("Refreshing folder", true);
      return loadCatalog();
    }).catch(function (err) {
      if (err && (err.status === 409 || (err.body && err.body.error === "busy"))) {
        return loadCatalog();
      }
      return loadCatalog();
    });
  }

  function askRemoveSource(sourceId) {
    pendingSourceId = sourceId || "";
    if (confirmRemoveSource && confirmRemoveSource.showModal) {
      confirmRemoveSource.showModal();
    }
  }

  function performRemoveSource(sourceId) {
    if (!sourceId) {
      return;
    }
    showStatus(t("removingFolder"), true);
    fetch("/api/sources/" + encodeURIComponent(sourceId) + "/remove", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(readJson).then(function () {
      showStatus(t("folderRemoved"), true);
      return refreshCatalogChrome();
    }).catch(function (err) {
      const code = err && err.body && err.body.error;
      showStatus(code === "busy" ? t("removeFolderBusy") : t("removeFolderFailed"), true);
      return refreshCatalogChrome();
    });
  }

  function wireSettingsForm() {
    if (settingsWired || !settingsView) {
      return;
    }
    settingsWired = true;
    settingsView.querySelectorAll("input[type='radio']").forEach(function (node) {
      node.addEventListener("change", function () {
        if (!node.checked) {
          return;
        }
        const key = (node.name || "").replace(/^set-/, "");
        if (!key) {
          return;
        }
        if (key === "transcribeVideos" || key === "ratingLearn") {
          commitSetting(key, node.value === "true");
          return;
        }
        commitSetting(key, node.value);
      });
    });
    ["thumbPx", "previewPx", "proxyWidth", "port", "placeMatchMeters", "tourOrbitSec", "tourPictures", "tourPictureSec", "faceMatchThreshold", "faceMinSidePx"].forEach(function (key) {
      const node = document.getElementById("set-" + key);
      if (!node) {
        return;
      }
      if (key === "faceMatchThreshold") {
        node.addEventListener("input", function () {
          syncFaceThresholdOutput(node.value);
        });
      }
      node.addEventListener("change", function () {
        const parsed = parseSettingNumber(key, node.value);
        if (parsed == null) {
          fillSettingsForm(settings);
          return;
        }
        commitSetting(key, parsed);
      });
    });
    ["sort", "dir", "zoomLevel"].forEach(function (key) {
      const node = document.getElementById("set-" + key);
      if (!node) {
        return;
      }
      node.addEventListener("change", function () {
        commitSetting(key, node.value);
      });
    });
  }

  function selectedMode() {
    const node = addDialog.querySelector('input[name="add-mode"]:checked');
    return node ? node.value : "";
  }

  function syncAddEnabled() {
    addSubmit.disabled = !(addPath.value.trim() && selectedMode());
  }

  function clearAddModes() {
    addDialog.querySelectorAll('input[name="add-mode"]').forEach(function (node) {
      node.checked = false;
    });
  }

  function openAddDialog() {
    hideSlideshowEmpty();
    addError.hidden = true;
    addError.textContent = "";
    addPath.value = "";
    clearAddModes();
    const preset = settings.addFolderDefault;
    if (preset === "copy-here" || preset === "serve-from-there") {
      const radio = addDialog.querySelector('input[name="add-mode"][value="' + preset + '"]');
      if (radio) {
        radio.checked = true;
      }
    }
    syncAddEnabled();
    addDialog.showModal();
    addPath.focus();
  }

  function closeAddDialog() {
    if (addDialog.open) {
      addDialog.close();
    }
  }

  function showStatus(text, visible) {
    if (!scanStatus) {
      return;
    }
    if (!visible) {
      scanStatus.hidden = true;
      return;
    }
    scanStatus.hidden = false;
    if (scanStatusText) {
      scanStatusText.textContent = text;
    } else {
      scanStatus.textContent = text;
    }
  }

  function showDisconnected(on) {
    on = on || catalogFailure;
    if (!disconnectedBanner) {
      return;
    }
    disconnectedBanner.hidden = !on;
    if (reconnectRetry) {
      reconnectRetry.hidden = !on;
    }
    const wrap = document.getElementById("disconnected-wrap");
    if (wrap) {
      wrap.classList.toggle("is-on", !!on);
    }
  }

  function firstScanFailure(sources) {
    let found = null;
    (sources || []).forEach(function (source) {
      if (found) {
        return;
      }
      const scan = source.scan || {};
      const errs = scan.errors || [];
      if (scan.state === "error" || errs.length) {
        const first = errs[0] || {};
        const origin = source.origin || {};
        found = {
          path: origin.lastKnownPath || first.path || "",
          error: first.error || "scan failed",
          mode: source.mode || "serve-from-there",
        };
      }
    });
    return found;
  }

  function syncScanRetry(sources) {
    const fail = firstScanFailure(sources);
    if (!scanRetry || !scanErrorText) {
      return;
    }
    if (!fail || (sources || []).some(function (source) {
      return (source.scan || {}).state === "running";
    })) {
      scanRetry.hidden = true;
      scanErrorText.hidden = true;
      scanErrorText.textContent = "";
      delete scanRetry.dataset.path;
      delete scanRetry.dataset.mode;
      return;
    }
    const bits = [];
    if (fail.path) {
      bits.push(fail.path);
    }
    if (fail.error) {
      bits.push(fail.error);
    }
    scanErrorText.textContent = bits.join(" — ");
    scanErrorText.hidden = !bits.length;
    scanRetry.hidden = false;
    scanRetry.dataset.path = fail.path || "";
    scanRetry.dataset.mode = fail.mode || "serve-from-there";
  }

  function sourcesStatus(sources) {
    let added = 0;
    let skipped = 0;
    let errors = 0;
    let running = false;
    (sources || []).forEach(function (source) {
      const scan = source.scan || {};
      added += Number(scan.added || 0);
      skipped += Number(scan.skipped || 0);
      errors += (scan.errors || []).length;
      if (scan.state === "running") {
        running = true;
      }
    });
    return {
      running: running,
      text: "added " + added + ", skipped " + skipped + ", errors " + errors,
    };
  }

  function stillWhich(item) {
    return item && item.kind === "video" ? "poster" : "thumb";
  }

  function hoverAllowed() {
    const policy = settings.playProxies || "days-and-all";
    if (policy === "off") {
      return false;
    }
    return true;
  }

  let hoverVideo = null;
  let hoverCell = null;
  let thumbHover = null;
  let thumbHoverCell = null;
  let lastHoverId = null;
  let lastHoverTime = 0;

  function rememberHoverTime(id, video) {
    if (!id || !video) {
      return;
    }
    const t = Number(video.currentTime);
    if (!isFinite(t) || t < 0) {
      return;
    }
    lastHoverId = id;
    lastHoverTime = t;
  }

  function hoverPreviewTime(id) {
    if (hoverVideo && hoverCell && hoverCell.dataset.id === id) {
      rememberHoverTime(id, hoverVideo);
    }
    if (lastHoverId === id && isFinite(lastHoverTime) && lastHoverTime >= 0) {
      return lastHoverTime;
    }
    return 0;
  }

  function thumbMaxPx() {
    const n = Number(settings.thumbPx);
    return n > 0 ? n : 320;
  }

  function hideThumbHover() {
    thumbHoverCell = null;
    if (thumbHover) {
      thumbHover.hidden = true;
    }
  }

  function showThumbHover(cell) {
    if (!cell || currentCellSize() >= thumbMaxPx()) {
      hideThumbHover();
      return;
    }
    const img = cell.querySelector("img");
    if (!img || img.hidden || !(img.naturalWidth > 0)) {
      hideThumbHover();
      return;
    }
    if (!thumbHover) {
      thumbHover = document.createElement("img");
      thumbHover.id = "thumb-hover";
      thumbHover.alt = "";
      document.body.appendChild(thumbHover);
    }
    const max = thumbMaxPx();
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const src = img.currentSrc || img.src;
    if (thumbHover.getAttribute("src") !== src) {
      thumbHover.src = src;
    }
    thumbHover.style.width = w + "px";
    thumbHover.style.height = h + "px";
    const rect = cell.getBoundingClientRect();
    const bounds = main.getBoundingClientRect();
    let left = rect.left + (rect.width - w) / 2;
    let top = rect.top - h - 8;
    if (top < bounds.top + 4) {
      top = rect.bottom + 8;
    }
    if (top + h > bounds.bottom - 4) {
      top = Math.max(bounds.top + 4, Math.min(rect.top, bounds.bottom - h - 4));
    }
    left = Math.max(bounds.left + 4, Math.min(left, bounds.right - w - 4));
    thumbHover.style.left = Math.round(left) + "px";
    thumbHover.style.top = Math.round(top) + "px";
    thumbHover.hidden = false;
    thumbHoverCell = cell;
  }

  function stopHover() {
    const cell = hoverCell;
    const id = cell && cell.dataset.id;
    if (hoverCell) {
      hoverCell.querySelectorAll(".tile-scrub").forEach(function (el) {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
    }
    if (hoverVideo) {
      hoverVideo.pause();
      hoverVideo.removeAttribute("src");
      hoverVideo.load();
      if (hoverVideo.parentNode) {
        hoverVideo.parentNode.removeChild(hoverVideo);
      }
      hoverVideo = null;
    }
    hoverCell = null;
    if (thumbHoverCell === cell) {
      hideThumbHover();
    }
    if (cell && cell.isConnected && id) {
      requestStill(cell, id);
    }
  }

  function bindTileScrub(video, cell) {
    const scrub = document.createElement("input");
    scrub.type = "range";
    scrub.className = "tile-scrub";
    scrub.min = "0";
    scrub.max = "1000";
    scrub.value = "0";
    scrub.setAttribute("aria-label", t("previewPosition"));
    function stopOpen(event) {
      event.stopPropagation();
    }
    ["click", "mousedown", "pointerdown", "mouseup", "pointerup", "touchstart"].forEach(function (name) {
      scrub.addEventListener(name, stopOpen);
    });
    scrub.addEventListener("input", function (event) {
      event.stopPropagation();
      if (!video.duration) {
        return;
      }
      video.currentTime = (Number(scrub.value) / 1000) * video.duration;
      rememberHoverTime(cell && cell.dataset.id, video);
    });
    video.addEventListener("timeupdate", function () {
      const id = cell && cell.dataset.id;
      rememberHoverTime(id, video);
      if (!video.duration || document.activeElement === scrub) {
        return;
      }
      scrub.value = String(Math.round((video.currentTime / video.duration) * 1000));
    });
    cell.appendChild(scrub);
  }

  function startHover(cell, item) {
    if (!hoverAllowed() || !item || (item.kind !== "video" && item.kind !== "live")) {
      stopHover();
      return;
    }
    const proxyStatus = ((item.renditions || {}).status || {}).proxy;
    if (proxyStatus !== "ready") {
      stopHover();
      return;
    }
    const proxyUrl = mediaUrl(item.id, "proxy");
    if (hoverVideo && hoverCell === cell && hoverCell.isConnected) {
      const src = hoverVideo.getAttribute("src") || hoverVideo.currentSrc || "";
      if (src.indexOf(item.id) !== -1) {
        if (!cell.querySelector(".tile-scrub")) {
          bindTileScrub(hoverVideo, cell);
        }
        if (hoverVideo.paused) {
          const resume = hoverVideo.play();
          if (resume && resume.catch) {
            resume.catch(function () {});
          }
        }
        return;
      }
    }
    stopHover();
    const video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("autoplay", "");
    video.style.objectFit = "cover";
    video.style.objectPosition = "center";
    video.style.width = "100%";
    video.style.height = "100%";
    video.src = proxyUrl;
    cell.appendChild(video);
    bindTileScrub(video, cell);
    hoverVideo = video;
    hoverCell = cell;
    lastHoverId = item.id;
    function tryPlay() {
      if (hoverVideo !== video) {
        return;
      }
      const play = video.play();
      if (play && play.catch) {
        play.catch(function () {});
      }
    }
    video.addEventListener("loadedmetadata", function () {
      if (hoverVideo !== video) {
        return;
      }
      if (lastHoverId === item.id && lastHoverTime > 0) {
        try {
          video.currentTime = lastHoverTime;
        } catch (err) {}
      }
    });
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    tryPlay();
  }

  function rearmHover() {
    if (!hoveredId) {
      return;
    }
    const cell = main.querySelector('.cell[data-slot="grid"][data-id="' + hoveredId + '"]')
      || main.querySelector('.cell[data-id="' + hoveredId + '"]');
    if (!cell) {
      return;
    }
    startHover(cell, itemById(hoveredId));
  }

  function resumeHoverIfNeeded() {
    if (!hoveredId || !hoverAllowed()) {
      return;
    }
    if (hoverVideo && hoverCell && hoverCell.isConnected && hoverCell.dataset.id === hoveredId && !hoverVideo.paused) {
      return;
    }
    rearmHover();
  }

  const STILL_MAX = 12;
  const STILL_STALL_MS = 20000;
  const STILL_NEAR_MAX = 24;
  let stillActive = 0;
  const stillQueue = [];
  let stillJobs = [];
  let stillTargets = new Set();
  let stillFrame = 0;
  let stillBatching = false;
  let stillSuspended = false;
  const stillOk = Object.create(null);
  const stillIntersecting = new Set();
  const stillNear = new Set();
  let stillObserverReady = false;
  const stillObserver = typeof IntersectionObserver === "function"
    ? new IntersectionObserver(function (entries) {
      stillObserverReady = true;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          stillIntersecting.add(entry.target);
        } else {
          stillIntersecting.delete(entry.target);
        }
      });
      scheduleGridStills();
    }, { root: main, rootMargin: "0px", threshold: 0 })
    : null;
  const stillNearObserver = typeof IntersectionObserver === "function"
    ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          stillNear.add(entry.target);
        } else {
          stillNear.delete(entry.target);
        }
      });
      scheduleGridStills();
    }, { root: main, rootMargin: "240px 0px", threshold: 0 })
    : null;

  function observeStillCell(cell) {
    if (stillObserver && cell) {
      stillObserver.observe(cell);
    }
    if (stillNearObserver && cell) {
      stillNearObserver.observe(cell);
    }
  }

  function unobserveStillCell(cell) {
    if (stillObserver && cell) {
      stillObserver.unobserve(cell);
    }
    if (stillNearObserver && cell) {
      stillNearObserver.unobserve(cell);
    }
    stillIntersecting.delete(cell);
    stillNear.delete(cell);
  }

  function cellsByStreamRank(source) {
    const cells = [];
    source.forEach(function (cell) {
      if (!cell.isConnected || cell.dataset.streamRank == null || cell.dataset.streamRank === "") {
        return;
      }
      cells.push(cell);
    });
    cells.sort(function (a, b) {
      return Number(a.dataset.streamRank) - Number(b.dataset.streamRank);
    });
    return cells;
  }

  function stillLooksGood(img, url) {
    if (!img || img.hidden || !img.complete || !(img.naturalWidth > 0)) {
      return false;
    }
    const shown = img.getAttribute("data-still") || "";
    return !url || shown === url;
  }

  const decodedByKey = Object.create(null);
  const decodedOrder = [];

  function stillMemoryKey(url) {
    const match = /\/api\/media\/([^?]+)\?which=([^&]+)/.exec(url || "");
    if (!match) {
      return url || "";
    }
    try {
      return decodeURIComponent(match[1]) + "|" + match[2];
    } catch (err) {
      return match[1] + "|" + match[2];
    }
  }

  function rememberDecoded(img, url) {
    if (!img || !(img.naturalWidth > 0)) {
      return;
    }
    const key = stillMemoryKey(url);
    if (!key || decodedByKey[key]) {
      return;
    }
    decodedByKey[key] = img;
    decodedOrder.push(key);
    while (decodedOrder.length > 500) {
      delete decodedByKey[decodedOrder.shift()];
    }
  }

  function decodedDonor(url) {
    if (!url) {
      return null;
    }
    const kept = decodedByKey[stillMemoryKey(url)];
    if (kept && kept.complete && kept.naturalWidth > 0) {
      return kept;
    }
    const nodes = document.querySelectorAll("img");
    let i;
    for (i = 0; i < nodes.length; i += 1) {
      const img = nodes[i];
      if (img.getAttribute("data-still") === url && img.complete && img.naturalWidth > 0) {
        return img;
      }
    }
    let donor = null;
    paintedCells.forEach(function (cell) {
      if (donor) {
        return;
      }
      const img = cell.querySelector("img");
      if (img && img.getAttribute("data-still") === url && img.complete && img.naturalWidth > 0) {
        donor = img;
      }
    });
    return donor;
  }

  // A new tile for a picture already decoded must not hit the network.
  function paintFromDecoded(img, url) {
    const donor = decodedDonor(url);
    if (!donor || donor === img) {
      return false;
    }
    try {
      const canvas = document.createElement("canvas");
      canvas.width = donor.naturalWidth;
      canvas.height = donor.naturalHeight;
      canvas.getContext("2d").drawImage(donor, 0, 0);
      img.onload = null;
      img.onerror = null;
      img.src = canvas.toDataURL("image/jpeg", 0.85);
      img.setAttribute("data-still", url);
      img.hidden = false;
      return true;
    } catch (err) {
      return false;
    }
  }

  // Files whose camera thumbnail the server could not use; they wait for the real thumb.
  const cameraMissing = Object.create(null);

  function cameraStandIn(item) {
    const thumb = ((item && item.renditions || {}).status || {}).thumb;
    return !!item && item.kind !== "video" && String(item.id).indexOf("pending-") !== 0 && !cameraMissing[item.id]
      && (thumb === "queued" || thumb === "error");
  }

  function stillUrlFor(id) {
    const item = itemById(id);
    return mediaUrl(id, cameraStandIn(item) ? "camera" : stillWhich(item));
  }

  function stillSlotStatus(id) {
    const item = itemById(id);
    return ((item.renditions || {}).status || {})[stillWhich(item)];
  }

  function liveStillJob(cell) {
    let i;
    for (i = 0; i < stillJobs.length; i += 1) {
      if (!stillJobs[i].settled && stillJobs[i].cell === cell) {
        return stillJobs[i];
      }
    }
    return null;
  }

  function releaseStill(job, pump) {
    if (!job || job.settled) {
      return;
    }
    job.settled = true;
    window.clearTimeout(job.timer);
    stillActive = Math.max(0, stillActive - 1);
    if (pump !== false) {
      pumpStillQueue();
    }
    if (virtualActiveCache) {
      scheduleVirtualGrid();
    }
  }

  function cancelStill(job) {
    if (!job || job.settled) {
      return;
    }
    // Drop an in-flight request so its connection can be reused. A picture
    // that has already decoded stays on the element; clearing it made the
    // next filter download that thumbnail again.
    job.img.onload = null;
    job.img.onerror = null;
    if (!(job.img.complete && job.img.naturalWidth > 0)) {
      job.img.removeAttribute("src");
    }
    releaseStill(job, false);
  }

  function trimStillJobs() {
    if (stillJobs.length < 64) {
      return;
    }
    stillJobs = stillJobs.filter(function (job) {
      return !job.settled;
    });
  }

  function viewerCoversGrid() {
    return !viewer.hidden && (viewer.dataset.fullscreen === "1" || !viewerDocked);
  }

  function viewportStillRank(nodeList) {
    const bounds = main.getBoundingClientRect();
    const visible = [];
    const nearby = [];
    Array.prototype.forEach.call(nodeList, function (cell) {
      if (!cell || !cell.isConnected) {
        return;
      }
      const rect = cell.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.right <= bounds.left || rect.left >= bounds.right) {
        return;
      }
      const row = { cell: cell, top: rect.top };
      if (rect.bottom > bounds.top && rect.top < bounds.bottom) {
        visible.push(row);
      } else {
        nearby.push(row);
      }
    });
    visible.sort(function (a, b) { return a.top - b.top; });
    nearby.sort(function (a, b) { return a.top - b.top; });
    const hungry = visible.some(function (row) {
      return !stillLooksGood(row.cell.querySelector("img"));
    });
    return (hungry ? visible : visible.concat(nearby.slice(0, STILL_NEAR_MAX))).map(function (row) {
      return { cell: row.cell };
    });
  }

  function paintGridStills() {
    if (stillFrame) {
      window.cancelAnimationFrame(stillFrame);
      stillFrame = 0;
    }
    if (stillSuspended) { return; }
    if (viewerCoversGrid()) {
      stillQueue.length = 0;
      stillTargets = new Set();
      stillJobs.forEach(cancelStill);
      return;
    }
    let ranked;
    const virtualNodes = document.querySelectorAll("#virtual-grid .cell");
    const stripNodes = document.querySelectorAll("#favorites .cell, #photos-together .cell");
    const visibleCells = stillObserver ? cellsByStreamRank(stillIntersecting) : [];
    if (virtualNodes.length || stripNodes.length) {
      const targets = [];
      Array.prototype.forEach.call(virtualNodes, function (cell) { targets.push(cell); });
      Array.prototype.forEach.call(stripNodes, function (cell) { targets.push(cell); });
      ranked = viewportStillRank(targets);
    } else if (stillObserver && stillObserverReady && visibleCells.length) {
      const visibleIds = new Set(visibleCells);
      const nearbyCells = cellsByStreamRank(stillNear).filter(function (cell) {
        return !visibleIds.has(cell);
      }).slice(0, STILL_NEAR_MAX);
      const hungry = visibleCells.some(function (cell) {
        return !stillLooksGood(cell.querySelector("img"));
      });
      ranked = (hungry ? visibleCells : visibleCells.concat(nearbyCells)).map(function (cell) { return { cell: cell }; });
    } else {
      const bounds = main.getBoundingClientRect();
      const candidates = [];
      if (stillObserver) {
        stillNear.forEach(function (cell) {
          if (cell.isConnected) {
            candidates.push(cell);
          }
        });
        if (!candidates.length) {
          stillIntersecting.forEach(function (cell) {
            if (cell.isConnected) {
              candidates.push(cell);
            }
          });
        }
      } else {
        main.querySelectorAll(".cell").forEach(function (cell) {
          candidates.push(cell);
        });
      }
      candidates.sort(function (a, b) { return a.offsetTop - b.offsetTop; });
      const visible = [];
      const nearby = [];
      candidates.forEach(function (cell) {
        const rect = cell.getBoundingClientRect();
        if (!rect.width || !rect.height || rect.right <= bounds.left || rect.left >= bounds.right) {
          return;
        }
        if (rect.bottom > bounds.top && rect.top < bounds.bottom) {
          visible.push({ cell: cell });
        } else {
          nearby.push({ cell: cell });
        }
      });
      const hungry = visible.some(function (row) {
        return !stillLooksGood(row.cell.querySelector("img"));
      });
      ranked = hungry ? visible : visible.concat(nearby.slice(0, STILL_NEAR_MAX));
    }
    stillTargets = new Set(ranked.map(function (row) { return row.cell; }));
    stillJobs.forEach(function (job) {
      if (!job.settled && (!job.cell.isConnected || job.url !== stillUrlFor(job.id))) {
        cancelStill(job);
      }
    });
    stillQueue.length = 0;
    stillBatching = true;
    ranked.forEach(function (row) { requestStill(row.cell, row.cell.dataset.id); });
    stillBatching = false;
    pumpStillQueue();
  }

  function scheduleGridStills() {
    if (!stillFrame) {
      stillFrame = window.requestAnimationFrame(function () {
        stillFrame = 0;
        paintGridStills();
      });
    }
  }

  function scheduleGridAfterResize() {
    const size = currentCellSize();
    const mode = gridMode();
    if (!metricsCache || metricsCache.clientWidth !== main.clientWidth || metricsCache.size !== size || metricsCache.mode !== mode) {
      metricsCache = null;
      virtualKey = "";
      scheduleVirtualGrid();
    }
    scheduleGridStills();
  }

  main.addEventListener("scroll", function () {
    hideThumbHover();
    scheduleVirtualGrid();
    scheduleGridStills();
  }, { passive: true });
  main.addEventListener("click", scheduleGridStills);
  window.addEventListener("resize", scheduleGridAfterResize, { passive: true });
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(scheduleGridAfterResize).observe(main);
  }

  function enqueueStill(cell, id, url, forceReload) {
    cell.dataset.stillWanted = url;
    let i;
    for (i = 0; i < stillQueue.length; i += 1) {
      if (stillQueue[i].cell === cell) {
        stillQueue[i] = { cell: cell, id: id, url: url, force: !!forceReload };
        if (!stillBatching) { pumpStillQueue(); }
        return;
      }
    }
    stillQueue.push({ cell: cell, id: id, url: url, force: !!forceReload });
    if (!stillBatching) { pumpStillQueue(); }
  }

  function pumpStillQueue() {
    if (stillSuspended || viewerCoversGrid()) { return; }
    while (stillActive < STILL_MAX && stillQueue.length) {
      startStillJob(stillQueue.shift());
    }
  }

  function startStillJob(queued) {
    const cell = queued && queued.cell;
    const id = queued && queued.id;
    const url = queued && queued.url;
    if (!cell || !id || !url || !cell.isConnected || cell.dataset.id !== id || !stillTargets.has(cell)) {
      pumpStillQueue();
      return;
    }
    const placeholder = cell.querySelector(".placeholder");
    let img = cell.querySelector("img");
    if (!placeholder || !img || !img.parentNode) {
      pumpStillQueue();
      return;
    }
    if (stillLooksGood(img, url)) {
      placeholder.hidden = true;
      img.hidden = false;
      pumpStillQueue();
      return;
    }
    const existing = liveStillJob(cell);
    if (existing && existing.url === url) {
      pumpStillQueue();
      return;
    }
    if (existing) {
      cancelStill(existing);
    }
    const item = itemById(id);
    const slotStatus = ((item.renditions || {}).status || {})[stillWhich(item)];
    const camera = url === mediaUrl(id, "camera");
    // A tile already showing a picture keeps it until the next one has loaded.
    const showing = !img.hidden && img.complete && img.naturalWidth > 0 ? img : null;
    const next = document.createElement("img");
    next.alt = "";
    next.hidden = true;
    next.setAttribute("data-still", url);
    if (!showing) {
      img.parentNode.replaceChild(next, img);
    }
    const gen = (Number(cell.dataset.stillGen) || 0) + 1;
    cell.dataset.stillGen = String(gen);
    cell.dataset.stillStarted = String(Date.now());
    const job = { cell: cell, id: id, url: url, gen: gen, img: next, timer: null, settled: false };
    stillJobs.push(job);
    trimStillJobs();
    stillActive += 1;
    next.onload = function () {
      if (job.settled) {
        return;
      }
      if (cell.dataset.stillGen === String(gen) && cell.dataset.id === id) {
        if (showing && showing.parentNode) {
          showing.parentNode.replaceChild(next, showing);
        }
        delete cell.dataset.stillErrorTried;
        stillOk[id] = url;
        rememberDecoded(next, url);
        delete cell.dataset.stillRetryAt;
        placeholder.hidden = true;
        next.hidden = false;
      }
      releaseStill(job);
    };
    next.onerror = function () {
      if (job.settled) {
        return;
      }
      if (camera) {
        cameraMissing[id] = true;
      }
      if (cell.dataset.stillGen === String(gen) && cell.dataset.id === id) {
        if (!showing) {
          next.hidden = true;
          placeholder.hidden = false;
        }
        if (slotStatus === "error") {
          cell.dataset.stillErrorTried = url;
          releaseStill(job);
          return;
        }
      }
      cell.dataset.stillRetryAt = String(Date.now() + 800);
      releaseStill(job);
    };
    next.src = url;
    job.timer = window.setTimeout(function () {
      if (job.settled) {
        return;
      }
      cancelStill(job);
      cell.dataset.stillRetryAt = String(Date.now() + 800);
      pumpStillQueue();
    }, STILL_STALL_MS);
  }

  function stillPlaceholder(item, which) {
    const status = ((item && item.renditions || {}).status || {})[which || stillWhich(item)];
    if (status === "ready") {
      return t("loadingPicture");
    }
    if (which === "preview" && status === "not-applicable") {
      return t(item.available === false ? "previewUnavailable" : "loadingPicture");
    }
    return t(status === "queued" || (item && String(item.id).indexOf("pending-") === 0)
      ? "creatingPreview" : "previewUnavailable");
  }

  function requestStill(cell, id, forceReload) {
    if (!cell || !id || !stillTargets.has(cell)) {
      return;
    }
    const img = cell.querySelector("img");
    const placeholder = cell.querySelector(".placeholder");
    if (!img || !placeholder) {
      return;
    }
    const url = stillUrlFor(id);
    if (hoverCell === cell && hoverVideo && hoverCell.contains(hoverVideo)) {
      return;
    }
    if (!forceReload && stillLooksGood(img, url)) {
      stillOk[id] = url;
      placeholder.hidden = true;
      img.hidden = false;
      return;
    }
    if (!forceReload && stillOk[id] === url) {
      img.setAttribute("data-still", url);
      if ((img.getAttribute("src") || "") !== url) {
        img.src = url;
      }
      placeholder.hidden = true;
      img.hidden = false;
      return;
    }
    const slotStatus = stillSlotStatus(id);
    placeholder.textContent = stillPlaceholder(itemById(id));
    if (slotStatus === "queued" && !cameraStandIn(itemById(id))) {
      placeholder.hidden = false;
      img.hidden = true;
      return;
    }
    if (slotStatus === "not-applicable") {
      placeholder.hidden = false;
      img.hidden = true;
      return;
    }
    if (slotStatus === "error" && cell.dataset.stillErrorTried === url && !forceReload) {
      placeholder.hidden = false;
      img.hidden = true;
      return;
    }
    const live = liveStillJob(cell);
    if (live && live.url === url) {
      return;
    }
    if (!forceReload && Number(cell.dataset.stillRetryAt || 0) > Date.now()) {
      return;
    }
    if (!forceReload && paintFromDecoded(img, url)) {
      stillOk[id] = url;
      placeholder.hidden = true;
      img.hidden = false;
      return;
    }
    enqueueStill(cell, id, url, forceReload);
  }

  function recoverStills() {
    paintGridStills();
  }

  function stillStats() {
    let live = 0;
    stillJobs.forEach(function (job) {
      if (!job.settled) {
        live += 1;
      }
    });
    return { active: stillActive, live: live, queued: stillQueue.length };
  }

  function mediaTransform() {
    let transform = "translate(" + tx + "px, " + ty + "px) scale(" + scale + ")";
    if (rotation) {
      const cx = naturalW / 2;
      const cy = naturalH / 2;
      transform += " translate(" + cx + "px, " + cy + "px) rotate(" + rotation + "deg) translate(" + (-cx) + "px, " + (-cy) + "px)";
    }
    return transform;
  }

  function applyMediaBox(el) {
    if (!el) {
      return;
    }
    el.style.transformOrigin = "0 0";
    el.style.transform = mediaTransform();
    if (naturalW && naturalH) {
      el.style.width = naturalW + "px";
      el.style.height = naturalH + "px";
    }
    if (el === viewerVideo) {
      el.style.objectFit = "fill";
      el.style.objectPosition = "center";
    }
  }

  function stagePoint(clientX, clientY) {
    const stage = document.getElementById("viewer-stage") || viewer;
    const rect = stage.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function snapshotViewTransform() {
    return {
      scale: scale,
      tx: tx,
      ty: ty,
      fitScale: fitScale,
      layoutW: layoutW,
      layoutH: layoutH,
      rotation: rotation,
    };
  }

  function restoreViewTransform(snap) {
    if (!snap) {
      return;
    }
    if (snap.layoutW > 0 && snap.layoutH > 0) {
      layoutW = snap.layoutW;
      layoutH = snap.layoutH;
      naturalW = layoutW;
      naturalH = layoutH;
    }
    rotation = snap.rotation || 0;
    fitScale = snap.fitScale || fitScale;
    scale = snap.scale;
    tx = snap.tx;
    ty = snap.ty;
    applyTransform();
    syncZoomChrome();
  }

  function applyTransform() {
    applyMediaBox(viewerImage);
    applyMediaBox(viewerOriginal);
    applyMediaBox(viewerVideo);
  }

  function fitViewer() {
    applyContainOrCover("fit");
  }

  function fillViewer() {
    applyContainOrCover("fill");
  }

  function applyContainOrCover(mode) {
    const box = viewerBox();
    const sw = box.w;
    const sh = box.h;
    if (!naturalW || !naturalH || !sw || !sh) {
      return;
    }
    const oriented = rotation % 180 === 0;
    const boxW = oriented ? naturalW : naturalH;
    const boxH = oriented ? naturalH : naturalW;
    const ratio = mode === "fill" ? Math.max(sw / boxW, sh / boxH) : Math.min(sw / boxW, sh / boxH);
    fitScale = ratio;
    if (!isFinite(fitScale) || fitScale <= 0) {
      fitScale = 1;
    }
    scale = fitScale;
    tx = (sw - naturalW * scale) / 2;
    ty = (sh - naturalH * scale) / 2;
    applyTransform();
    syncZoomChrome();
  }

  function applyFitMode() {
    if (fitMode === "fill") {
      fillViewer();
    } else {
      fitViewer();
    }
  }

  function setFitMode(mode) {
    fitMode = mode === "fill" ? "fill" : "fit";
    if (viewer) {
      viewer.dataset.fitMode = fitMode;
    }
    if (viewerFitBtn) {
      viewerFitBtn.setAttribute("aria-pressed", fitMode === "fit" ? "true" : "false");
    }
    if (viewerFillBtn) {
      viewerFillBtn.setAttribute("aria-pressed", fitMode === "fill" ? "true" : "false");
    }
    applyFitMode();
  }

  function toggleFitFill() {
    setFitMode(fitMode === "fill" ? "fit" : "fill");
  }

  function itemPixelSize(item) {
    const meta = (item && item.metadata) || {};
    const w = Number(meta.width) || 0;
    const h = Number(meta.height) || 0;
    if (w > 0 && h > 0) {
      // EXIF orientation 5-8 stores the picture a quarter turn off; browsers and previews show it upright.
      return Number(meta.orientation) >= 5 ? { w: h, h: w } : { w: w, h: h };
    }
    return null;
  }

  function resetViewTransform() {
    rotation = 0;
    scale = 1;
    fitScale = 1;
    tx = 0;
    ty = 0;
    naturalW = 0;
    naturalH = 0;
    layoutW = 0;
    layoutH = 0;
    showingOriginal = false;
    panning = false;
    panMoved = false;
    if (viewer) {
      viewer.dataset.rotation = "0";
    }
    syncOriginalChrome();
    syncZoomChrome();
  }

  function cancelOriginalPreload() {
    if (originalSwapTimer) {
      window.clearTimeout(originalSwapTimer);
      originalSwapTimer = 0;
    }
    if (originalPreload) {
      originalPreload.oncanplay = null;
      originalPreload.onerror = null;
      originalPreload.removeAttribute("src");
      originalPreload.load();
    }
    originalPreload = null;
    originalPreloadId = null;
  }

  function elementPixelSize(el) {
    if (el && el.videoWidth > 0 && el.videoHeight > 0) {
      return { w: el.videoWidth, h: el.videoHeight };
    }
    if (el && el.naturalWidth > 0 && el.naturalHeight > 0) {
      return { w: el.naturalWidth, h: el.naturalHeight };
    }
    return null;
  }

  function lockLayoutSize(item, el, refresh) {
    const measured = refresh ? elementPixelSize(el) : null;
    if (!refresh && layoutW > 0 && layoutH > 0) {
      naturalW = layoutW;
      naturalH = layoutH;
      return true;
    }
    const meta = measured || elementPixelSize(el) || itemPixelSize(item);
    if (meta) {
      layoutW = meta.w;
      layoutH = meta.h;
      naturalW = layoutW;
      naturalH = layoutH;
      return true;
    }
    if (layoutW > 0 && layoutH > 0) {
      naturalW = layoutW;
      naturalH = layoutH;
      return true;
    }
    return false;
  }

  function zoomRange() {
    return {
      min: fitScale * MIN_ZOOM_FACTOR,
      max: fitScale * MAX_ZOOM_FACTOR,
    };
  }

  function zoomAt(factor, cx, cy) {
    if (!naturalW || viewer.hidden) {
      return;
    }
    fitOnLoad = false;
    const range = zoomRange();
    const next = Math.min(range.max, Math.max(range.min, scale * factor));
    if (next === scale) {
      syncZoomChrome();
      return;
    }
    const ix = (cx - tx) / scale;
    const iy = (cy - ty) / scale;
    scale = next;
    tx = cx - ix * scale;
    ty = cy - iy * scale;
    applyTransform();
    syncZoomChrome();
  }

  function rotateDisplay() {
    if (viewer.hidden) {
      return;
    }
    rotation = (rotation + 90) % 360;
    viewer.dataset.rotation = String(rotation);
    applyFitMode();
  }

  function syncNavChrome() {
    const item = viewerIndex >= 0 ? items[viewerIndex] : null;
    if (viewerCrumb) {
      viewerCrumb.textContent = item && item.filename ? item.filename : "";
    }
    viewerPrev.disabled = viewerIndex <= 0;
    viewerNext.disabled = viewerIndex < 0 || viewerIndex >= items.length - 1;
    syncFavoriteChrome(item);
    syncRatingChrome(item);
    syncViewerSourceChrome();
  }

  function syncZoomChrome() {
    if (!viewerZoomSlider || !fitScale) {
      return;
    }
    const pct = Math.round((scale / fitScale) * 100);
    const clamped = Math.max(25, Math.min(1600, pct));
    if (Number(viewerZoomSlider.value) !== clamped) {
      viewerZoomSlider.value = String(clamped);
    }
    viewerZoomSlider.disabled = !(naturalW > 0 && naturalH > 0);
    if (viewerZoomPct) {
      viewerZoomPct.textContent = clamped + "%";
    }
  }

  function setZoomPercent(percent, cx, cy) {
    if (!naturalW || viewer.hidden || !fitScale) {
      return;
    }
    const range = zoomRange();
    const next = Math.min(range.max, Math.max(range.min, fitScale * (percent / 100)));
    if (next === scale) {
      syncZoomChrome();
      return;
    }
    const ix = (cx - tx) / scale;
    const iy = (cy - ty) / scale;
    scale = next;
    tx = cx - ix * scale;
    ty = cy - iy * scale;
    applyTransform();
    syncZoomChrome();
  }

  function isZoomed() {
    return fitScale > 0 && scale > fitScale + 0.001;
  }

  function hideSlideshowEmpty() {
    slideshowEmpty.hidden = true;
    slideshowEmpty.textContent = t("addPhotosFirst");
  }

  function showSlideshowEmpty() {
    slideshowEmpty.hidden = false;
    slideshowEmpty.textContent = t("addPhotosFirst");
  }

  function syncFullscreenChrome() {
    const on = appFullscreen || !!document.fullscreenElement;
    viewer.dataset.fullscreen = on ? "1" : "0";
    document.body.dataset.fullscreen = on ? "1" : "0";
    viewerFullscreen.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function enterFullscreen() {
    if (viewer.hidden) {
      return false;
    }
    appFullscreen = true;
    syncFullscreenChrome();
    const root = document.documentElement;
    if (root.requestFullscreen && !document.fullscreenElement) {
      const req = root.requestFullscreen();
      if (req && req.catch) {
        req.catch(function () {});
      }
    }
    return true;
  }

  function exitFullscreen() {
    const nativeOn = !!document.fullscreenElement;
    const was = appFullscreen || nativeOn;
    if (!was) {
      return false;
    }
    if (fullscreenExitRequested && !appFullscreen) {
      return false;
    }
    appFullscreen = false;
    if (nativeOn && document.exitFullscreen) {
      fullscreenExitRequested = true;
      const done = document.exitFullscreen();
      if (done && done.catch) {
        done.catch(function () {
          fullscreenExitRequested = false;
        });
      }
    }
    syncFullscreenChrome();
    return true;
  }

  function toggleFullscreen() {
    if (appFullscreen || document.fullscreenElement) {
      exitFullscreen();
      return;
    }
    enterFullscreen();
  }

  function syncSlideshowChrome() {
    viewer.dataset.slideshow = slideshowActive ? "1" : "0";
    viewer.dataset.slideshowPaused = slideshowActive && slideshowPaused ? "1" : "0";
    viewerSlideshow.setAttribute("aria-pressed", slideshowActive ? "true" : "false");
  }

  function clearSlideshowTimer() {
    if (slideshowTimer) {
      window.clearTimeout(slideshowTimer);
      slideshowTimer = 0;
    }
  }

  function stopSlideshow() {
    const was = slideshowActive;
    clearSlideshowTimer();
    slideshowActive = false;
    slideshowPaused = false;
    syncSlideshowChrome();
    return was;
  }

  function playSlideshowProxy(item) {
    if (!item || (item.kind !== "video" && item.kind !== "live") || !proxyReady(item)) {
      return;
    }
    const proxyUrl = mediaUrl(item.id, "proxy");
    resetViewerVideo();
    showViewerPlaceholder(false);
    viewerImage.hidden = true;
    resetViewerOriginal();
    showingOriginal = false;
    syncOriginalChrome();
    viewerVideo.hidden = false;
    viewerVideo.setAttribute("data-using-proxy", "1");
    viewerVideo.setAttribute("data-source-ready", item.id);
    setVideoSourceState("preview");
    viewerVideo.onloadedmetadata = function () {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      layoutVideo(item);
    };
    viewerVideo.src = proxyUrl;
    layoutVideo(item);
    const play = viewerVideo.play();
    if (play && play.catch) {
      play.catch(function () {});
    }
  }

  function scheduleSlideshow() {
    clearSlideshowTimer();
    if (!slideshowActive || slideshowPaused) {
      return;
    }
    slideshowTimer = window.setTimeout(function () {
      slideshowTimer = 0;
      slideshowAdvance();
    }, SLIDESHOW_MS);
  }

  function slideshowAdvance() {
    if (!slideshowActive || slideshowPaused || viewer.hidden) {
      return;
    }
    syncViewerIndex();
    if (!items.length) {
      stopSlideshow();
      return;
    }
    const next = viewerIndex < 0 ? 0 : (viewerIndex + 1) % items.length;
    openViewerAt(next);
    const item = items[next];
    playSlideshowProxy(item);
    scheduleSlideshow();
  }

  function startSlideshow() {
    hideSlideshowEmpty();
    if (!items.length) {
      showSlideshowEmpty();
      return false;
    }
    if (viewer.hidden) {
      openViewer(items[0].id);
    }
    if (viewer.hidden) {
      showSlideshowEmpty();
      return false;
    }
    setInfoOpen(false);
    slideshowActive = true;
    slideshowPaused = false;
    syncSlideshowChrome();
    const item = syncViewerIndex();
    playSlideshowProxy(item);
    scheduleSlideshow();
    return true;
  }

  function toggleSlideshowPause() {
    if (!slideshowActive) {
      return false;
    }
    slideshowPaused = !slideshowPaused;
    if (slideshowPaused) {
      clearSlideshowTimer();
    } else {
      scheduleSlideshow();
    }
    syncSlideshowChrome();
    return true;
  }

  function formatDateTaken(value) {
    if (!value || typeof value !== "string") {
      return "";
    }
    return value.replace("T", " ").replace(/Z$/, "").replace(/\.\d+$/, "");
  }

  function formatDateReadable(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ""));
    if (!match) {
      return formatDateTaken(value);
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const utc = new Date(Date.UTC(year, month - 1, day));
    if (month < 1 || month > 12 || day < 1 || day > 31 || utc.getUTCDate() !== day) {
      return formatDateTaken(value);
    }
    const weekday = utc.getUTCDay();
    const lang = window.LibraryI18n && LibraryI18n.getLanguage ? LibraryI18n.getLanguage() : "en";
    if (lang === "zh-Hans") {
      const weeks = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
      return year + "年" + month + "月" + day + "日 " + weeks[weekday];
    }
    const weeks = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return weeks[weekday] + ", " + months[month - 1] + " " + day + ", " + year;
  }

  function formatFileSize(bytes) {
    const n = Number(bytes);
    if (!isFinite(n) || n < 0) {
      return "";
    }
    if (n < 1024) {
      return String(n) + " B";
    }
    if (n < 1024 * 1024) {
      return (n / 1024).toFixed(1) + " KB";
    }
    if (n < 1024 * 1024 * 1024) {
      return (n / (1024 * 1024)).toFixed(1) + " MB";
    }
    return (n / (1024 * 1024 * 1024)).toFixed(1) + " GB";
  }

  function formatGps(lat, lon) {
    if (lat == null || lon == null) {
      return "";
    }
    const latitude = Number(lat);
    const longitude = Number(lon);
    if (!isFinite(latitude) || !isFinite(longitude)) {
      return "";
    }
    const ns = latitude >= 0 ? "N" : "S";
    const ew = longitude >= 0 ? "E" : "W";
    return Math.abs(latitude).toFixed(5) + "°" + ns + ", " + Math.abs(longitude).toFixed(5) + "°" + ew;
  }

  function primaryLocation(item) {
    const locs = (item && item.locations) || [];
    const want = item && item.kind === "video" ? "motion" : "still";
    let fallback = null;
    for (let i = 0; i < locs.length; i += 1) {
      const loc = locs[i];
      if (!loc) {
        continue;
      }
      if (loc.current && loc.component === want && loc.role === "primary") {
        return loc;
      }
      if (loc.current && !fallback) {
        fallback = loc;
      }
    }
    return fallback || locs[0] || null;
  }

  function appendFact(list, label, value) {
    if (!value) {
      return;
    }
    const row = document.createElement("div");
    row.className = "info-fact";
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    row.appendChild(dt);
    row.appendChild(dd);
    list.appendChild(row);
  }

  function renderFacts(item) {
    viewerFacts.innerHTML = "";
    const heading = document.createElement("p");
    heading.className = "info-heading";
    heading.textContent = t("file");
    viewerFacts.appendChild(heading);
    const list = document.createElement("dl");
    list.className = "info-fact-list";
    list.id = "viewer-fact-list";
    const meta = (item && item.metadata) || {};
    const loc = primaryLocation(item);
    appendFact(list, t("dateTaken"), formatDateTaken(item && item.capturedAt));
    appendFact(list, t("camera"), (meta.camera && String(meta.camera).trim()) || t("noCamera"));
    const width = Number(meta.width) || 0;
    const height = Number(meta.height) || 0;
    if (width > 0 && height > 0) {
      appendFact(list, t("dimensions"), width + " × " + height);
    }
    if (item && item.available === false) {
      const miss = document.createElement("p");
      miss.className = "info-missing";
      miss.id = "info-missing";
      miss.textContent = t("missingOriginal");
      viewerFacts.appendChild(miss);
      appendFact(list, t("lastKnown"), item.lastKnownPath || (loc && (loc.lastKnownPath || loc.libraryRelativePath)) || "");
    }
    if (loc) {
      appendFact(list, t("fileSize"), formatFileSize(loc.sizeBytes));
      appendFact(list, t("filePath"), loc.lastKnownPath || loc.libraryRelativePath || "");
      const hash = loc.sha256 || "";
      if (hash) {
        appendFact(list, t("fileHash"), hash);
      }
    }
    const rating = itemRating(item);
    if (typeInt(rating.suggested) || typeInt(rating.yours) || rating.pick || rating.reject || (rating.flags || []).length || rating.bestOfGroup) {
      appendFact(list, t("suggested"), typeInt(rating.suggested) ? starText(rating.suggested) : "");
      const scores = rating.scores;
      if (scores) {
        [
          ["scoreSharpness", "sharpness"],
          ["scoreExposure", "exposure"],
          ["scoreFace", "face"],
          ["scoreThirds", "thirds"],
          ["scoreGold", "gold"],
          ["scoreMix", "mix"]
        ].forEach(function (pair) {
          const raw = scores[pair[1]];
          if (raw == null || raw === "" || !isFinite(Number(raw))) {
            appendFact(list, t(pair[0]), "—");
            return;
          }
          appendFact(list, t(pair[0]), String(Math.round(Number(raw) * 100)));
        });
      }
      appendFact(list, t("yours"), typeInt(rating.yours) ? starText(rating.yours) : "");
      if (rating.pick) {
        appendFact(list, t("pick"), t("pick"));
      }
      if (rating.reject) {
        appendFact(list, t("reject"), t("reject"));
      }
      if (rating.bestOfGroup) {
        appendFact(list, t("bestOfGroup"), t("bestOfGroup"));
      }
      const flags = (rating.flags || []).map(flagLabel).filter(Boolean);
      if (flags.length) {
        appendFact(list, t("rating"), flags.join(" · "));
      }
    }
    appendFact(list, t("gps"), formatGps(meta.latitude, meta.longitude));
    const extras = alsoAtPaths(item);
    if (extras.length) {
      appendFact(list, t("alsoAt"), extras.join(" · "));
    }
    viewerFacts.appendChild(list);
    if (extras.length || filenameSiblings(item).length > 1) {
      const compareBtn = document.createElement("button");
      compareBtn.type = "button";
      compareBtn.id = "info-compare-copies";
      compareBtn.className = "compare-copies";
      compareBtn.textContent = t("compareCopies");
      compareBtn.addEventListener("click", function () {
        openCompareForItem(item);
      });
      viewerFacts.appendChild(compareBtn);
    }
  }

  function alsoAtPaths(item) {
    const loc = primaryLocation(item);
    const primary = loc ? (loc.lastKnownPath || loc.libraryRelativePath || loc.pathFromVolumeRoot || "") : "";
    const extras = [];
    currentComponentLocations(item).forEach(function (row) {
      const path = row.lastKnownPath || row.libraryRelativePath || row.pathFromVolumeRoot || "";
      if (path && path !== primary && extras.indexOf(path) < 0) {
        extras.push(path);
      }
    });
    return extras;
  }

  function currentComponentLocations(item) {
    const locs = (item && item.locations) || [];
    const want = item && item.kind === "video" ? "motion" : "still";
    const current = [];
    const fallback = [];
    locs.forEach(function (row) {
      if (!row || !row.current) {
        return;
      }
      fallback.push(row);
      if (row.component === want) {
        current.push(row);
      }
    });
    return current.length ? current : fallback;
  }

  function filenameSiblings(item) {
    const name = ((item && item.filename) || "").toLowerCase();
    if (!name) {
      return item ? [item] : [];
    }
    return items.filter(function (row) {
      return ((row && row.filename) || "").toLowerCase() === name;
    });
  }

  function findItemById(id) {
    const index = itemIndexById[id];
    return index != null ? items[index] : extraById[id] || null;
  }

  function sideFromItem(item, loc, index) {
    const meta = (item && item.metadata) || {};
    const row = loc || {};
    const path = row.lastKnownPath || row.libraryRelativePath || row.pathFromVolumeRoot || "";
    const folder = path ? path.replace(/[\\/][^\\/]+$/, "") : "";
    return {
      itemId: item && item.id,
      filename: item && item.filename,
      kind: item && item.kind,
      capturedAt: item && item.capturedAt,
      width: meta.width,
      height: meta.height,
      sizeBytes: row.sizeBytes,
      path: path,
      folder: folder,
      sha256: row.sha256 || ((item && item.id && String(item.id).indexOf("pending-") !== 0) ? item.id : ""),
      role: row.role,
      available: item && item.available,
      locationIndex: index
    };
  }

  function groupFromItems(list, reason, key) {
    const sides = [];
    const ids = [];
    (list || []).forEach(function (item) {
      if (!item || !item.id) {
        return;
      }
      if (ids.indexOf(item.id) < 0) {
        ids.push(item.id);
      }
      const locs = currentComponentLocations(item);
      if (reason === "hash" && locs.length > 1) {
        locs.forEach(function (loc, index) {
          sides.push(sideFromItem(item, loc, index));
        });
        return;
      }
      sides.push(sideFromItem(item, locs[0] || {}, 0));
    });
    return { key: key || reason, reason: reason, itemIds: ids, sides: sides };
  }

  function compareOpen() {
    return !!(duplicateCompare && duplicateCompare.open);
  }

  function closeCompare() {
    if (duplicateCompare && duplicateCompare.open) {
      duplicateCompare.close();
    }
  }

  function shortHash(value) {
    const text = value ? String(value) : "";
    if (text.length <= 16) {
      return text;
    }
    return text.slice(0, 12) + "…";
  }

  function compareMediaUrl(side) {
    if (side && side.kind === "video") {
      return mediaUrl(side.itemId, "poster");
    }
    const status = (((itemById(side.itemId) || {}).renditions) || {}).status || {};
    return mediaUrl(side.itemId, status.preview === "not-applicable" ? "original" : "preview");
  }

  function paintCompare() {
    if (!duplicateCompareSides) {
      return;
    }
    const group = compareGroups[compareIndex];
    duplicateCompareSides.innerHTML = "";
    if (duplicateCompareEmpty) {
      duplicateCompareEmpty.hidden = !!group;
    }
    if (duplicateCompareApply) {
      duplicateCompareApply.hidden = !group;
    }
    if (duplicateCompareMeta) {
      if (!group) {
        duplicateCompareMeta.textContent = "";
      } else if (group.reason === "hash" && (group.itemIds || []).length === 1) {
        duplicateCompareMeta.textContent = t("sameLibraryItem");
      } else {
        duplicateCompareMeta.textContent = "";
      }
    }
    if (duplicateCompareNav) {
      duplicateCompareNav.hidden = compareGroups.length < 2;
    }
    if (duplicateCompareIndex) {
      duplicateCompareIndex.textContent = compareGroups.length
        ? t("compareGroup", { current: compareIndex + 1, total: compareGroups.length })
        : "";
    }
    if (duplicateComparePrev) {
      duplicateComparePrev.disabled = compareIndex <= 0;
    }
    if (duplicateCompareNext) {
      duplicateCompareNext.disabled = compareIndex >= compareGroups.length - 1;
    }
    if (!group) {
      return;
    }
    (group.sides || []).forEach(function (side, index) {
      const article = document.createElement("article");
      article.className = "compare-side";
      article.setAttribute("data-item-id", side.itemId || "");
      article.setAttribute("data-side", String(index));
      const img = document.createElement("img");
      img.alt = side.filename || "";
      img.src = compareMediaUrl(side);
      article.appendChild(img);
      const list = document.createElement("dl");
      list.className = "compare-stats info-fact-list";
      const width = Number(side.width) || 0;
      const height = Number(side.height) || 0;
      if (width > 0 && height > 0) {
        appendFact(list, t("dimensions"), width + " × " + height);
      }
      appendFact(list, t("fileSize"), formatFileSize(side.sizeBytes));
      appendFact(list, t("filePath"), side.path || "");
      appendFact(list, t("folder"), side.folder || "");
      appendFact(list, t("dateTaken"), formatDateTaken(side.capturedAt));
      appendFact(list, t("fileHash"), shortHash(side.sha256));
      article.appendChild(list);
      const choice = document.createElement("div");
      choice.className = "compare-choice";
      const itemId = side.itemId || ("side-" + index);
      const groupName = "compare-choice-" + itemId + "-" + index;
      const selected = compareChoices[itemId] || "keep";
      ["keep", "remove"].forEach(function (value) {
        const label = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = groupName;
        radio.value = value;
        radio.checked = selected === value;
        radio.addEventListener("change", function () {
          if (radio.checked) {
            compareChoices[itemId] = value;
            syncCompareChoiceRadios(itemId, value);
          }
        });
        label.appendChild(radio);
        label.appendChild(document.createTextNode(value === "keep" ? t("keep") : t("remove")));
        choice.appendChild(label);
      });
      article.appendChild(choice);
      duplicateCompareSides.appendChild(article);
    });
  }

  function syncCompareChoiceRadios(itemId, value) {
    if (!duplicateCompareSides) {
      return;
    }
    Array.from(duplicateCompareSides.querySelectorAll(".compare-side")).forEach(function (el) {
      if ((el.getAttribute("data-item-id") || "") !== itemId) {
        return;
      }
      Array.from(el.querySelectorAll('input[type="radio"]')).forEach(function (node) {
        node.checked = node.value === value;
      });
    });
  }

  function showCompare(groups) {
    compareGroups = (groups || []).filter(function (group) {
      return group && (group.sides || []).length;
    });
    compareIndex = 0;
    compareChoices = {};
    compareGroups.forEach(function (group) {
      (group.itemIds || []).forEach(function (id) {
        if (id && !compareChoices[id]) {
          compareChoices[id] = "keep";
        }
      });
    });
    paintCompare();
    if (duplicateCompare && duplicateCompare.showModal) {
      if (!duplicateCompare.open) {
        duplicateCompare.showModal();
      }
      return;
    }
  }

  function openDetectedCompare() {
    return fetch("/api/duplicates").then(readJson).then(function (body) {
      showCompare((body && body.groups) || []);
    }).catch(function () {
      showCompare([]);
    });
  }

  function openCompareForIds(ids) {
    const list = [];
    const seen = {};
    (ids || []).forEach(function (id) {
      const item = findItemById(id);
      if (item && !seen[item.id]) {
        seen[item.id] = true;
        list.push(item);
      }
    });
    if (list.length < 2) {
      return;
    }
    showCompare([groupFromItems(list, "selection", "selection")]);
  }

  function openCompareForItem(item) {
    if (!item) {
      return;
    }
    const groups = [];
    const locs = currentComponentLocations(item);
    if (locs.length > 1) {
      groups.push(groupFromItems([item], "hash", "hash:" + item.id));
    }
    const siblings = filenameSiblings(item);
    if (siblings.length > 1) {
      groups.push(groupFromItems(siblings, "filename", "name:" + String(item.filename || "").toLowerCase()));
    }
    if (!groups.length) {
      groups.push(groupFromItems([item], "item", "item:" + item.id));
    }
    showCompare(groups);
  }

  function applyCompareChoices() {
    const gone = {};
    Object.keys(compareChoices).forEach(function (id) {
      if (compareChoices[id] === "remove") {
        gone[id] = true;
      }
    });
    const ids = Object.keys(gone);
    closeCompare();
    if (!ids.length) {
      return;
    }
    askRemove(ids);
  }

  function zoomActual() {
    if (!naturalW || viewer.hidden) {
      return;
    }
    fitOnLoad = false;
    const box = viewerBox();
    const sw = box.w;
    const sh = box.h;
    scale = 1;
    tx = (sw - naturalW * scale) / 2;
    ty = (sh - naturalH * scale) / 2;
    applyTransform();
    syncZoomChrome();
  }

  function zoomByStep(direction) {
    if (viewer.hidden || !naturalW) {
      return;
    }
    const box = viewerBox();
    const cx = box.w / 2;
    const cy = box.h / 2;
    zoomAt(direction > 0 ? 1.1 : 1 / 1.1, cx, cy);
  }

  function syncFavoriteChrome(item) {
    const on = !!(item && item.favorite);
    viewerFavorite.textContent = on ? "♥" : "♡";
    viewerFavorite.setAttribute("aria-pressed", on ? "true" : "false");
    viewerFavorite.setAttribute("aria-label", on ? t("unfavorite") : t("favorite"));
  }

  function itemRating(item) {
    return (item && item.rating) || {};
  }

  function starText(count) {
    const n = Number(count) || 0;
    let out = "";
    for (let i = 1; i <= 5; i += 1) {
      out += i <= n ? "★" : "☆";
    }
    return out;
  }

  function flagLabel(flag) {
    if (flag === "blurry") {
      return t("blurry");
    }
    if (flag === "too-dark") {
      return t("tooDark");
    }
    if (flag === "too-bright") {
      return t("tooBright");
    }
    return flag;
  }

  function syncRatingChrome(item) {
    const rating = itemRating(item);
    if (viewerRating) {
      viewerRating.hidden = !item || item.kind === "video";
    }
    const yours = rating.yours;
    const suggested = rating.suggested;
    const shown = typeInt(yours) ? yours : suggested;
    document.querySelectorAll(".viewer-star").forEach(function (btn) {
      const n = Number(btn.getAttribute("data-stars"));
      const on = typeInt(shown) && n <= shown;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("suggested", !typeInt(yours) && typeInt(suggested) && n <= suggested);
    });
    if (viewerPick) {
      viewerPick.setAttribute("aria-pressed", rating.pick ? "true" : "false");
    }
    if (viewerReject) {
      viewerReject.setAttribute("aria-pressed", rating.reject ? "true" : "false");
    }
  }

  function typeInt(value) {
    return typeof value === "number" && isFinite(value);
  }

  function postItemRating(id, body) {
    return fetch("/api/items/" + encodeURIComponent(id) + "/rating", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(readJson).then(function (updated) {
      if (!updated || !updated.id) {
        return updated;
      }
      items.forEach(function (item, index) {
        if (item.id === updated.id) {
          items[index] = updated;
        }
      });
      if (extraById[updated.id]) {
        extraById[updated.id] = updated;
      }
      syncRatingChrome(updated);
      renderKey = "";
      render();
      return updated;
    });
  }

  function rateViewer(patch) {
    const item = syncViewerIndex();
    if (!item) {
      return;
    }
    postItemRating(item.id, patch).catch(function () {});
  }

  function infoOpen() {
    return !!(viewerInfoPanel && !viewerInfoPanel.hidden);
  }

  function setInfoOpen(open) {
    if (!viewerInfoPanel || !viewerInfo) {
      return;
    }
    viewerInfoPanel.hidden = !open;
    viewerInfo.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function syncOriginalChrome() {
    openOriginalBtn.textContent = t("open");
    openOriginalBtn.removeAttribute("aria-pressed");
    viewer.dataset.showingOriginal = showingOriginal ? "1" : "0";
    syncViewerSourceChrome();
  }

  function setVideoSourceState(state) {
    videoSourceState = state || "";
    syncViewerSourceChrome();
  }

  function syncViewerSourceChrome() {
    if (!viewerSource) {
      return;
    }
    const item = viewerIndex >= 0 ? items[viewerIndex] : null;
    const isVideo = !!(item && (item.kind === "video" || item.kind === "live"));
    const hasSrc = !!(viewerVideo && (viewerVideo.currentSrc || viewerVideo.getAttribute("src")));
    if (viewer.hidden || !isVideo || (viewerVideo && viewerVideo.hidden) || !hasSrc) {
      viewerSource.hidden = true;
      viewerSource.textContent = "";
      delete viewerSource.dataset.state;
      return;
    }
    let state = videoSourceState || "preview";
    if (usingProxy() && state !== "loading" && state !== "unavailable") {
      state = "preview";
    } else if (usingPlayback() && state !== "loading") {
      state = "full";
    }
    viewerSource.hidden = false;
    viewerSource.textContent = sourceLabel(state);
    viewerSource.dataset.state = state;
  }

  function stepViewer(delta) {
    syncViewerIndex();
    if (!items.length) {
      return;
    }
    let next = viewerIndex;
    const limit = items.length;
    for (let n = 0; n < limit; n += 1) {
      next += delta;
      if (slideshowActive) {
        next = ((next % limit) + limit) % limit;
      } else if (next < 0 || next >= limit) {
        return;
      }
      if (!isStackHidden(items[next])) {
        openViewerAt(next);
        if (slideshowActive && !slideshowPaused) {
          playSlideshowProxy(items[next]);
          scheduleSlideshow();
        }
        return;
      }
    }
  }

  function resetViewerOriginal() {
    if (!viewerOriginal) {
      return;
    }
    viewerOriginal.onload = null;
    viewerOriginal.onerror = null;
    viewerOriginal.removeAttribute("src");
    viewerOriginal.hidden = true;
  }

  function resetViewerVideo() {
    cancelOriginalPreload();
    viewerVideo.pause();
    viewerVideo.onloadedmetadata = null;
    viewerVideo.onloadeddata = null;
    viewerVideo.onerror = null;
    viewerVideo.removeAttribute("src");
    viewerVideo.removeAttribute("poster");
    viewerVideo.removeAttribute("data-source-ready");
    viewerVideo.removeAttribute("data-using-proxy");
    viewerVideo.removeAttribute("data-using-playback");
    viewerVideo.load();
    viewerVideo.hidden = true;
    videoSourceState = "";
    viewerWantPlay = false;
    hideViewerScrub();
    syncViewerSourceChrome();
  }

  let viewerMuted = false;
  let viewerVolume = 1;

  function applyViewerVolume() {
    if (viewerVideo) {
      viewerVideo.muted = viewerMuted || viewerVolume <= 0;
      viewerVideo.volume = viewerMuted ? 0 : viewerVolume;
    }
    if (viewerMute) {
      const muted = !!(viewerVideo && viewerVideo.muted);
      viewerMute.setAttribute("aria-pressed", muted ? "true" : "false");
      viewerMute.textContent = muted ? t("unmute") : t("mute");
      viewerMute.title = muted ? "Unmute" : "Mute";
    }
    if (viewerVolumeSlider) {
      viewerVolumeSlider.value = String(Math.round(viewerVolume * 100));
    }
  }

  function hideViewerScrub() {
    if (viewerScrubWrap) {
      viewerScrubWrap.hidden = true;
    }
    if (viewerScrub) {
      viewerScrub.value = "0";
    }
    if (viewerScrubTime) {
      viewerScrubTime.textContent = "0:00";
    }
  }

  function showViewerScrub() {
    if (viewerScrubWrap) {
      viewerScrubWrap.hidden = false;
    }
    applyViewerVolume();
    syncViewerScrub();
  }

  function syncViewerScrub() {
    if (!viewerScrub || viewerVideo.hidden) {
      return;
    }
    const duration = viewerVideo.duration;
    if (!isFinite(duration) || duration <= 0) {
      if (viewerScrubTime) {
        viewerScrubTime.textContent = formatDuration(viewerVideo.currentTime || 0);
      }
      return;
    }
    if (!scrubbingViewer) {
      viewerScrub.value = String(Math.round((viewerVideo.currentTime / duration) * 1000));
    }
    if (viewerScrubTime) {
      viewerScrubTime.textContent = formatDuration(viewerVideo.currentTime) + " / " + formatDuration(duration);
    }
  }

  function loadViewerOriginal(item) {
    if (!viewerOriginal || !item || item.available === false || item.kind === "video") {
      resetViewerOriginal();
      showingOriginal = false;
      syncOriginalChrome();
      return;
    }
    const itemId = item.id;
    const url = mediaUrl(itemId, "original");
    const probe = new Image();
    probe.onload = function () {
      if (viewerIndex < 0 || !items[viewerIndex] || items[viewerIndex].id !== itemId || viewer.hidden) {
        return;
      }
      viewerOriginal.onload = function () {
        if (viewerIndex < 0 || !items[viewerIndex] || items[viewerIndex].id !== itemId || viewer.hidden) {
          return;
        }
        const fresh = !naturalW;
        lockLayoutSize(item, viewerOriginal);
        viewerOriginal.hidden = false;
        viewerPlaceholder.hidden = true;
        showingOriginal = true;
        if (fresh) {
          applyFitMode();
        } else {
          applyTransform();
        }
        syncOriginalChrome();
      };
      viewerOriginal.onerror = function () {
        resetViewerOriginal();
        showingOriginal = false;
        syncOriginalChrome();
      };
      viewerOriginal.src = url;
      viewerOriginal.setAttribute("data-which", "original");
    };
    probe.onerror = function () {};
    probe.src = url;
  }

  function proxyReady(item) {
    return !!item && ((item.renditions || {}).status || {}).proxy === "ready";
  }

  // What the viewer shows before the original: the preview, or for a photo
  // without one its thumb or the camera thumbnail its tile already loaded.
  function viewerStillWhich(item) {
    if (!item) {
      return "";
    }
    const status = (item.renditions || {}).status || {};
    if (item.kind === "video") {
      return status.poster === "ready" ? "poster" : "";
    }
    if (status.preview === "ready") {
      return "preview";
    }
    if (status.preview !== "not-applicable") {
      return "";
    }
    if (status.thumb === "ready") {
      return "thumb";
    }
    return stillOk[item.id] === mediaUrl(item.id, "camera") ? "camera" : "";
  }

  function stillPreviewReady(item) {
    return !!viewerStillWhich(item);
  }

  function hintWanted(itemId) {
    if (!itemId) {
      return;
    }
    fetch("/api/items/" + encodeURIComponent(itemId) + "/want", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).catch(function () {});
  }

  function adoptReadyViewerStill(item) {
    if (!item || viewer.hidden || viewerItemId !== item.id || item.kind === "video") {
      return;
    }
    const which = viewerStillWhich(item);
    if (!which) {
      if (!viewerPlaceholder.hidden) {
        viewerPlaceholder.textContent = stillPlaceholder(item, "preview");
      }
      return;
    }
    const url = mediaUrl(item.id, which);
    if (showingOriginal || (viewerImage.getAttribute("src") === url && viewerImage.complete && viewerImage.naturalWidth > 0)) {
      return;
    }
    showViewerPlaceholder(false);
    viewerImage.hidden = false;
    fitOnLoad = !naturalW;
    viewerImage.onload = function () {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      showViewerPlaceholder(false);
      viewerImage.hidden = false;
      lockLayoutSize(item, viewerImage);
      if (fitOnLoad) {
        applyFitMode();
        fitOnLoad = false;
      } else {
        applyTransform();
      }
      loadViewerOriginal(item);
    };
    viewerImage.onerror = function () {
      if (viewerItemId !== item.id) {
        return;
      }
      viewerImage.removeAttribute("src");
      showViewerPlaceholder(true, item);
      if (item.available !== false) {
        loadViewerOriginal(item);
      }
    };
    viewerImage.src = url;
    viewerImage.setAttribute("data-which", which);
  }

  function watchViewerStill(itemId) {
    let tries = 0;
    function tick() {
      if (viewer.hidden || viewerItemId !== itemId) {
        return;
      }
      const item = findItemById(itemId);
      if (item && stillPreviewReady(item)) {
        adoptReadyViewerStill(item);
        return;
      }
      tries += 1;
      if (tries < 12) {
        window.setTimeout(tick, 200);
      }
    }
    window.setTimeout(tick, 200);
  }

  function showRevealFailed() {
    unavailableBanner.hidden = false;
    if (revealError) {
      revealError.hidden = false;
      revealError.textContent = t("originalMissing");
    }
    revealOriginalBtn.disabled = true;
    openOriginalBtn.disabled = true;
  }

  function clearRevealFailed() {
    if (revealError) {
      revealError.hidden = true;
    }
  }

  function renderViewerStack(item) {
    if (!viewerStack) {
      return;
    }
    viewerStack.innerHTML = "";
    const stack = item && item.stack;
    if (!item || !stack || !stack.itemIds || stack.itemIds.length < 1) {
      viewerStack.hidden = true;
      return;
    }
    if (stack.kind === "live" && stack.itemIds.length === 1) {
      const stillBtn = document.createElement("button");
      stillBtn.type = "button";
      stillBtn.textContent = t("stackStill");
      stillBtn.setAttribute("aria-current", item.kind === "video" ? "false" : "true");
      stillBtn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        openViewer(item.id);
      });
      const liveBtn = document.createElement("button");
      liveBtn.type = "button";
      liveBtn.textContent = t("stackLive");
      liveBtn.setAttribute("aria-current", viewerVideo && !viewerVideo.hidden ? "true" : "false");
      liveBtn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (typeof showLiveMotion === "function") {
          showLiveMotion(item);
        } else if (typeof toggleViewerPlay === "function") {
          toggleViewerPlay();
        }
      });
      viewerStack.appendChild(stillBtn);
      viewerStack.appendChild(liveBtn);
      viewerStack.hidden = false;
      return;
    }
    if (stack.itemIds.length < 2) {
      viewerStack.hidden = true;
      return;
    }
    stack.itemIds.forEach(function (id, index) {
      const member = itemById(id) || { id: id };
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.id = id;
      btn.setAttribute("aria-current", id === item.id ? "true" : "false");
      const img = document.createElement("img");
      img.alt = "";
      img.src = mediaUrl(id, "thumb");
      btn.appendChild(img);
      const label = document.createElement("span");
      if (stack.kind === "live") {
        label.textContent = index === 0 ? t("stackStill") : t("stackLive");
      } else {
        label.textContent = String(index + 1);
      }
      btn.appendChild(label);
      btn.title = (member.filename || id);
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        openViewer(id);
      });
      viewerStack.appendChild(btn);
    });
    viewerStack.hidden = false;
  }

  function syncViewerChrome(item) {
    renderViewerStack(item);
    const available = !!(item && item.available);
    const lastFile = !!(item && item.lastKnownFile);
    const lastFolder = !!(item && item.lastKnownFolder);
    unavailableBanner.hidden = available;
    revealOriginalBtn.disabled = !(available || lastFile);
    if (locateOriginalBtn) {
      locateOriginalBtn.hidden = available;
      locateOriginalBtn.disabled = !lastFolder && !lastFile;
    }
    openOriginalBtn.disabled = !available;
    if (available) {
      clearRevealFailed();
    }
    playPreviewBtn.disabled = true;
    syncNavChrome();
    syncOriginalChrome();
    syncZoomChrome();
    if (!item || !proxyReady(item)) {
      return;
    }
    const itemId = item.id;
    fetch(mediaUrl(itemId, "proxy"), { method: "HEAD" }).then(function (res) {
      if (viewerIndex < 0 || !items[viewerIndex] || items[viewerIndex].id !== itemId) {
        return;
      }
      playPreviewBtn.disabled = !res.ok;
    }).catch(function () {
      if (viewerIndex < 0 || !items[viewerIndex] || items[viewerIndex].id !== itemId) {
        return;
      }
      playPreviewBtn.disabled = true;
    });
  }

  function showViewerPlaceholder(show, item) {
    viewerPlaceholder.hidden = !show;
    if (show) {
      viewerPlaceholder.textContent = stillPlaceholder(item, item && item.kind === "video" ? "poster" : "preview");
      viewerImage.hidden = true;
      resetViewerOriginal();
    }
  }

  function clearAnnotateError() {
    if (!annotateError) {
      return;
    }
    annotateError.hidden = true;
    annotateError.textContent = "";
  }

  function clearAnnotateFields() {
    [personField, placeField, thingField].forEach(function (field) {
      if (!field) {
        return;
      }
      field.value = "";
      delete field.dataset.committed;
      delete field.dataset.renameId;
    });
    namingPersonId = "";
    if (personField) {
      personField.placeholder = t("person");
    }
  }

  function peopleWidthForDock() {
    return sideOpen ? sideWidth : 0;
  }

  function canDockViewer() {
    if (!workspace) {
      return false;
    }
    return workspace.clientWidth >= 280 + 320 + peopleWidthForDock() + 12;
  }

  function clampPreviewWidth(next) {
    const peopleW = peopleWidthForDock();
    const splitters = 12;
    let maxW = 480;
    if (workspace) {
      maxW = workspace.clientWidth - 120 - peopleW - splitters;
    }
    // Prefer 320; if the row is tighter, shrink the preview so the grid keeps 120.
    const lo = Math.min(320, Math.max(0, maxW));
    const hi = Math.max(lo, maxW);
    return Math.max(lo, Math.min(hi, Math.round(next)));
  }

  function applyPreviewLayout() {
    if (!workspace) {
      return;
    }
    previewWidth = clampPreviewWidth(previewWidth);
    workspace.style.setProperty("--preview-width", previewWidth + "px");
    workspace.classList.toggle("preview-docked", viewerDocked && !viewer.hidden);
    if (previewSplitter) {
      previewSplitter.hidden = !(viewerDocked && !viewer.hidden);
      previewSplitter.title = t("resizePreview");
    }
  }

  function setViewerDocked(docked) {
    viewerDocked = !!docked;
    applyPreviewLayout();
  }

  function hideViewerChrome() {
    stopSlideshow();
    exitFullscreen();
    viewer.hidden = true;
    setViewerDocked(false);
    scheduleGridStills();
    viewerImage.removeAttribute("src");
    viewerImage.hidden = false;
    resetViewerOriginal();
    resetViewerVideo();
    resetViewTransform();
    unavailableBanner.hidden = true;
    viewerPlaceholder.hidden = true;
    clearRevealFailed();
    revealOriginalBtn.disabled = true;
    if (locateOriginalBtn) {
      locateOriginalBtn.disabled = true;
      locateOriginalBtn.hidden = true;
    }
    openOriginalBtn.disabled = true;
    setInfoOpen(false);
    playPreviewBtn.disabled = true;
    hideViewerScrub();
    syncFavoriteChrome(null);
    viewerIndex = -1;
    viewerItemId = null;
    panning = false;
    panMoved = false;
    if (viewerCrumb) {
      viewerCrumb.textContent = "";
    }
    clearAnnotateError();
    clearAnnotateFields();
    viewerFacts.innerHTML = "";
    if (peopleLabels) {
      peopleLabels.innerHTML = "";
    }
    if (placeLabels) {
      placeLabels.innerHTML = "";
    }
    if (thingsLabels) {
      thingsLabels.innerHTML = "";
    }
    const transcriptWrap = document.getElementById("viewer-transcript-wrap");
    if (transcriptWrap) {
      transcriptWrap.hidden = true;
    }
    syncSelectionChrome();
  }

  function closeViewer() {
    const restoreLevel = savedLevel;
    const restoreScroll = savedScroll;
    const restoreFilter = copyFilter(savedFilter);
    const restoreSearch = savedSearch;
    const filterChanged = !filtersEqual(filter, restoreFilter);
    hideViewerChrome();
    if (!skipHistory) {
      stayOnLiveOrigin({ library: true, view: "grid" }, "", true);
    }
    applyFilterState(restoreFilter, restoreSearch);
    function finish() {
      refreshInspectorFromItems();
      window.requestAnimationFrame(function () {
        main.scrollTop = restoreScroll;
      });
    }
    if (settings.zoomLevel !== restoreLevel) {
      setLevel(restoreLevel, true, true).then(finish);
    } else if (filterChanged) {
      renderKey = "";
      loadCatalog().then(finish);
    } else {
      finish();
    }
  }

  function originalVideoType(item) {
    const name = ((item && item.filename) || "").toLowerCase();
    if (name.endsWith(".mp4") || name.endsWith(".m4v")) {
      return "video/mp4";
    }
    if (name.endsWith(".webm")) {
      return "video/webm";
    }
    if (name.endsWith(".mov")) {
      return "video/quicktime";
    }
    if (name.endsWith(".avi")) {
      return "video/x-msvideo";
    }
    if (name.endsWith(".mkv")) {
      return "video/x-matroska";
    }
    return "";
  }

  function browserCanPlayOriginal(item) {
    let type = originalVideoType(item);
    if (!type) {
      return false;
    }
    // An iPhone .MOV is the same ISO box layout as MP4, and Chromium plays it
    // even though canPlayType("video/quicktime") answers "". Whether the HEVC
    // or H.264 inside decodes is checked on the loaded preload (videoWidth).
    if (type === "video/quicktime") {
      type = "video/mp4";
    }
    const result = viewerVideo.canPlayType(type);
    return result === "probably" || result === "maybe";
  }

  // Audio-only success: the container opened but the video codec did not
  // decode (for example HEVC on a browser without an HEVC decoder).
  function decodedNoPicture(video) {
    return !!video && video.readyState >= 1 && !(video.videoWidth > 0);
  }

  function playbackStatus(item) {
    return (((item && item.renditions) || {}).status || {}).playback || "";
  }

  function playbackReady(item) {
    return playbackStatus(item) === "ready";
  }

  function prefersDerivedPlayback(item) {
    const name = ((item && item.filename) || "").toLowerCase();
    return name.endsWith(".avi") || name.endsWith(".mkv");
  }

  function mediaWhichUrl(item, which) {
    return mediaUrl(item.id, which);
  }

  function usingProxy() {
    return viewerVideo.getAttribute("data-using-proxy") === "1";
  }

  function usingPlayback() {
    return viewerVideo.getAttribute("data-using-playback") === "1";
  }

  function markVideoWhich(which) {
    if (which === "proxy") {
      viewerVideo.setAttribute("data-using-proxy", "1");
      viewerVideo.removeAttribute("data-using-playback");
      return;
    }
    if (which === "playback") {
      viewerVideo.removeAttribute("data-using-proxy");
      viewerVideo.setAttribute("data-using-playback", "1");
      return;
    }
    viewerVideo.removeAttribute("data-using-proxy");
    viewerVideo.removeAttribute("data-using-playback");
  }

  function swapViewerTo(item, url, state, startTime) {
    const t = Math.max(viewerVideo.currentTime || 0, Number(startTime) || 0);
    const paused = viewerVideo.paused && !viewerWantPlay;
    const rate = viewerVideo.playbackRate || 1;
    cancelOriginalPreload();
    viewerVideo.onloadedmetadata = function () {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      try {
        if (isFinite(t)) {
          viewerVideo.currentTime = t;
        }
      } catch (err) {}
      layoutVideo(item, true);
    };
    viewerVideo.onloadeddata = function () {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      try {
        if (isFinite(t)) {
          viewerVideo.currentTime = t;
        }
      } catch (err) {}
      if (state === "original" && decodedNoPicture(viewerVideo)) {
        promoteToPlaybackOrUnavailable(item, t);
        return;
      }
      viewerVideo.playbackRate = rate;
      layoutVideo(item, true);
      applyViewerVolume();
      setVideoSourceState(state);
      showViewerScrub();
      if (!paused) {
        const play = viewerVideo.play();
        if (play && play.catch) {
          play.catch(function () {});
        }
      }
      syncViewerScrub();
    };
    viewerVideo.onerror = function () {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      if (state === "original") {
        promoteToPlaybackOrUnavailable(item, t);
        return;
      }
      if (!usingProxy()) {
        markVideoWhich("proxy");
        viewerVideo.src = mediaWhichUrl(item, "proxy");
      }
      setVideoSourceState("unavailable");
    };
    markVideoWhich(state === "full" ? "playback" : state === "original" ? "original" : "proxy");
    viewerVideo.src = url;
  }

  function pollPlaybackReady(item, startTime, onDemand) {
    cancelOriginalPreload();
    setVideoSourceState("loading");
    const started = Date.now();
    function tick() {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      if (usingPlayback() || videoSourceState === "original" || videoSourceState === "full") {
        return;
      }
      const live = items.find(function (row) {
        return row.id === item.id;
      }) || item;
      if (playbackReady(live)) {
        swapViewerTo(live, mediaWhichUrl(live, "playback"), "full", startTime);
        return;
      }
      const status = playbackStatus(live);
      if (status === "error" || (status === "not-applicable" && !onDemand)) {
        setVideoSourceState("unavailable");
        return;
      }
      fetch(mediaWhichUrl(item, "playback"), { method: "HEAD" }).then(function (res) {
        if (viewerItemId !== item.id || viewer.hidden) {
          return;
        }
        if (res.ok) {
          swapViewerTo(item, mediaWhichUrl(item, "playback"), "full", startTime);
          return;
        }
        if (Date.now() - started > PLAYBACK_WAIT_MS) {
          setVideoSourceState("unavailable");
          return;
        }
        originalSwapTimer = window.setTimeout(tick, PLAYBACK_POLL_MS);
      }).catch(function () {
        if (Date.now() - started > PLAYBACK_WAIT_MS) {
          setVideoSourceState("unavailable");
          return;
        }
        originalSwapTimer = window.setTimeout(tick, PLAYBACK_POLL_MS);
      });
    }
    tick();
  }

  function promoteToPlaybackOrUnavailable(item, startTime) {
    const status = playbackStatus(item);
    if (status === "ready") {
      setVideoSourceState("loading");
      swapViewerTo(item, mediaWhichUrl(item, "playback"), "full", startTime);
      return;
    }
    if (status === "queued") {
      pollPlaybackReady(item, startTime);
      return;
    }
    if (status === "not-applicable" && item && item.kind === "video") {
      // The original was expected to play here and did not. Asking for the
      // playback file makes the server convert this one clip now.
      pollPlaybackReady(item, startTime, true);
      return;
    }
    setVideoSourceState("unavailable");
  }

  function maybePromoteFullSource(item) {
    if (viewer.hidden || viewerItemId !== item.id) {
      return;
    }
    if (usingPlayback() || videoSourceState === "original" || videoSourceState === "full") {
      return;
    }
    if (videoSourceState !== "loading" && videoSourceState !== "preview" && videoSourceState !== "unavailable") {
      return;
    }
    if (!playbackReady(item)) {
      return;
    }
    if (prefersDerivedPlayback(item) || videoSourceState === "loading" || videoSourceState === "unavailable") {
      swapViewerTo(item, mediaWhichUrl(item, "playback"), "full", viewerVideo.currentTime);
    }
  }

  function scheduleOriginalSwap(item, originalUrl, startTime) {
    cancelOriginalPreload();
    if (prefersDerivedPlayback(item)) {
      promoteToPlaybackOrUnavailable(item, startTime);
      return;
    }
    if (!item || item.available === false || !browserCanPlayOriginal(item)) {
      promoteToPlaybackOrUnavailable(item, startTime);
      return;
    }
    setVideoSourceState("loading");
    const preload = document.createElement("video");
    preload.preload = "auto";
    preload.muted = true;
    originalPreload = preload;
    originalPreloadId = item.id;
    preload.onerror = function () {
      if (originalPreloadId === item.id) {
        promoteToPlaybackOrUnavailable(item, startTime);
      }
    };
    preload.oncanplay = function () {
      if (originalPreloadId !== item.id || viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      if (decodedNoPicture(preload)) {
        promoteToPlaybackOrUnavailable(item, startTime);
        return;
      }
      swapViewerTo(item, originalUrl, "original", startTime);
    };
    originalSwapTimer = window.setTimeout(function () {
      if (originalPreloadId === item.id && usingProxy()) {
        promoteToPlaybackOrUnavailable(item, startTime);
      }
    }, ORIGINAL_SWAP_MS);
    preload.src = originalUrl;
  }

  function applyViewerStartTime(startTime) {
    const seekTo = Number(startTime);
    if (!isFinite(seekTo) || seekTo < 0) {
      return;
    }
    const duration = viewerVideo.duration;
    let next = seekTo;
    if (isFinite(duration) && duration > 0) {
      next = Math.min(seekTo, Math.max(0, duration - 0.05));
    }
    try {
      viewerVideo.currentTime = next;
    } catch (err) {}
  }

  function playOriginalOrProxy(item, startTime, autoplay) {
    const originalUrl = mediaWhichUrl(item, "original");
    const proxyUrl = mediaWhichUrl(item, "proxy");
    viewerVideo.hidden = false;
    showViewerPlaceholder(false);
    showViewerScrub();
    if (autoplay) {
      viewerWantPlay = true;
    }
    let appliedStart = false;
    function afterReady() {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      if (!appliedStart) {
        applyViewerStartTime(startTime);
        appliedStart = true;
      }
      layoutVideo(item, true);
      showViewerScrub();
      syncViewerSourceChrome();
      if (autoplay) {
        const play = viewerVideo.play();
        if (play && play.catch) {
          play.catch(function () {});
        }
      }
    }
    if (viewerVideo.getAttribute("data-source-ready") === item.id && (viewerVideo.currentSrc || viewerVideo.getAttribute("src"))) {
      if (usingPlayback()) {
        setVideoSourceState("full");
      } else if (usingProxy()) {
        if (!videoSourceState || videoSourceState === "original" || videoSourceState === "full") {
          setVideoSourceState("preview");
        }
      } else {
        setVideoSourceState("original");
      }
      afterReady();
      return;
    }
    setVideoSourceState("preview");
    viewerVideo.onerror = function () {
      if (usingProxy()) {
        return;
      }
      markVideoWhich("proxy");
      viewerVideo.src = proxyUrl;
      // No proxy yet. The original may still be loading; let that finish.
      if (originalPreloadId === item.id && originalPreload) {
        return;
      }
      promoteToPlaybackOrUnavailable(item, startTime);
    };
    viewerVideo.onloadedmetadata = function () {
      afterReady();
      viewerVideo.onloadedmetadata = function () {
        if (viewerItemId !== item.id || viewer.hidden) {
          return;
        }
        layoutVideo(item, true);
        showViewerScrub();
      };
    };
    viewerVideo.setAttribute("data-source-ready", item.id);
    markVideoWhich("proxy");
    viewerVideo.src = proxyUrl;
    layoutVideo(item);
    showViewerScrub();
    scheduleOriginalSwap(item, originalUrl, startTime);
  }

  function liveMotionPlayable(item) {
    if (!item || item.kind !== "live") {
      return false;
    }
    if (item.motionAvailable) {
      return true;
    }
    return proxyReady(item);
  }

  function showLiveMotion(item) {
    viewerImage.hidden = true;
    resetViewerOriginal();
    viewerVideo.hidden = false;
    const originalUrl = mediaWhichUrl(item, "original") + "&component=motion";
    const proxyUrl = mediaWhichUrl(item, "proxy");
    if (viewerVideo.getAttribute("data-source-ready") === item.id) {
      return;
    }
    function useProxy() {
      if (usingProxy()) {
        return;
      }
      markVideoWhich("proxy");
      viewerVideo.src = proxyUrl;
      setVideoSourceState(item.motionAvailable ? "unavailable" : "preview");
    }
    function usePlayback() {
      markVideoWhich("playback");
      viewerVideo.src = mediaWhichUrl(item, "playback");
      setVideoSourceState("full");
    }
    viewerVideo.onerror = function () {
      if (usingPlayback()) {
        useProxy();
        return;
      }
      if (usingProxy()) {
        return;
      }
      if (playbackReady(item)) {
        usePlayback();
        return;
      }
      useProxy();
      if (playbackStatus(item) === "queued") {
        pollPlaybackReady(item, 0);
      }
    };
    viewerVideo.setAttribute("data-source-ready", item.id);
    if (playbackReady(item) && !item.motionAvailable) {
      usePlayback();
      return;
    }
    if (item.motionAvailable) {
      setVideoSourceState("loading");
      markVideoWhich("original");
      viewerVideo.src = originalUrl;
      viewerVideo.onloadeddata = function () {
        if (viewerItemId === item.id && !usingProxy() && !usingPlayback()) {
          setVideoSourceState("original");
        }
      };
      return;
    }
    useProxy();
    if (playbackStatus(item) === "queued") {
      pollPlaybackReady(item, 0);
    }
  }

  function toggleViewerPlay() {
    if (viewer.hidden) {
      return;
    }
    const item = syncViewerIndex();
    if (!item) {
      return;
    }
    if (item.kind === "live") {
      if (!liveMotionPlayable(item)) {
        return;
      }
      showLiveMotion(item);
      showViewerScrub();
      if (viewerVideo.paused) {
        const play = viewerVideo.play();
        if (play && play.catch) {
          play.catch(function () {
            const proxyUrl = mediaWhichUrl(item, "proxy");
            if (!usingProxy()) {
              markVideoWhich("proxy");
              viewerVideo.src = proxyUrl;
              promoteToPlaybackOrUnavailable(item, viewerVideo.currentTime);
              const retry = viewerVideo.play();
              if (retry && retry.catch) {
                retry.catch(function () {});
              }
            }
          });
        }
        flashPlayback(true);
      } else {
        viewerVideo.pause();
        flashPlayback(false);
      }
      return;
    }
    if (item.kind !== "video") {
      return;
    }
    const ready = viewerVideo.getAttribute("data-source-ready") === item.id
      && (viewerVideo.currentSrc || viewerVideo.getAttribute("src"));
    if (!ready) {
      playOriginalOrProxy(item, undefined, true);
      flashPlayback(true);
      return;
    }
    if (viewerVideo.paused) {
      viewerWantPlay = true;
      const play = viewerVideo.play();
      if (play && play.catch) {
        play.catch(function () {
          const proxyUrl = mediaWhichUrl(item, "proxy");
          if (!usingProxy()) {
            markVideoWhich("proxy");
            viewerVideo.src = proxyUrl;
            promoteToPlaybackOrUnavailable(item, viewerVideo.currentTime);
            const retry = viewerVideo.play();
            if (retry && retry.catch) {
              retry.catch(function () {});
            }
          }
        });
      }
      flashPlayback(true);
      return;
    }
    viewerWantPlay = false;
    viewerVideo.pause();
    flashPlayback(false);
  }

  function flashPlayback(playing) {
    const flash = document.getElementById("viewer-play-flash");
    const playMark = document.getElementById("viewer-play-mark");
    const pauseMark = document.getElementById("viewer-pause-mark");
    if (!flash || !playMark || !pauseMark) {
      return;
    }
    playMark.hidden = !playing;
    pauseMark.hidden = playing;
    flash.classList.remove("pop");
    void flash.offsetWidth;
    flash.classList.add("pop");
  }

  function seekViewerTo(seconds) {
    const t = Number(seconds);
    if (!viewerVideo || viewer.hidden || !isFinite(t)) {
      return;
    }
    try {
      viewerVideo.currentTime = Math.max(0, t);
    } catch (err) {}
    viewerWantPlay = true;
    const play = viewerVideo.play && viewerVideo.play();
    if (play && play.catch) {
      play.catch(function () {});
    }
  }

  function renderTranscript(item) {
    const wrap = document.getElementById("viewer-transcript-wrap");
    const summaryNode = document.getElementById("viewer-summary");
    const keywordsNode = document.getElementById("viewer-keywords");
    const lines = document.getElementById("viewer-transcript-lines");
    if (!wrap) {
      return;
    }
    const rec = item && item.transcript;
    const ready = rec && rec.status === "ready" && (rec.text || (rec.segments || []).length);
    wrap.hidden = !ready;
    if (summaryNode) {
      summaryNode.textContent = "";
    }
    if (keywordsNode) {
      keywordsNode.textContent = "";
    }
    if (lines) {
      lines.innerHTML = "";
    }
    if (!ready) {
      return;
    }
    if (summaryNode && rec.summary) {
      summaryNode.textContent = t("summary") + ": " + rec.summary;
    }
    if (keywordsNode && rec.keywords && rec.keywords.length) {
      keywordsNode.textContent = t("keywords") + ": " + rec.keywords.join(" · ");
    }
    if (lines) {
      (rec.segments || []).forEach(function (seg) {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "transcript-line";
        const start = Number(seg.start) || 0;
        btn.textContent = formatDuration(start) + "  " + (seg.text || "");
        btn.addEventListener("click", function () {
          seekViewerTo(start);
        });
        li.appendChild(btn);
        lines.appendChild(li);
      });
    }
  }

  const placeMiss = Object.create(null);
  const placeFetch = Object.create(null);

  function fileNameStem(name) {
    const base = String(name || "");
    const dot = base.lastIndexOf(".");
    return (dot > 0 ? base.slice(0, dot) : base).toLowerCase();
  }

  function cachedItemById(id) {
    if (!id) {
      return null;
    }
    if (itemIndexById[id] != null) {
      return items[itemIndexById[id]];
    }
    if (!libraryCache || !libraryCache.items) {
      return null;
    }
    if (!libraryCache.byId) {
      const byId = Object.create(null);
      libraryCache.items.forEach(function (item) {
        if (item && item.id) {
          byId[item.id] = item;
        }
      });
      libraryCache.byId = byId;
    }
    return libraryCache.byId[id] || null;
  }

  function placePartsFrom(item) {
    const places = (item && item.entities && item.entities.places) || [];
    const named = places.filter(function (row) {
      return row && row.name;
    })[0];
    if (named) {
      return { name: named.name, latitude: named.latitude, longitude: named.longitude };
    }
    const located = places.filter(function (row) {
      return row && row.latitude != null && row.longitude != null;
    })[0];
    const meta = (item && item.metadata) || {};
    return {
      name: "",
      latitude: located ? located.latitude : meta.latitude,
      longitude: located ? located.longitude : meta.longitude,
    };
  }

  function viewerPlaceParts(item) {
    const own = placePartsFrom(item);
    if (own.name || (own.latitude != null && own.longitude != null)) {
      return own;
    }
    const seen = Object.create(null);
    const ids = (item && item.stack && item.stack.itemIds) || [];
    ids.forEach(function (id) { seen[id] = true; });
    const stem = fileNameStem(item && item.filename);
    const pool = [];
    ids.forEach(function (id) {
      const other = cachedItemById(id);
      if (other && other !== item) {
        pool.push(other);
      }
    });
    if (stem && libraryCache && libraryCache.items) {
      if (!libraryCache.byStem) {
        const byStem = Object.create(null);
        libraryCache.items.forEach(function (other) {
          const key = fileNameStem(other && other.filename);
          if (!key) {
            return;
          }
          (byStem[key] || (byStem[key] = [])).push(other);
        });
        libraryCache.byStem = byStem;
      }
      (libraryCache.byStem[stem] || []).forEach(function (other) {
        if (other && other !== item && !seen[other.id]) {
          pool.push(other);
        }
      });
    }
    for (let i = 0; i < pool.length; i += 1) {
      const partner = placePartsFrom(pool[i]);
      if (partner.name || (partner.latitude != null && partner.longitude != null)) {
        return partner;
      }
    }
    return own;
  }

  function viewerPlaceName(item) {
    const parts = viewerPlaceParts(item);
    if (parts.name) {
      return parts.name;
    }
    return formatGps(parts.latitude, parts.longitude);
  }

  function viewerFileSize(item) {
    let bytes = 0;
    const locs = (item && item.locations) || [];
    const primary = primaryLocation(item);
    if (primary && Number(primary.sizeBytes) > bytes) {
      bytes = Number(primary.sizeBytes);
    }
    locs.forEach(function (loc) {
      const n = loc && Number(loc.sizeBytes);
      if (n > bytes) {
        bytes = n;
      }
    });
    if (!(bytes > 0)) {
      return "";
    }
    return formatFileSize(bytes);
  }

  function ensureViewerPlace(item) {
    const parts = viewerPlaceParts(item);
    if (!item || !item.id || placeMiss[item.id] || placeFetch[item.id] || parts.name) {
      return;
    }
    placeFetch[item.id] = true;
    fetch("/api/items/" + encodeURIComponent(item.id) + "/file-place", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(function (res) {
      return readJson(res);
    }).then(function (body) {
      if (!body || body.latitude == null || body.longitude == null) {
        placeMiss[item.id] = true;
        return;
      }
      item.metadata = item.metadata || {};
      item.metadata.latitude = body.latitude;
      item.metadata.longitude = body.longitude;
      if (body.placeId) {
        item.placeId = body.placeId;
      }
      item.entities = item.entities || {};
      const places = (item.entities.places || []).slice();
      const known = {
        id: body.placeId || "",
        name: body.name || "",
        latitude: body.latitude,
        longitude: body.longitude,
      };
      if (!places.length) {
        places.push(known);
      } else {
        places[0] = known;
      }
      item.entities.places = places;
      if (viewerItemId === item.id && !viewer.hidden) {
        renderViewerCaption(item);
      }
    }).catch(function () {});
  }

  function renderViewerCaption(item) {
    const caption = document.getElementById("viewer-caption");
    if (!caption) {
      return;
    }
    if (!item) {
      caption.textContent = "";
      return;
    }
    caption.replaceChildren();
    function addCaption(text) {
      if (!text) {
        return;
      }
      const span = document.createElement("span");
      span.textContent = text;
      caption.appendChild(span);
    }
    addCaption(formatDateReadable(item.capturedAt));
    addCaption(viewerPlaceName(item));
    addCaption(viewerFileSize(item));
    ensureViewerPlace(item);
  }

  function renderViewerLabels(item) {
    renderViewerCaption(item);
    renderFacts(item);
    renderTranscript(item);
    if (peopleLabels) {
      peopleLabels.innerHTML = "";
    }
    if (placeLabels) {
      placeLabels.innerHTML = "";
    }
    if (thingsLabels) {
      thingsLabels.innerHTML = "";
    }
    if (viewerTags) {
      viewerTags.innerHTML = "";
    }
    if (!item) {
      return;
    }
    const entities = item.entities || {};
    function addLabels(node, kind, records) {
      if (!node) {
        return;
      }
      (records || []).forEach(function (rec) {
        if (!rec || !rec.id) {
          return;
        }
        if (kind !== "person" && !rec.name) {
          return;
        }
        const unnamed = kind === "person" && !rec.name;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = unnamed ? "entity-label unnamed" : "entity-label";
        btn.dataset.entityKind = kind;
        btn.dataset.entityId = rec.id;
        btn.textContent = rec.name || t("unnamed");
        if (unnamed && rec.id === namingPersonId) {
          btn.setAttribute("aria-pressed", "true");
        }
        btn.addEventListener("click", function () {
          if (unnamed) {
            namingPersonId = rec.id;
            if (personField) {
              personField.dataset.renameId = rec.id;
              personField.placeholder = t("unnamed");
              personField.focus();
            }
            renderViewerLabels(item);
            return;
          }
          filterByEntity(kind, rec.id);
        });
        node.appendChild(btn);
      });
    }
    addLabels(peopleLabels, "person", entities.people);
    renderViewerFaceCrops(item);
    addLabels(placeLabels, "place", entities.places);
    addLabels(thingsLabels, "thing", entities.things);
    if (viewerTags) {
      (entities.things || []).forEach(function (rec) {
        if (!rec || !rec.id || !rec.name) {
          return;
        }
        const wrap = document.createElement("span");
        wrap.className = "entity-label";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "entity-label";
        btn.dataset.entityKind = "thing";
        btn.dataset.entityId = rec.id;
        btn.textContent = rec.name;
        btn.addEventListener("click", function () {
          filterByEntity("thing", rec.id);
        });
        const drop = document.createElement("button");
        drop.type = "button";
        drop.className = "chip-x";
        drop.setAttribute("aria-label", "Remove tag " + rec.name);
        drop.textContent = "x";
        drop.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          applyTagsToItems([item.id], [], [rec.id]);
        });
        wrap.appendChild(btn);
        wrap.appendChild(drop);
        viewerTags.appendChild(wrap);
      });
    }
    function fillEmpty(node) {
      if (!node || node.childNodes.length) {
        return;
      }
      const empty = document.createElement("p");
      empty.className = "info-empty";
      empty.textContent = t("noneYet");
      node.appendChild(empty);
    }
    fillEmpty(peopleLabels);
    fillEmpty(placeLabels);
    fillEmpty(thingsLabels);
    fillEmpty(viewerTags);
  }

  function renderViewerFaceCrops(item) {
    if (!viewerFaceCrops) {
      return;
    }
    viewerFaceCrops.innerHTML = "";
    if (!item) {
      return;
    }
    ((item.faces) || []).forEach(function (face) {
      if (!face || !face.personId) {
        return;
      }
      const person = peopleCatalog.filter(function (row) { return row.id === face.personId; })[0] || { id: face.personId, name: null };
      const wrap = document.createElement("div");
      wrap.className = "viewer-face-crop";
      const crop = document.createElement("span");
      crop.className = "person-face";
      paintFace(crop, { itemId: item.id, box: face.box || null });
      wrap.appendChild(crop);
      const split = document.createElement("button");
      split.type = "button";
      split.className = "face-split";
      split.textContent = t("notThisPerson");
      split.title = t("notThisPerson");
      split.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        splitFace(face.personId, item.id, face.box || null);
      });
      wrap.appendChild(split);
      wrap.title = personDisplayName(person);
      viewerFaceCrops.appendChild(wrap);
    });
  }

  function openStillViewer(item, index) {
    if (viewerItemId !== item.id) {
      namingPersonId = "";
      if (personField) {
        delete personField.dataset.renameId;
        personField.placeholder = t("person");
      }
    }
    resetViewerVideo();
    resetViewerOriginal();
    resetViewTransform();
    viewerIndex = index;
    viewerItemId = item.id;
    syncViewerChrome(item);
    renderViewerLabels(item);
    const which = viewerStillWhich(item);
    const url = which ? mediaUrl(item.id, which) : "";
    const same = viewerItemId === item.id && !viewer.hidden && viewerImage.getAttribute("src") === url;
    viewerIndex = index;
    viewerItemId = item.id;
    viewer.hidden = false;
    paintGridStills();
    viewerImage.draggable = false;
    rotation = 0;
    if (!stillPreviewReady(item)) {
      hintWanted(item.id);
      viewerImage.removeAttribute("src");
      showViewerPlaceholder(true, item);
      watchViewerStill(item.id);
      if (lockLayoutSize(item)) {
        applyFitMode();
      }
      if (item.available !== false) {
        loadViewerOriginal(item);
      }
      return;
    }
    showViewerPlaceholder(false);
    viewerImage.hidden = false;
    if (same && viewerImage.complete && viewerImage.naturalWidth > 0) {
      loadViewerOriginal(item);
      return;
    }
    fitOnLoad = true;
    viewerImage.onload = function () {
      showViewerPlaceholder(false);
      viewerImage.hidden = false;
      lockLayoutSize(item, viewerImage);
      if (fitOnLoad) {
        applyFitMode();
        fitOnLoad = false;
      }
      loadViewerOriginal(item);
    };
    viewerImage.onerror = function () {
      viewerImage.removeAttribute("src");
      showViewerPlaceholder(true, item);
      if (item.available !== false) {
        loadViewerOriginal(item);
      }
    };
    viewerImage.src = url;
    viewerImage.setAttribute("data-which", which);
  }

  function layoutVideo(item, forceFit) {
    const had = layoutW > 0 && layoutH > 0;
    if (!lockLayoutSize(item, viewerVideo, forceFit)) {
      return;
    }
    if (!had || forceFit) {
      applyFitMode();
      return;
    }
    applyTransform();
    syncZoomChrome();
  }

  function openVideoViewer(item, index, startTime, autoplay) {
    viewerImage.removeAttribute("src");
    viewerImage.hidden = true;
    resetViewerOriginal();
    resetViewerVideo();
    resetViewTransform();
    showingOriginal = false;
    viewerIndex = index;
    viewerItemId = item.id;
    syncViewerChrome(item);
    renderViewerLabels(item);
    viewerIndex = index;
    viewerItemId = item.id;
    viewer.hidden = false;
    paintGridStills();
    rotation = 0;
    hintWanted(item.id);
    if (!stillPreviewReady(item)) {
      showViewerPlaceholder(true, item);
      viewerVideo.hidden = true;
      return;
    }
    showViewerPlaceholder(false);
    viewerVideo.hidden = false;
    viewerVideo.poster = mediaUrl(item.id, "poster");
    viewerVideo.onloadedmetadata = function () {
      if (viewerItemId !== item.id || viewer.hidden) {
        return;
      }
      layoutVideo(item, true);
    };
    layoutVideo(item, true);
    showViewerScrub();
    if (autoplay) {
      playOriginalOrProxy(item, startTime, true);
    }
  }

  function openViewerAt(index, startTime, autoplay) {
    if (index < 0 || index >= items.length) {
      return;
    }
    const item = items[index];
    if (item.kind === "video") {
      openVideoViewer(item, index, startTime, autoplay);
      return;
    }
    openStillViewer(item, index);
  }

  function mergeFullItemRecord(target, full) {
    if (!target || !full || typeof full !== "object") {
      return target;
    }
    if (full.path != null) { target.path = full.path; }
    if (full.camera != null) { target.camera = full.camera; }
    if (full.faces != null) { target.faces = full.faces; }
    if (full.transcript != null) { target.transcript = full.transcript; }
    if (full.locations) { target.locations = full.locations; }
    if (full.entities) { target.entities = full.entities; }
    if (full.metadata) { target.metadata = Object.assign({}, target.metadata || {}, full.metadata); }
    if (full.renditions) {
      target.renditions = Object.assign({}, target.renditions || {}, full.renditions);
      if (full.renditions.status) {
        target.renditions.status = Object.assign({}, (target.renditions && target.renditions.status) || {}, full.renditions.status);
      }
    }
    if (full.rating) { target.rating = Object.assign({}, target.rating || {}, full.rating); }
    if (full.stack) {
      target.stack = Object.assign({}, target.stack || {}, full.stack);
      if (full.stack.itemIds) { target.stack.itemIds = full.stack.itemIds; }
    }
    if (full.placeId != null) { target.placeId = full.placeId; }
    if (full.filename) { target.filename = full.filename; }
    if (full.kind) { target.kind = full.kind; }
    if (full.capturedAt != null) { target.capturedAt = full.capturedAt; }
    if (typeof full.favorite === "boolean") { target.favorite = full.favorite; }
    return target;
  }

  function enrichOpenItem(item) {
    if (!item || !item.id) {
      return;
    }
    const id = item.id;
    fetch("/api/items/" + encodeURIComponent(id)).then(function (res) {
      if (res.status === 404) {
        return null;
      }
      return readJson(res);
    }).then(function (full) {
      if (!full || full.error || viewerItemId !== id) {
        return;
      }
      mergeFullItemRecord(item, full);
      if (viewerItemId !== id) {
        return;
      }
      renderViewerLabels(item);
      syncViewerChrome(item);
      if (item.kind === "video" || item.kind === "live") {
        maybePromoteFullSource(item);
      } else {
        adoptReadyViewerStill(item);
      }
    }).catch(function () {});
  }

  function openViewer(id, startTime) {
    hideSlideshowEmpty();
    const index = items.findIndex(function (item) {
      return item.id === id;
    });
    if (index < 0) {
      return;
    }
    const wasOpen = !viewer.hidden;
    savedScroll = main.scrollTop;
    savedLevel = settings.zoomLevel;
    savedFilter = copyFilter(filter);
    savedSearch = searchInput ? searchInput.value : filter.q;
    selectedId = id;
    syncSelectionChrome();
    const item = items[index];
    let seek = startTime;
    if (seek == null && item && item.saidInVideo && item.saidInVideo.start != null) {
      seek = item.saidInVideo.start;
    }
    if (seek == null) {
      seek = hoverPreviewTime(id);
    }
    if (!wasOpen) {
      setViewerDocked(canDockViewer());
    }
    openViewerAt(index, seek, true);
    enrichOpenItem(item);
    applyPreviewLayout();
    scheduleGridStills();
    if (!skipHistory) {
      stayOnLiveOrigin({ library: true, view: "viewer", id: id }, "#item/" + encodeURIComponent(id), false);
    }
  }

  function visibleAnchorId() {
    if (hoveredId && main.querySelector('.cell[data-id="' + hoveredId + '"]')) {
      return hoveredId;
    }
    const bounds = main.getBoundingClientRect();
    const midY = bounds.top + bounds.height / 2;
    const cells = main.querySelectorAll(".cell");
    let best = null;
    let bestDist = Infinity;
    cells.forEach(function (cell) {
      const rect = cell.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - midY);
      if (rect.bottom > bounds.top && rect.top < bounds.bottom && dist < bestDist) {
        bestDist = dist;
        best = cell.dataset.id;
      }
    });
    return best || (items[0] && items[0].id) || null;
  }

  function scrollIdIntoView(id) {
    if (!id) {
      return;
    }
    const cell = main.querySelector('.cell[data-id="' + id + '"]');
    if (cell && cell.isConnected) {
      cell.scrollIntoView({ block: "center", inline: "nearest" });
      return;
    }
    const host = document.getElementById("virtual-grid");
    const offset = host ? virtualOffset(id) : null;
    if (!host || offset == null) {
      return;
    }
    main.scrollTop = Math.max(0, host.offsetTop + offset - main.clientHeight / 2);
    virtualKey = "";
    mountVirtualGrid();
  }

  function formatDuration(sec) {
    if (sec == null || !isFinite(Number(sec))) {
      return "";
    }
    const n = Math.max(0, Math.round(Number(sec)));
    const m = Math.floor(n / 60);
    const s = n % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function syncHeartButton(btn, on) {
    if (!btn) {
      return;
    }
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Remove favorite" : "Favorite");
  }

  function setItemFavorite(id, on) {
    items.forEach(function (item) {
      if (item.id === id) {
        item.favorite = on;
      }
    });
    if (extraById[id]) { extraById[id].favorite = on; }
    main.querySelectorAll('.cell[data-id="' + id + '"]').forEach(function (cell) {
      syncHeartButton(cell.querySelector(".heart"), on);
    });
    renderKey = "";
    render();
  }

  function toggleFavorite(event, item) {
    event.preventDefault();
    event.stopPropagation();
    const next = !item.favorite;
    fetch("/api/items/" + encodeURIComponent(item.id) + "/favorite", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorite: next }),
    }).then(readJson).then(function (updated) {
      setItemFavorite(item.id, !!(updated && updated.favorite));
    }).catch(function () {});
  }

  function makeCell(item, slot) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.setAttribute("role", "button");
    cell.tabIndex = 0;
    cell.dataset.id = item.id;
    cell.dataset.filename = item.filename || "";
    cell.dataset.kind = item.kind || "";
    cell.dataset.slot = slot || "grid";
    if (selectedIds.indexOf(item.id) >= 0) {
      cell.classList.add("selected");
    }
    const placeholder = document.createElement("span");
    placeholder.className = "placeholder";
    placeholder.textContent = stillPlaceholder(item);
    const img = document.createElement("img");
    img.alt = "";
    img.hidden = true;
    cell.appendChild(placeholder);
    cell.appendChild(img);
    const badges = document.createElement("div");
    badges.className = "tile-badges";
    const stack = item.stack || null;
    if (stack) {
      cell.dataset.stackKind = stack.kind || "";
      cell.dataset.stackCount = String(stack.count || 1);
      cell.dataset.stackRep = stack.representative ? "1" : "0";
    }
    if (item.kind === "live" || (stack && stack.kind === "live")) {
      const badge = document.createElement("span");
      badge.className = "live-badge tile-badge";
      badge.textContent = "LIVE";
      badges.appendChild(badge);
    } else if (stack && stack.kind === "burst" && stack.count > 1) {
      const badge = document.createElement("span");
      badge.className = "burst-badge tile-badge";
      badge.textContent = t("burstBadge", { n: stack.count });
      badges.appendChild(badge);
    } else if (item.kind === "video") {
      const badge = document.createElement("span");
      badge.className = "video-badge tile-badge";
      const duration = formatDuration((item.metadata || {}).durationSec);
      badge.innerHTML = PLAY_ICON + "<span>VIDEO</span>" + (duration ? "<span>" + duration + "</span>" : "");
      badges.appendChild(badge);
    }
    if (item.available === false) {
      cell.dataset.missing = "1";
      const missing = document.createElement("span");
      missing.className = "missing-badge tile-badge";
      missing.textContent = t("missingBadge");
      badges.appendChild(missing);
    }
    if (item.saidInVideo) {
      const said = document.createElement("span");
      said.className = "said-badge tile-badge";
      said.textContent = t("saidInVideo");
      badges.appendChild(said);
    }
    const rating = itemRating(item);
    if (rating.reject) {
      cell.dataset.reject = "1";
    }
    if (rating.bestOfGroup) {
      const best = document.createElement("span");
      best.className = "best-badge tile-badge";
      best.textContent = t("bestOfGroup");
      badges.appendChild(best);
    }
    const shownStars = typeInt(rating.yours) ? rating.yours : rating.suggested;
    if (typeInt(shownStars)) {
      const stars = document.createElement("span");
      stars.className = "tile-stars tile-badge";
      stars.textContent = starText(shownStars);
      badges.appendChild(stars);
    }
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.setAttribute("role", "button");
    heart.tabIndex = 0;
    heart.innerHTML = HEART_ICON;
    syncHeartButton(heart, !!item.favorite);
    heart.addEventListener("click", function (event) {
      toggleFavorite(event, itemById(item.id));
    });
    heart.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        toggleFavorite(event, itemById(item.id));
      }
    });
    badges.appendChild(heart);
    cell.appendChild(badges);
    cell.addEventListener("focus", function () {
      selectedId = item.id;
      syncSelectionChrome();
    });
    cell.addEventListener("keydown", function (event) {
      if (event.target !== cell) {
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        cell.click();
      }
    });
    cell.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey) {
        event.preventDefault();
        toggleSelectedId(item.id);
        return;
      }
      if (event.shiftKey && lastClickedId) {
        event.preventDefault();
        selectRange(lastClickedId, item.id);
        return;
      }
      selectedId = item.id;
      lastClickedId = item.id;
      selectedIds = [item.id];
      paintSelection();
      syncSelectionChrome();
      if (hoverVideo && hoverCell === cell) {
        rememberHoverTime(item.id, hoverVideo);
      }
      const live = itemById(item.id);
      const saidStart = live.saidInVideo && live.saidInVideo.start != null ? live.saidInVideo.start : null;
      openViewer(item.id, saidStart);
    });
    cell._libraryMetadata = tileMetadataKey(item);
    return cell;
  }

  function isStackHidden(item) {
    if (!item || !item.stack || item.stack.representative !== false) {
      return false;
    }
    if (filter.kind === "video" && item.kind === "video") {
      return false;
    }
    return true;
  }

  function takeVisibleCell(existing, id, slot) {
    if (isStackHidden(itemById(id))) {
      return null;
    }
    return takeCell(existing, id, slot);
  }

  function itemById(id) {
    const index = itemIndexById[id];
    return index != null ? items[index] : extraById[id] || { id: id, filename: "" };
  }

  function leftoverCount() {
    let n = 0;
    Object.keys(togetherByPerson).forEach(function (id) {
      n += (togetherByPerson[id] || []).length;
    });
    return n;
  }

  function currentCellSize() {
    return SIZE_STEPS[gridSize] || SIZE_STEPS[0];
  }

  function applyGridMetrics() {
    const level = settings.zoomLevel;
    const size = currentCellSize();
    const dateMode = currentDateMode();
    main.dataset.level = level;
    main.dataset.size = String(size);
    main.dataset.groupDates = groupDates ? "on" : "off";
    main.dataset.dateGroup = dateMode;
    main.dataset.arrange = arrangeBy;
    main.dataset.hearts = size >= HEART_MIN ? "on" : "off";
    if (arrangeSelect && arrangeSelect.value !== arrangeBy) {
      arrangeSelect.value = arrangeBy;
    }
    main.className = "level-" + level + (flatWall() ? " wall" : "");
    main.style.setProperty("--cell", size + "px");
    if (sizeSlider) {
      sizeSlider.max = String(SIZE_STEPS.length - 1);
      sizeSlider.value = String(gridSize);
    }
    if (dateGroupSelect) {
      dateGroupSelect.disabled = arrangeBy === "off";
      const shownMode = arrangeBy === "off" ? "off" : dateMode;
      if (dateGroupSelect.value !== shownMode) {
        dateGroupSelect.value = shownMode;
      }
    }
    const metrics = gridMetrics(gridInnerWidth());
    main.style.setProperty("--cols", String(Math.max(1, metrics.cols)));
  }

  function groupsFromItems(list, level) {
    const out = [];
    const seen = {};
    (list || []).forEach(function (item) {
      const captured = (item && item.capturedAt) || "";
      let key = captured.slice(0, 10);
      if (level === "years") {
        key = captured.slice(0, 4);
      } else if (level === "months") {
        key = captured.slice(0, 7);
      }
      if (seen[key] == null) {
        seen[key] = out.length;
        out.push({ key: key, itemIds: [item.id] });
      } else {
        out[seen[key]].itemIds.push(item.id);
      }
    });
    return out;
  }

  function firstEntity(item, kind) {
    const list = ((item && item.entities) || {})[kind] || [];
    if (!list.length) {
      return null;
    }
    const ranked = list.slice().sort(function (a, b) {
      const an = a && a.name ? 0 : 1;
      const bn = b && b.name ? 0 : 1;
      if (an !== bn) {
        return an - bn;
      }
      return groupTextCompare((a && a.name) || "", (b && b.name) || "") || groupTextCompare((a && a.id) || "", (b && b.id) || "", true);
    });
    return ranked[0];
  }

  // Python casefold exceptions beyond per-codepoint lowercase (Unicode 15).
  const GROUP_CASEFOLD = {"\u00b5":"\u03bc","\u00df":"ss","\u0149":"\u02bcn","\u017f":"s","\u01f0":"j\u030c","\u0345":"\u03b9","\u0390":"\u03b9\u0308\u0301","\u03b0":"\u03c5\u0308\u0301","\u03c2":"\u03c3","\u03d0":"\u03b2","\u03d1":"\u03b8","\u03d5":"\u03c6","\u03d6":"\u03c0","\u03f0":"\u03ba","\u03f1":"\u03c1","\u03f5":"\u03b5","\u0587":"\u0565\u0582","\u13a0":"\u13a0","\u13a1":"\u13a1","\u13a2":"\u13a2","\u13a3":"\u13a3","\u13a4":"\u13a4","\u13a5":"\u13a5","\u13a6":"\u13a6","\u13a7":"\u13a7","\u13a8":"\u13a8","\u13a9":"\u13a9","\u13aa":"\u13aa","\u13ab":"\u13ab","\u13ac":"\u13ac","\u13ad":"\u13ad","\u13ae":"\u13ae","\u13af":"\u13af","\u13b0":"\u13b0","\u13b1":"\u13b1","\u13b2":"\u13b2","\u13b3":"\u13b3","\u13b4":"\u13b4","\u13b5":"\u13b5","\u13b6":"\u13b6","\u13b7":"\u13b7","\u13b8":"\u13b8","\u13b9":"\u13b9","\u13ba":"\u13ba","\u13bb":"\u13bb","\u13bc":"\u13bc","\u13bd":"\u13bd","\u13be":"\u13be","\u13bf":"\u13bf","\u13c0":"\u13c0","\u13c1":"\u13c1","\u13c2":"\u13c2","\u13c3":"\u13c3","\u13c4":"\u13c4","\u13c5":"\u13c5","\u13c6":"\u13c6","\u13c7":"\u13c7","\u13c8":"\u13c8","\u13c9":"\u13c9","\u13ca":"\u13ca","\u13cb":"\u13cb","\u13cc":"\u13cc","\u13cd":"\u13cd","\u13ce":"\u13ce","\u13cf":"\u13cf","\u13d0":"\u13d0","\u13d1":"\u13d1","\u13d2":"\u13d2","\u13d3":"\u13d3","\u13d4":"\u13d4","\u13d5":"\u13d5","\u13d6":"\u13d6","\u13d7":"\u13d7","\u13d8":"\u13d8","\u13d9":"\u13d9","\u13da":"\u13da","\u13db":"\u13db","\u13dc":"\u13dc","\u13dd":"\u13dd","\u13de":"\u13de","\u13df":"\u13df","\u13e0":"\u13e0","\u13e1":"\u13e1","\u13e2":"\u13e2","\u13e3":"\u13e3","\u13e4":"\u13e4","\u13e5":"\u13e5","\u13e6":"\u13e6","\u13e7":"\u13e7","\u13e8":"\u13e8","\u13e9":"\u13e9","\u13ea":"\u13ea","\u13eb":"\u13eb","\u13ec":"\u13ec","\u13ed":"\u13ed","\u13ee":"\u13ee","\u13ef":"\u13ef","\u13f0":"\u13f0","\u13f1":"\u13f1","\u13f2":"\u13f2","\u13f3":"\u13f3","\u13f4":"\u13f4","\u13f5":"\u13f5","\u13f8":"\u13f0","\u13f9":"\u13f1","\u13fa":"\u13f2","\u13fb":"\u13f3","\u13fc":"\u13f4","\u13fd":"\u13f5","\u1c80":"\u0432","\u1c81":"\u0434","\u1c82":"\u043e","\u1c83":"\u0441","\u1c84":"\u0442","\u1c85":"\u0442","\u1c86":"\u044a","\u1c87":"\u0463","\u1c88":"\ua64b","\u1e96":"h\u0331","\u1e97":"t\u0308","\u1e98":"w\u030a","\u1e99":"y\u030a","\u1e9a":"a\u02be","\u1e9b":"\u1e61","\u1e9e":"ss","\u1f50":"\u03c5\u0313","\u1f52":"\u03c5\u0313\u0300","\u1f54":"\u03c5\u0313\u0301","\u1f56":"\u03c5\u0313\u0342","\u1f80":"\u1f00\u03b9","\u1f81":"\u1f01\u03b9","\u1f82":"\u1f02\u03b9","\u1f83":"\u1f03\u03b9","\u1f84":"\u1f04\u03b9","\u1f85":"\u1f05\u03b9","\u1f86":"\u1f06\u03b9","\u1f87":"\u1f07\u03b9","\u1f88":"\u1f00\u03b9","\u1f89":"\u1f01\u03b9","\u1f8a":"\u1f02\u03b9","\u1f8b":"\u1f03\u03b9","\u1f8c":"\u1f04\u03b9","\u1f8d":"\u1f05\u03b9","\u1f8e":"\u1f06\u03b9","\u1f8f":"\u1f07\u03b9","\u1f90":"\u1f20\u03b9","\u1f91":"\u1f21\u03b9","\u1f92":"\u1f22\u03b9","\u1f93":"\u1f23\u03b9","\u1f94":"\u1f24\u03b9","\u1f95":"\u1f25\u03b9","\u1f96":"\u1f26\u03b9","\u1f97":"\u1f27\u03b9","\u1f98":"\u1f20\u03b9","\u1f99":"\u1f21\u03b9","\u1f9a":"\u1f22\u03b9","\u1f9b":"\u1f23\u03b9","\u1f9c":"\u1f24\u03b9","\u1f9d":"\u1f25\u03b9","\u1f9e":"\u1f26\u03b9","\u1f9f":"\u1f27\u03b9","\u1fa0":"\u1f60\u03b9","\u1fa1":"\u1f61\u03b9","\u1fa2":"\u1f62\u03b9","\u1fa3":"\u1f63\u03b9","\u1fa4":"\u1f64\u03b9","\u1fa5":"\u1f65\u03b9","\u1fa6":"\u1f66\u03b9","\u1fa7":"\u1f67\u03b9","\u1fa8":"\u1f60\u03b9","\u1fa9":"\u1f61\u03b9","\u1faa":"\u1f62\u03b9","\u1fab":"\u1f63\u03b9","\u1fac":"\u1f64\u03b9","\u1fad":"\u1f65\u03b9","\u1fae":"\u1f66\u03b9","\u1faf":"\u1f67\u03b9","\u1fb2":"\u1f70\u03b9","\u1fb3":"\u03b1\u03b9","\u1fb4":"\u03ac\u03b9","\u1fb6":"\u03b1\u0342","\u1fb7":"\u03b1\u0342\u03b9","\u1fbc":"\u03b1\u03b9","\u1fbe":"\u03b9","\u1fc2":"\u1f74\u03b9","\u1fc3":"\u03b7\u03b9","\u1fc4":"\u03ae\u03b9","\u1fc6":"\u03b7\u0342","\u1fc7":"\u03b7\u0342\u03b9","\u1fcc":"\u03b7\u03b9","\u1fd2":"\u03b9\u0308\u0300","\u1fd3":"\u03b9\u0308\u0301","\u1fd6":"\u03b9\u0342","\u1fd7":"\u03b9\u0308\u0342","\u1fe2":"\u03c5\u0308\u0300","\u1fe3":"\u03c5\u0308\u0301","\u1fe4":"\u03c1\u0313","\u1fe6":"\u03c5\u0342","\u1fe7":"\u03c5\u0308\u0342","\u1ff2":"\u1f7c\u03b9","\u1ff3":"\u03c9\u03b9","\u1ff4":"\u03ce\u03b9","\u1ff6":"\u03c9\u0342","\u1ff7":"\u03c9\u0342\u03b9","\u1ffc":"\u03c9\u03b9","\uab70":"\u13a0","\uab71":"\u13a1","\uab72":"\u13a2","\uab73":"\u13a3","\uab74":"\u13a4","\uab75":"\u13a5","\uab76":"\u13a6","\uab77":"\u13a7","\uab78":"\u13a8","\uab79":"\u13a9","\uab7a":"\u13aa","\uab7b":"\u13ab","\uab7c":"\u13ac","\uab7d":"\u13ad","\uab7e":"\u13ae","\uab7f":"\u13af","\uab80":"\u13b0","\uab81":"\u13b1","\uab82":"\u13b2","\uab83":"\u13b3","\uab84":"\u13b4","\uab85":"\u13b5","\uab86":"\u13b6","\uab87":"\u13b7","\uab88":"\u13b8","\uab89":"\u13b9","\uab8a":"\u13ba","\uab8b":"\u13bb","\uab8c":"\u13bc","\uab8d":"\u13bd","\uab8e":"\u13be","\uab8f":"\u13bf","\uab90":"\u13c0","\uab91":"\u13c1","\uab92":"\u13c2","\uab93":"\u13c3","\uab94":"\u13c4","\uab95":"\u13c5","\uab96":"\u13c6","\uab97":"\u13c7","\uab98":"\u13c8","\uab99":"\u13c9","\uab9a":"\u13ca","\uab9b":"\u13cb","\uab9c":"\u13cc","\uab9d":"\u13cd","\uab9e":"\u13ce","\uab9f":"\u13cf","\uaba0":"\u13d0","\uaba1":"\u13d1","\uaba2":"\u13d2","\uaba3":"\u13d3","\uaba4":"\u13d4","\uaba5":"\u13d5","\uaba6":"\u13d6","\uaba7":"\u13d7","\uaba8":"\u13d8","\uaba9":"\u13d9","\uabaa":"\u13da","\uabab":"\u13db","\uabac":"\u13dc","\uabad":"\u13dd","\uabae":"\u13de","\uabaf":"\u13df","\uabb0":"\u13e0","\uabb1":"\u13e1","\uabb2":"\u13e2","\uabb3":"\u13e3","\uabb4":"\u13e4","\uabb5":"\u13e5","\uabb6":"\u13e6","\uabb7":"\u13e7","\uabb8":"\u13e8","\uabb9":"\u13e9","\uabba":"\u13ea","\uabbb":"\u13eb","\uabbc":"\u13ec","\uabbd":"\u13ed","\uabbe":"\u13ee","\uabbf":"\u13ef","\ufb00":"ff","\ufb01":"fi","\ufb02":"fl","\ufb03":"ffi","\ufb04":"ffl","\ufb05":"st","\ufb06":"st","\ufb13":"\u0574\u0576","\ufb14":"\u0574\u0565","\ufb15":"\u0574\u056b","\ufb16":"\u057e\u0576","\ufb17":"\u0574\u056d"};

  function groupTextCompare(a, b, exact) {
    function points(value) {
      const characters = Array.from(String(value || ""));
      return Array.from(exact ? characters.join("") : characters.map(function (character) {
        return GROUP_CASEFOLD[character] || character.toLowerCase();
      }).join(""), function (character) { return character.codePointAt(0); });
    }
    const left = points(a);
    const right = points(b);
    for (let i = 0; i < Math.min(left.length, right.length); i += 1) {
      if (left[i] !== right[i]) { return left[i] < right[i] ? -1 : 1; }
    }
    return left.length - right.length;
  }

  function displayGroupKey(group) {
    const key = (group && group.key) || "";
    if (arrangeBy === "dates") {
      return I18N.formatDateGroup(key);
    }
    if (key === "Unknown") {
      return t("unknown");
    }
    if (key === "No place") {
      return t("noPlace");
    }
    if (key === "Untagged") {
      return t("untagged");
    }
    if (key === "Unnamed") {
      return t("unnamed");
    }
    return key;
  }

  function groupsFromArrange(list, by) {
    if (by === "off") {
      return [];
    }
    if (by === "dates") {
      return groupsFromItems(list, settings.zoomLevel);
    }
    const leftoverKey = by === "people" ? "Unknown" : by === "places" ? "No place" : "Untagged";
    const buckets = {};
    const leftover = [];
    (list || []).forEach(function (item) {
      let chosen = null;
      if (by === "people") {
        chosen = firstEntity(item, "people");
      } else if (by === "places") {
        chosen = (((item || {}).entities || {}).places || [])[0] || null;
        if (chosen && !chosen.name) {
          chosen = chosen.latitude != null && chosen.longitude != null
            ? { id: chosen.id, name: Number(chosen.latitude).toFixed(2) + ", " + Number(chosen.longitude).toFixed(2) }
            : null;
        }
      } else {
        chosen = firstEntity(item, "things");
      }
      if (!chosen) {
        leftover.push(item.id);
        return;
      }
      const id = chosen.id;
      if (!buckets[id]) {
        buckets[id] = { key: chosen.name || "Unnamed", id: id, itemIds: [item.id] };
      } else {
        buckets[id].itemIds.push(item.id);
      }
    });
    const out = Object.keys(buckets).map(function (id) {
      return buckets[id];
    }).sort(function (a, b) {
      return groupTextCompare(a.key, b.key) || groupTextCompare(a.id, b.id, true);
    });
    if (leftover.length) {
      out.push({ key: leftoverKey, id: null, itemIds: leftover });
    }
    return out;
  }

  const paintedCells = new Map();
  const PAINTED_CELL_MAX = 1024;

  function tileMetadataKey(item) {
    return JSON.stringify([item.filename, item.kind, item.available, item.favorite,
      item.stack, item.saidInVideo, itemRating(item), (item.metadata || {}).durationSec, language]);
  }

  function refreshCell(cell, item) {
    const key = tileMetadataKey(item);
    if (cell._libraryMetadata === key) {
      return;
    }
    const updated = makeCell(item, cell.dataset.slot);
    const badges = cell.querySelector(".tile-badges");
    if (badges) { badges.replaceWith(updated.querySelector(".tile-badges")); }
    ["filename", "kind", "missing", "reject", "stackKind", "stackCount", "stackRep"].forEach(function (name) {
      if (updated.dataset[name] == null) { delete cell.dataset[name]; }
      else { cell.dataset[name] = updated.dataset[name]; }
    });
    cell._libraryMetadata = key;
    const placeholder = cell.querySelector(".placeholder");
    if (placeholder) { placeholder.textContent = stillPlaceholder(item); }
  }

  function rememberPaintedCell(cell) {
    if (!cell) { return; }
    if (hoverCell === cell) { stopHover(); }
    const job = liveStillJob(cell);
    if (job) { cancelStill(job); }
    unobserveStillCell(cell);
    const key = (cell.dataset.slot || "grid") + ":" + cell.dataset.id;
    if (stillLooksGood(cell.querySelector("img"))) {
      paintedCells.delete(key);
      paintedCells.set(key, cell);
    }
    cell.remove();
    while (paintedCells.size > PAINTED_CELL_MAX) {
      paintedCells.delete(paintedCells.keys().next().value);
    }
  }

  function collectCells() {
    const map = Object.create(null);
    paintedCells.forEach(function (cell, key) { map[key] = cell; });
    main.querySelectorAll(".cell").forEach(function (cell) {
      map[(cell.dataset.slot || "grid") + ":" + cell.dataset.id] = cell;
    });
    return map;
  }

  function syncStackBadge(cell, item) {
    if (!cell || !item) {
      return;
    }
    const badges = cell.querySelector(".tile-badges");
    if (!badges) {
      return;
    }
    const stack = item.stack || null;
    if (stack) {
      cell.dataset.stackKind = stack.kind || "";
      cell.dataset.stackCount = String(stack.count || 1);
      cell.dataset.stackRep = stack.representative ? "1" : "0";
    } else {
      delete cell.dataset.stackKind;
      delete cell.dataset.stackCount;
      delete cell.dataset.stackRep;
    }
    let burst = badges.querySelector(".burst-badge");
    if (stack && stack.kind === "burst" && stack.count > 1) {
      if (!burst) {
        burst = document.createElement("span");
        burst.className = "burst-badge tile-badge";
        const live = badges.querySelector(".live-badge, .video-badge");
        if (live) {
          badges.insertBefore(burst, live);
        } else {
          badges.insertBefore(burst, badges.firstChild);
        }
      }
      burst.textContent = t("burstBadge", { n: stack.count });
    } else if (burst) {
      burst.remove();
    }
  }

  function syncSaidBadge(cell, item) {
    if (!cell) {
      return;
    }
    const badges = cell.querySelector(".tile-badges");
    if (!badges) {
      return;
    }
    let said = badges.querySelector(".said-badge");
    if (item && item.saidInVideo) {
      if (!said) {
        said = document.createElement("span");
        said.className = "said-badge tile-badge";
        const heart = badges.querySelector(".heart");
        if (heart) {
          badges.insertBefore(said, heart);
        } else {
          badges.appendChild(said);
        }
      }
      said.textContent = t("saidInVideo");
    } else if (said) {
      said.remove();
    }
  }

  function takeCell(existing, id, slot) {
    const key = (slot || "grid") + ":" + id;
    let cell = existing[key];
    if (cell) {
      delete existing[key];
      paintedCells.delete(key);
      const item = itemById(id);
      refreshCell(cell, item);
      syncHeartButton(cell.querySelector(".heart"), !!(item && item.favorite));
      syncStackBadge(cell, item);
      syncSaidBadge(cell, item);
      const placeholder = cell.querySelector(".placeholder");
      if (placeholder) {
        placeholder.textContent = stillPlaceholder(item);
      }
      observeStillCell(cell);
      return cell;
    }
    cell = makeCell(itemById(id), slot);
    observeStillCell(cell);
    return cell;
  }

  let virtualActiveCache = false;
  let virtualRecountAt = 0;
  let virtualKey = "";
  let virtualQuick = "";
  let virtualIndex = null;
  let metricsCache = null;
  let virtualFrame = 0;
  let streamGroupState = null;
  let streamGroupsTrusted = true;

  function flatWall() {
    if (arrangeBy === "off") {
      return true;
    }
    return arrangeBy === "dates" && (!groupDates || settings.sort === "size");
  }

  function gridMode() {
    if (flatWall()) {
      return "wall";
    }
    if (groupDates && (settings.zoomLevel === "years" || settings.zoomLevel === "months")) {
      return "mosaic";
    }
    return "list";
  }

  function gridSlotCount() {
    let count = 0;
    items.forEach(function (item) {
      if (!isStackHidden(item)) {
        count += 1;
      }
    });
    return count;
  }

  function measureGridChrome(mode) {
    const size = currentCellSize();
    const section = document.createElement("section");
    section.className = "group";
    section.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:100%";
    const heading = document.createElement("h2");
    heading.className = "group-key";
    heading.textContent = "May 2024";
    const list = document.createElement("div");
    list.className = mode === "wall" ? "item-list wall-list" : mode === "mosaic" ? "mosaic" : "item-list";
    const probe = document.createElement("button");
    probe.className = "cell";
    probe.type = "button";
    probe.style.contentVisibility = "visible";
    probe.style.width = size + "px";
    probe.style.height = size + "px";
    list.appendChild(probe);
    section.appendChild(heading);
    section.appendChild(list);
    main.appendChild(section);
    const gapValue = parseFloat(getComputedStyle(list).rowGap || getComputedStyle(list).gap);
    const headerMargin = parseFloat(getComputedStyle(heading).marginBottom) || 0;
    const natural = size + 2;
    const measuredOuter = probe.offsetHeight;
    const measured = {
      width: list.clientWidth || section.clientWidth || 1,
      gap: isFinite(gapValue) ? gapValue : (mode === "list" ? 8 : 2),
      outer: measuredOuter >= natural - 2 ? measuredOuter : natural,
      header: (heading.offsetHeight || 24) + headerMargin,
      groupGap: parseFloat(getComputedStyle(section).marginBottom) || 0,
    };
    section.remove();
    return measured;
  }

  function gridMetrics(width) {
    const mode = gridMode();
    const size = currentCellSize();
    const useWidth = width || 0;
    if (metricsCache && metricsCache.mode === mode && metricsCache.size === size && metricsCache.width === useWidth && useWidth) {
      return metricsCache;
    }
    const measured = measureGridChrome(mode);
    const gap = measured.gap;
    const outer = measured.outer || (size + 2);
    const inner = Math.max(useWidth || measured.width || 1, 280);
    metricsCache = {
      mode: mode,
      wall: mode === "wall",
      size: size,
      clientWidth: main.clientWidth,
      width: inner,
      gap: gap,
      outer: outer,
      cols: Math.max(1, Math.floor((inner + gap) / (outer + gap))),
      stride: outer + gap,
      header: measured.header,
      groupGap: measured.groupGap,
    };
    return metricsCache;
  }

  function refreshVirtualActive() {
    if (virtualActiveCache) {
      return;
    }
    const metrics = gridMetrics(gridInnerWidth());
    const need = Math.max(480, metrics.cols * Math.max(1, Math.ceil((main.clientHeight || 700) / metrics.outer)));
    if (items.length <= need || items.length < virtualRecountAt) {
      return;
    }
    virtualRecountAt = items.length + 250;
    virtualActiveCache = gridSlotCount() > need;
  }

  function virtualGridActive() {
    refreshVirtualActive();
    return virtualActiveCache;
  }

  function gridInnerWidth() {
    const style = getComputedStyle(main);
    const pad = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
    return Math.max(1, main.clientWidth - pad);
  }

  function resetStreamGroups() {
    streamGroupState = null;
    streamGroupsTrusted = true;
  }

  function streamBucketFor(item) {
    if (flatWall()) {
      return { key: "", id: null, mapKey: "wall" };
    }
    if (arrangeBy === "dates") {
      const captured = (item && item.capturedAt) || "";
      let key = captured.slice(0, 10);
      if (settings.zoomLevel === "years") {
        key = captured.slice(0, 4);
      } else if (settings.zoomLevel === "months") {
        key = captured.slice(0, 7);
      }
      return { key: key, id: null, mapKey: "d:" + key };
    }
    let chosen = null;
    if (arrangeBy === "people") {
      chosen = firstEntity(item, "people");
    } else if (arrangeBy === "places") {
      chosen = (((item || {}).entities || {}).places || [])[0] || null;
      if (chosen && !chosen.name) {
        chosen = chosen.latitude != null && chosen.longitude != null
          ? { id: chosen.id, name: Number(chosen.latitude).toFixed(2) + ", " + Number(chosen.longitude).toFixed(2) }
          : null;
      }
    } else {
      chosen = firstEntity(item, "things");
    }
    if (!chosen) {
      const leftoverKey = arrangeBy === "people" ? "Unknown" : arrangeBy === "places" ? "No place" : "Untagged";
      return { key: leftoverKey, id: null, mapKey: "leftover" };
    }
    return { key: chosen.name || "Unnamed", id: chosen.id, mapKey: "id:" + chosen.id };
  }

  function addStreamGroupItem(item) {
    if (!streamGroupState) {
      streamGroupState = { list: [], index: Object.create(null), dirty: false };
    }
    const bucket = streamBucketFor(item);
    let group = streamGroupState.index[bucket.mapKey];
    if (!group) {
      group = { key: bucket.key, id: bucket.id, itemIds: [] };
      streamGroupState.index[bucket.mapKey] = group;
      streamGroupState.list.push(group);
      if (arrangeBy !== "dates") {
        streamGroupState.dirty = true;
      }
    }
    group.itemIds.push(item.id);
  }

  function publishStreamGroups() {
    if (!streamGroupState) {
      groups = [];
      return;
    }
    if (streamGroupState.dirty) {
      const named = [];
      const leftover = [];
      streamGroupState.list.forEach(function (group) {
        if (group.id == null) {
          leftover.push(group);
        } else {
          named.push(group);
        }
      });
      named.sort(function (a, b) {
        return groupTextCompare(a.key, b.key) || groupTextCompare(a.id, b.id, true);
      });
      streamGroupState.list = named.concat(leftover);
      streamGroupState.dirty = false;
    }
    groups = streamGroupState.list;
  }

  function virtualBlocks() {
    if (flatWall()) {
      const ids = [];
      items.forEach(function (item) {
        if (item && !isStackHidden(item)) {
          ids.push(item.id);
        }
      });
      return [{ key: "wall", id: null, label: "", ids: ids, collapsed: false, collapseKey: "" }];
    }
    return (groups || []).map(function (group) {
      const ids = [];
      (group.itemIds || []).forEach(function (id) {
        if (!isStackHidden(itemById(id))) {
          ids.push(id);
        }
      });
      const collapseKey = arrangeBy + ":" + (group.id || group.key);
      return {
        key: group.key,
        id: group.id || null,
        label: displayGroupKey(group),
        ids: ids,
        collapsed: !!collapsedGroups[collapseKey],
        collapseKey: collapseKey,
      };
    });
  }

  function layoutVirtual(blocks, metrics) {
    const placed = [];
    let y = 0;
    blocks.forEach(function (block, blockIndex) {
      const header = block.label ? metrics.header : 0;
      const rows = block.collapsed ? 0 : Math.ceil(block.ids.length / metrics.cols);
      const rowsHeight = rows ? rows * metrics.outer + (rows - 1) * metrics.gap : 0;
      const groupGap = blockIndex === blocks.length - 1 ? 0 : metrics.groupGap;
      const height = header + rowsHeight + groupGap;
      placed.push({ block: block, y: y, header: header, rows: rows, height: height });
      y += height;
    });
    return { placed: placed, total: y };
  }

  function streamSpacerHeight(metrics) {
    if (flatWall()) {
      const rows = Math.ceil(items.length / Math.max(1, metrics.cols));
      return Math.max(1, rows ? rows * metrics.outer + Math.max(0, rows - 1) * metrics.gap : 1);
    }
    let y = 0;
    (groups || []).forEach(function (group, index) {
      const count = (group.itemIds || []).length;
      const collapsed = !!collapsedGroups[arrangeBy + ":" + (group.id || group.key)];
      const rows = collapsed ? 0 : Math.ceil(count / Math.max(1, metrics.cols));
      const rowsHeight = rows ? rows * metrics.outer + Math.max(0, rows - 1) * metrics.gap : 0;
      const groupGap = index === groups.length - 1 ? 0 : metrics.groupGap;
      y += metrics.header + rowsHeight + groupGap;
    });
    return Math.max(1, y);
  }

  function virtualOffset(id) {
    const host = document.getElementById("virtual-grid");
    const metrics = gridMetrics((host && host.clientWidth) || gridInnerWidth());
    const layout = layoutVirtual(virtualBlocks(), metrics);
    let found = null;
    layout.placed.some(function (piece) {
      const at = piece.block.ids.indexOf(id);
      if (at < 0) {
        return false;
      }
      found = piece.y + piece.header + Math.floor(at / metrics.cols) * metrics.stride;
      return true;
    });
    return found;
  }

  function retireEagerGrid() {
    Array.from(main.children).forEach(function (node) {
      if (!node || node.id === "virtual-grid" || node.id === "favorites" || node.id === "photos-together" || node.dataset.personId) {
        return;
      }
      if (node.id === "grid-loading" || node.classList.contains("group") || node.classList.contains("wall-list")) {
        node.querySelectorAll(".cell").forEach(rememberPaintedCell);
        node.remove();
      }
    });
  }

  function ensureVirtualHost() {
    let host = document.getElementById("virtual-grid");
    if (!host || !host.isConnected) {
      host = document.createElement("div");
      host.id = "virtual-grid";
      const spacer = document.createElement("div");
      spacer.className = "virtual-spacer";
      host.appendChild(spacer);
    }
    const solo = Array.prototype.find.call(main.children, function (child) {
      return child.dataset && child.dataset.personId;
    });
    if (host.parentNode !== main) {
      main.insertBefore(host, solo || null);
    }
    return host;
  }

  function makeVirtualHost() {
    const host = document.createElement("div");
    host.id = "virtual-grid";
    const spacer = document.createElement("div");
    spacer.className = "virtual-spacer";
    host.appendChild(spacer);
    return host;
  }

  function bindVirtualHeading(heading, block) {
    heading.setAttribute("role", "button");
    heading.tabIndex = 0;
    heading.setAttribute("aria-expanded", block.collapsed ? "false" : "true");
    function toggle(event) {
      event.preventDefault();
      collapsedGroups[block.collapseKey] = !collapsedGroups[block.collapseKey];
      virtualKey = "";
      mountVirtualGrid();
    }
    heading.addEventListener("click", toggle);
    heading.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        toggle(event);
      }
    });
  }

  function syncGridLoadStatus() {
    const el = document.getElementById("grid-load-status");
    if (!el) {
      return;
    }
    if (filterWait) {
      el.textContent = t("filteringLibrary");
      return;
    }
    if (!virtualActiveCache || !items.length) {
      el.textContent = "";
      return;
    }
    const bounds = main.getBoundingClientRect();
    let visible = 0;
    let loaded = 0;
    document.querySelectorAll("#virtual-grid .cell").forEach(function (cell) {
      const img = cell.querySelector("img");
      const ok = stillLooksGood(img);
      const rect = cell.getBoundingClientRect();
      if (rect.bottom <= bounds.top || rect.top >= bounds.bottom || rect.right <= bounds.left || rect.left >= bounds.right) {
        return;
      }
      visible += 1;
      if (ok) {
        loaded += 1;
      }
    });
    const total = items.length;
    el.textContent = t(catalogReady ? "gridLoadStatus" : "gridLoadArriving", {
      loaded: loaded,
      visible: visible,
      total: total.toLocaleString(),
    });
  }

  function mountVirtualGrid() {
    if (!virtualGridActive() || !items.length) {
      return;
    }
    retireEagerGrid();
    const host = ensureVirtualHost();
    const loading = main.querySelector("#grid-loading");
    if (loading) {
      loading.remove();
    }
    const metrics = gridMetrics(host.clientWidth || gridInnerWidth());
    main.style.setProperty("--cols", String(Math.max(1, metrics.cols)));
    const hungryNow = virtualWindowHungry() ? 1 : 0;
    const quick = [metrics.cols, metrics.size, metrics.width, hungryNow, main.scrollTop, main.clientHeight].join(":");
    if (virtualKey && quick === virtualQuick && host.querySelector(".virtual-chunk")) {
      const held = host.querySelector(".virtual-spacer");
      if (held) {
        held.style.height = streamSpacerHeight(metrics) + "px";
      }
      syncGridLoadStatus();
      return;
    }
    virtualQuick = quick;
    const layout = layoutVirtual(virtualBlocks(), metrics);
    const spacer = host.querySelector(".virtual-spacer");
    if (spacer) {
      spacer.style.height = Math.max(layout.total, 1) + "px";
    }
    const origin = host.offsetTop;
    const top = main.scrollTop - origin;
    const bottom = top + main.clientHeight;
    const hungry = virtualWindowHungry();
    const pad = hungry ? 0 : metrics.stride * 2;
    const start = top - pad;
    const end = bottom + pad;
    const plans = [];
    const slice = [];
    layout.placed.forEach(function (piece) {
      if (piece.y + piece.height <= start || piece.y >= end) {
        return;
      }
      const block = piece.block;
      const headerBottom = piece.y + piece.header;
      const visibleTop = Math.max(start, piece.y);
      const visibleBot = Math.min(end, piece.y + piece.height);
      let showHeader = piece.header > 0 && visibleTop < headerBottom && block.label;
      let firstRow = 0;
      let lastRow = -1;
      if (!block.collapsed && piece.rows) {
        const stride = metrics.stride;
        if (!showHeader) {
          firstRow = Math.max(0, Math.floor((visibleTop - headerBottom) / stride));
        }
        while (firstRow < piece.rows && headerBottom + firstRow * stride + metrics.outer <= visibleTop) {
          firstRow += 1;
        }
        lastRow = firstRow;
        while (lastRow + 1 < piece.rows && headerBottom + (lastRow + 1) * stride < visibleBot) {
          lastRow += 1;
        }
        if (headerBottom + firstRow * stride >= visibleBot) {
          lastRow = -1;
        }
      }
      if (!showHeader && lastRow < firstRow) {
        return;
      }
      const ids = lastRow >= firstRow ? block.ids.slice(firstRow * metrics.cols, (lastRow + 1) * metrics.cols) : [];
      ids.forEach(function (id) { slice.push(id); });
      plans.push({
        block: block,
        showHeader: showHeader,
        firstRow: firstRow,
        ids: ids,
        top: showHeader ? piece.y : headerBottom + firstRow * metrics.stride,
      });
    });
    const sliceKey = [metrics.cols, metrics.size, metrics.width, hungry ? 1 : 0, slice.join(",")].join(":");
    if (sliceKey === virtualKey && host.querySelector(".virtual-chunk")) {
      syncGridLoadStatus();
      return;
    }
    virtualKey = sliceKey;
    const existing = collectCells();
    const fragment = document.createDocumentFragment();
    plans.forEach(function (plan) {
      const chunk = document.createElement("div");
      chunk.className = "virtual-chunk" + (plan.block.label ? " group" : "") + (plan.block.collapsed ? " collapsed" : "");
      chunk.style.top = plan.top + "px";
      if (plan.showHeader) {
        const heading = document.createElement("h2");
        heading.className = "group-key";
        heading.textContent = plan.block.label;
        if (plan.block.collapseKey) {
          bindVirtualHeading(heading, plan.block);
        }
        chunk.appendChild(heading);
      }
      if (plan.ids.length) {
        const list = document.createElement("div");
        list.className = metrics.mode === "mosaic" ? "mosaic" : metrics.mode === "wall" ? "item-list wall-list" : "item-list";
        plan.ids.forEach(function (id, offset) {
          const cell = takeCell(existing, id, "grid");
          cell.dataset.streamRank = String(plan.firstRow * metrics.cols + offset);
          cell.classList.toggle("selected", selectedIds.indexOf(id) >= 0);
          list.appendChild(cell);
        });
        chunk.appendChild(list);
      }
      fragment.appendChild(chunk);
    });
    Object.keys(existing).forEach(function (key) {
      if (key.indexOf("grid:") !== 0) {
        return;
      }
      const cell = existing[key];
      if (cell && cell.isConnected) {
        rememberPaintedCell(cell);
      }
    });
    host.querySelectorAll(".virtual-chunk").forEach(function (node) {
      node.remove();
    });
    host.appendChild(fragment);
    syncGridLoadStatus();
    paintGridStills();
  }

  function virtualWindowHungry() {
    const bounds = main.getBoundingClientRect();
    const cells = document.querySelectorAll("#virtual-grid .cell");
    if (!cells.length) {
      return true;
    }
    let seen = false;
    for (let i = 0; i < cells.length; i += 1) {
      const rect = cells[i].getBoundingClientRect();
      if (rect.bottom <= bounds.top || rect.top >= bounds.bottom) {
        continue;
      }
      seen = true;
      if (!stillLooksGood(cells[i].querySelector("img"))) {
        return true;
      }
    }
    return !seen;
  }

  function scheduleVirtualGrid() {
    if (!virtualActiveCache) {
      return;
    }
    if (virtualFrame) {
      return;
    }
    virtualFrame = window.requestAnimationFrame(function () {
      virtualFrame = 0;
      mountVirtualGrid();
    });
  }

  function makeFavoritesSection(existing, mosaic) {
    const hearted = items.filter(function (item) {
      return item && item.favorite;
    });
    if (!hearted.length) {
      return null;
    }
    const section = document.createElement("section");
    section.id = "favorites";
    section.className = "group favorites" + (favoritesOpen ? "" : " collapsed");
    const heading = document.createElement("h2");
    heading.className = "group-key";
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.id = "favorites-toggle";
    toggle.textContent = t("favorites");
    toggle.setAttribute("aria-expanded", favoritesOpen ? "true" : "false");
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      favoritesOpen = !favoritesOpen;
      section.classList.toggle("collapsed", !favoritesOpen);
      toggle.setAttribute("aria-expanded", favoritesOpen ? "true" : "false");
    });
    heading.appendChild(toggle);
    section.appendChild(heading);
    const list = document.createElement("div");
    list.className = mosaic ? "mosaic" : "item-list";
    hearted.forEach(function (item) {
      const cell = takeVisibleCell(existing, item.id, "fav");
      if (cell) { list.appendChild(cell); }
    });
    section.appendChild(list);
    return section;
  }

  function makeTogetherSection(existing, mosaic) {
    const ids = selectedPeople();
    if (ids.length < 2) {
      delete main.dataset.together;
      return null;
    }
    const section = document.createElement("section");
    section.id = "photos-together";
    section.className = "group photos-together" + (togetherOpen ? "" : " collapsed");
    const heading = document.createElement("h2");
    heading.className = "group-key";
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.id = "photos-together-toggle";
    toggle.textContent = t("photosTogether", { n: items.length });
    toggle.setAttribute("aria-expanded", togetherOpen ? "true" : "false");
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      togetherOpen = !togetherOpen;
      section.classList.toggle("collapsed", !togetherOpen);
      toggle.setAttribute("aria-expanded", togetherOpen ? "true" : "false");
    });
    heading.appendChild(toggle);
    section.appendChild(heading);
    const list = document.createElement("div");
    list.className = mosaic ? "mosaic" : "item-list";
    items.forEach(function (item) {
      const cell = takeVisibleCell(existing, item.id, "together");
      if (cell) {
        list.appendChild(cell);
      }
    });
    section.appendChild(list);
    main.dataset.together = String(items.length);
    return section;
  }

  function makePersonSoloSections(existing, mosaic) {
    const ids = selectedPeople();
    if (ids.length < 2) {
      return [];
    }
    const out = [];
    ids.forEach(function (id) {
      const leftover = togetherByPerson[id] || [];
      if (!leftover.length) {
        return;
      }
      const person = peopleCatalog.filter(function (row) { return row.id === id; })[0] || { id: id, name: null };
      const open = togetherSolosOpen[id] !== false;
      const section = document.createElement("section");
      section.id = "photos-person-" + id;
      section.className = "group photos-person" + (open ? "" : " collapsed");
      section.dataset.personId = id;
      const heading = document.createElement("h2");
      heading.className = "group-key";
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "photos-person-toggle";
      toggle.textContent = t("photosOfPerson", { name: personDisplayName(person), n: leftover.length });
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        const next = togetherSolosOpen[id] === false;
        togetherSolosOpen[id] = next;
        section.classList.toggle("collapsed", !next);
        toggle.setAttribute("aria-expanded", next ? "true" : "false");
      });
      heading.appendChild(toggle);
      section.appendChild(heading);
      const list = document.createElement("div");
      list.className = mosaic ? "mosaic" : "item-list";
      leftover.forEach(function (item) {
        const cell = takeVisibleCell(existing, item.id, "solo-" + id);
        if (cell) {
          list.appendChild(cell);
        }
      });
      section.appendChild(list);
      out.push(section);
    });
    return out;
  }

  let gridRenderRevision = 0;
  function render() {
    gridRenderRevision += 1;
    if (catalogLoading && !items.length && leftoverCount() === 0) {
      showCatalogLoading();
      return;
    }
    const level = settings.zoomLevel;
    applyGridMetrics();
    syncPresentableSort();
    syncFilterDataset();
    syncSelectionChrome();
    if (!items.length && leftoverCount() === 0) {
      stopHover();
      main.querySelectorAll(".cell").forEach(rememberPaintedCell);
      if (hasActiveFilter()) {
        main.innerHTML = "<p>" + emptySearchText() + "</p>";
        renderKey = "empty-search:" + emptySearchText();
      } else if (!catalogReady && catalogLooksPopulated()) {
        main.innerHTML = '<p id="grid-loading">' + t("loadingPictures") + "</p>";
        renderKey = "loading";
      } else {
        main.innerHTML = '<div class="empty-state" id="empty-library"><p>' + t("emptyLibrary") + '</p><button type="button" id="empty-add-folder">' + t("addFolder") + '</button><button type="button" id="empty-import-iphone">' + t("importIphone") + '</button><p class="empty-hint">' + t("familyHint") + "</p></div>";
        const emptyAdd = document.getElementById("empty-add-folder");
        if (emptyAdd) {
          emptyAdd.setAttribute("aria-label", t("addPhotos"));
          emptyAdd.addEventListener("click", openAddDialog);
        }
        renderKey = "empty";
      }
      applyGridMetrics();
      paintGridStills();
      return;
    }
    const favKey = items.filter(function (item) {
      return item.favorite;
    }).map(function (item) {
      return item.id;
    }).join(",");
    const togetherKey = selectedPeople().join(",") + ":" + items.map(function (item) {
      return item.id;
    }).join(",") + ":" + Object.keys(togetherByPerson).map(function (id) {
      return id + "=" + (togetherByPerson[id] || []).map(function (item) { return item.id; }).join(",");
    }).join(";");
    const stackKey = items.map(function (item) { return item.stack && item.stack.representative === false ? item.id : ""; }).join(",");
    const key = level + "|" + arrangeBy + "|" + (groupDates ? "dates" : "wall") + "|" + favKey + "|" + togetherKey + "|" + stackKey + "|" + settings.sort + "|" + settings.dir + "|" + queryString() + "|" + groups.map(function (group) {
      return group.key + ":" + (group.itemIds || []).join(",");
    }).join(";");
    if (key === renderKey) {
      main.querySelectorAll(".cell").forEach(function (cell) { refreshCell(cell, itemById(cell.dataset.id)); });
      paintGridStills();
      resumeHoverIfNeeded();
      return;
    }
    const anchor = pinGridTop ? null : visibleAnchorId();
    const existing = collectCells();
    const mosaic = !flatWall() && groupDates && (level === "years" || level === "months");
    const fragment = document.createDocumentFragment();
    const fav = makeFavoritesSection(existing, mosaic);
    if (fav) {
      fragment.appendChild(fav);
    }
    const together = makeTogetherSection(existing, mosaic);
    if (together) {
      fragment.appendChild(together);
    }
    if (virtualGridActive()) {
      virtualKey = "";
      fragment.appendChild(makeVirtualHost());
    } else if (flatWall()) {
      const list = document.createElement("div");
      list.className = "item-list wall-list";
    items.forEach(function (item, index) {
      const cell = takeVisibleCell(existing, item.id, "grid");
      if (cell) {
        cell.dataset.streamRank = String(index);
        list.appendChild(cell);
      }
    });
      fragment.appendChild(list);
    } else {
      const shown = (arrangeBy === "dates") ? groups : (groups.length ? groups : groupsFromArrange(items, arrangeBy));
      let streamRank = 0;
      shown.forEach(function (group) {
        const section = document.createElement("section");
        const collapseKey = arrangeBy + ":" + (group.id || group.key);
        const collapsed = !!collapsedGroups[collapseKey];
        section.className = "group" + (collapsed ? " collapsed" : "");
        section.dataset.key = group.key;
        if (group.id) {
          section.dataset.id = group.id;
        }
        const heading = document.createElement("h2");
        heading.className = "group-key";
        heading.setAttribute("role", "button");
        heading.tabIndex = 0;
        heading.setAttribute("aria-expanded", collapsed ? "false" : "true");
        heading.textContent = displayGroupKey(group);
        heading.addEventListener("click", function () {
          collapsedGroups[collapseKey] = !collapsedGroups[collapseKey];
          section.classList.toggle("collapsed", !!collapsedGroups[collapseKey]);
          heading.setAttribute("aria-expanded", collapsedGroups[collapseKey] ? "false" : "true");
        });
        heading.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            heading.click();
          }
        });
        section.appendChild(heading);
        const list = document.createElement("div");
        list.className = mosaic && arrangeBy === "dates" ? "mosaic" : "item-list";
        (group.itemIds || []).forEach(function (id) {
          const cell = takeVisibleCell(existing, id, "grid");
          if (cell) {
            cell.dataset.streamRank = String(streamRank);
            streamRank += 1;
            list.appendChild(cell);
          }
        });
        section.appendChild(list);
        fragment.appendChild(section);
      });
    }
    makePersonSoloSections(existing, mosaic).forEach(function (section) {
      fragment.appendChild(section);
    });
    Object.keys(existing).forEach(function (keyName) {
      const leftover = existing[keyName];
      if (leftover && leftover.isConnected) { rememberPaintedCell(leftover); }
    });
    if (main.replaceChildren) {
      main.replaceChildren(fragment);
    } else {
      main.innerHTML = "";
      main.appendChild(fragment);
    }
    applyGridMetrics();
    paintSelection();
    renderKey = key;
    if (virtualActiveCache) {
      mountVirtualGrid();
    } else {
      paintGridStills();
    }
    if (anchor) {
      scrollIdIntoView(anchor);
    }
    resumeHoverIfNeeded();
  }

  function personDisplayName(person) {
    if (person && person.name) {
      return person.name;
    }
    return t("unnamed");
  }

  function faceBoxQuery(box) {
    return box.map(function (value) {
      return Number(value).toFixed(5);
    }).join(",");
  }

  function faceCrop(thumb) {
    const out = { src: "", left: "0%", top: "0%", width: "100%", height: "100%", kind: "empty" };
    if (!thumb || !thumb.itemId) {
      return out;
    }
    const box = thumb.box;
    if (box && box.length === 4 && box[2] > 0 && box[3] > 0) {
      out.src = mediaUrl(thumb.itemId, "face", "&box=" + faceBoxQuery(box));
      out.kind = "face";
      return out;
    }
    out.src = mediaUrl(thumb.itemId, "thumb");
    out.kind = "thumb";
    return out;
  }

  function applyFaceCrop(img, crop) {
    img.alt = "";
    img.draggable = false;
    img.style.left = "0";
    img.style.top = "0";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";
  }

  function scheduleFaceRefresh(node, thumb) {
    if (!thumb || !thumb.itemId || !node) {
      return;
    }
    const delays = [800, 2000, 5000, 10000];
    let attempt = 0;
    function retry() {
      if (!node.isConnected) {
        return;
      }
      const crop = faceCrop(thumb);
      if (!crop.src) {
        return;
      }
      if (crop.kind !== "face") {
        const faceItem = itemById(thumb.itemId);
        const faceStatus = faceItem ? ((faceItem.renditions || {}).status || {}).thumb : "";
        if (faceStatus && faceStatus !== "ready" && faceStatus !== "error") {
          attempt += 1;
          if (attempt < delays.length) {
            window.setTimeout(retry, delays[attempt]);
          }
          return;
        }
      }
      const img = document.createElement("img");
      applyFaceCrop(img, crop);
      img.onload = function () {
        node.classList.remove("person-face-pending");
        node.classList.remove("person-face-empty");
        node.innerHTML = "";
        node.appendChild(img);
      };
      img.onerror = function () {
        attempt += 1;
        if (attempt < delays.length) {
          window.setTimeout(retry, delays[attempt]);
        }
      };
      img.src = crop.src;
    }
    window.setTimeout(retry, delays[0]);
  }

  function paintFace(node, thumb) {
    node.innerHTML = "";
    node.classList.remove("person-face-empty");
    node.classList.remove("person-face-pending");
    const crop = faceCrop(thumb);
    if (!crop.src) {
      node.classList.add("person-face-empty");
      return;
    }
    if (crop.kind !== "face") {
      const faceItem = itemById(thumb.itemId);
      const faceStatus = faceItem ? ((faceItem.renditions || {}).status || {}).thumb : "";
      if (faceStatus !== "ready" && faceStatus !== "error") {
        node.classList.add("person-face-pending");
        scheduleFaceRefresh(node, thumb);
        return;
      }
    }
    const img = document.createElement("img");
    applyFaceCrop(img, crop);
    img.onload = function () {
      node.classList.remove("person-face-pending");
      node.classList.remove("person-face-empty");
    };
    img.onerror = function () {
      node.classList.add("person-face-pending");
      if (img.parentNode === node) {
        img.remove();
      }
      scheduleFaceRefresh(node, thumb);
    };
    img.src = crop.src;
    node.appendChild(img);
  }

  // The People picker lists every face of the chosen person. Each crop is a
  // server-side decode of the original, so a person with hundreds of faces
  // used to fire hundreds of requests the moment they were selected, ahead of
  // the grid's own /api/items call. Crops now paint as they scroll into view.
  const pendingFaceCrops = typeof WeakMap === "function" ? new WeakMap() : null;
  const faceCropObserver = pendingFaceCrops && typeof IntersectionObserver === "function"
    ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        const node = entry.target;
        faceCropObserver.unobserve(node);
        const thumb = pendingFaceCrops.get(node);
        pendingFaceCrops.delete(node);
        if (thumb && node.isConnected) {
          paintFace(node, thumb);
        }
      });
    }, { rootMargin: "320px" })
    : null;

  function paintFaceWhenVisible(node, thumb) {
    if (!faceCropObserver) {
      paintFace(node, thumb);
      return;
    }
    node.classList.add("person-face-pending");
    pendingFaceCrops.set(node, thumb);
    faceCropObserver.observe(node);
  }

  function visiblePeople() {
    const selected = {};
    selectedPeople().forEach(function (id) {
      selected[id] = true;
    });
    return peopleCatalog.filter(function (person) {
      if (selected[person.id]) {
        return true;
      }
      if (person.visible === false) {
        return false;
      }
      if (person.named) {
        return true;
      }
      return (person.itemCount || 0) >= personOfInterestMin;
    });
  }

  function collectPersonFaces(personId) {
    const seen = {};
    const faces = [];
    items.forEach(function (item) {
      ((item.faces) || []).forEach(function (face) {
        if (!face || face.personId !== personId) {
          return;
        }
        const key = item.id + ":" + JSON.stringify(face.box || null);
        if (seen[key]) {
          return;
        }
        seen[key] = true;
        faces.push({
          itemId: item.id,
          box: face.box || null,
          detScore: face.detScore,
          matchScore: face.matchScore,
        });
      });
    });
    return faces;
  }

  function renderPersonProfile() {
    if (!personProfile || !personNameInput || !personFaces) {
      return;
    }
    const peopleSel = selectedPeople();
    if (peopleSel.length !== 1) {
      personProfile.hidden = true;
      return;
    }
    const id = peopleSel[0];
    const person = peopleCatalog.filter(function (row) { return row.id === id; })[0] || { id: id, name: null };
    personProfile.hidden = false;
    if (document.activeElement !== personNameInput) {
      personNameInput.value = person.name || "";
      personNameInput.dataset.personId = id;
    }
    const thumbs = collectPersonFaces(id).sort(function (a, b) {
      const scoreA = Number(a.detScore || a.matchScore || 0);
      const scoreB = Number(b.detScore || b.matchScore || 0);
      const areaA = a.box && a.box.length === 4 ? a.box[2] * a.box[3] : 0;
      const areaB = b.box && b.box.length === 4 ? b.box[2] * b.box[3] : 0;
      return (scoreB - scoreA) || (areaB - areaA);
    });
    const nextKeys = thumbs.map(faceChoiceKey).join("|");
    if (personFaces.dataset.personId === id && personFaces.dataset.keys === nextKeys && personFaces.childNodes.length === thumbs.length) {
      syncFaceChoicePressed(id);
      return;
    }
    personFaces.dataset.personId = id;
    personFaces.dataset.keys = nextKeys;
    personFaces.innerHTML = "";
    thumbs.forEach(function (thumb) {
      const wrap = document.createElement("div");
      wrap.className = "person-face-wrap";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "person-face-choice";
      btn.dataset.itemId = thumb.itemId || "";
      btn.dataset.box = JSON.stringify(thumb.box || null);
      btn.setAttribute("aria-pressed", "false");
      btn.title = "Use this face as the thumbnail";
      btn.draggable = false;
      const crop = document.createElement("span");
      crop.className = "person-face";
      crop.style.width = "100%";
      crop.style.height = "100%";
      paintFaceWhenVisible(crop, thumb);
      btn.appendChild(crop);
      function pick(event) {
        if (event.button != null && event.button !== 0) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        if (event.stopImmediatePropagation) {
          event.stopImmediatePropagation();
        }
        choosePersonThumb(id, thumb);
      }
      btn.addEventListener("pointerdown", pick);
      btn.addEventListener("click", pick);
      wrap.appendChild(btn);
      const split = document.createElement("button");
      split.type = "button";
      split.className = "face-split";
      split.textContent = t("notThisPerson");
      split.title = t("notThisPerson");
      split.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        splitFace(id, thumb.itemId, thumb.box || null);
      });
      wrap.appendChild(split);
      personFaces.appendChild(wrap);
    });
    syncFaceChoicePressed(id);
  }

  function faceChoiceKey(thumb) {
    return String((thumb && thumb.itemId) || "") + ":" + JSON.stringify((thumb && thumb.box) || null);
  }

  function boxesEqual(a, b) {
    if (!a || !b || a.length !== 4 || b.length !== 4) {
      return JSON.stringify(a || null) === JSON.stringify(b || null);
    }
    for (let i = 0; i < 4; i += 1) {
      if (Math.abs(Number(a[i]) - Number(b[i])) > 0.0001) {
        return false;
      }
    }
    return true;
  }

  function faceIsChosen(person, thumb) {
    if (!person || !thumb || !thumb.itemId) {
      return false;
    }
    if (pendingThumb && pendingThumb.personId === person.id) {
      if (pendingThumb.itemId !== thumb.itemId) {
        return false;
      }
      if (pendingThumb.box && thumb.box) {
        return boxesEqual(pendingThumb.box, thumb.box);
      }
      return !pendingThumb.box;
    }
    const chosenId = (person.thumbnail && person.thumbnail.itemId) || person.thumbnailItemId || "";
    if (!chosenId || thumb.itemId !== chosenId) {
      return false;
    }
    const chosenBox = person.thumbnail && person.thumbnail.box;
    if (chosenBox && thumb.box) {
      return boxesEqual(chosenBox, thumb.box);
    }
    return !chosenBox;
  }

  function renderPeople() {
    if (!peopleList) {
      return;
    }
    const rows = visiblePeople();
    if (peopleEmpty) {
      peopleEmpty.hidden = rows.length > 0;
    }
    peopleList.innerHTML = "";
    if (peopleMergeBtn) {
      peopleMergeBtn.hidden = selectedPeople().length < 2;
    }
    rows.forEach(function (person) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "person-row";
      btn.dataset.personId = person.id;
      btn.setAttribute("aria-pressed", selectedPeople().indexOf(person.id) >= 0 ? "true" : "false");
      const face = document.createElement("span");
      face.className = "person-face";
      paintFace(face, person.thumbnail);
      const meta = document.createElement("span");
      meta.className = "person-meta";
      const name = document.createElement("span");
      name.className = "person-name";
      name.textContent = personDisplayName(person);
      const count = document.createElement("span");
      count.className = "person-count";
      count.textContent = String(person.itemCount || 0);
      meta.appendChild(name);
      meta.appendChild(count);
      btn.appendChild(face);
      btn.appendChild(meta);
      btn.addEventListener("click", function (event) {
        if (event.target && event.target.closest && event.target.closest(".person-face-choice")) {
          event.stopPropagation();
          return;
        }
        selectPerson(person.id, event.metaKey || event.ctrlKey);
      });
      btn.addEventListener("contextmenu", function (event) {
        event.preventDefault();
        openFaceTime(person.id);
      });
      const more = document.createElement("button");
      more.type = "button";
      more.className = "person-more";
      more.textContent = "\u22ef";
      more.setAttribute("aria-label", t("faceTime"));
      more.title = t("faceTime");
      more.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        openFaceTime(person.id);
      });
      const line = document.createElement("div");
      line.className = "person-line";
      line.appendChild(btn);
      line.appendChild(more);
      li.appendChild(line);
      peopleList.appendChild(li);
    });
    renderPersonProfile();
  }

  let peopleInFlight = null;
  let peopleQueued = false;
  function loadPeople(refresh) {
    if (peopleInFlight) {
      if (refresh !== false) { peopleQueued = true; }
      return peopleInFlight;
    }
    peopleInFlight = fetch("/api/people").then(readJson).then(function (body) {
      if (peopleQueued) { return body; }
      peopleCatalog = (body && body.people) || [];
      if (body && body.personOfInterestMin != null) {
        personOfInterestMin = Number(body.personOfInterestMin) || 3;
      }
      if (pendingThumb) {
        peopleCatalog.forEach(function (row) {
          if (row.id === pendingThumb.personId) {
            row.thumbnailItemId = pendingThumb.itemId;
            row.thumbnail = { itemId: pendingThumb.itemId, box: pendingThumb.box || null };
          }
        });
      }
      renderPeople();
      renderActiveFilters();
      if (peopleReviewBtn) {
        peopleReviewBtn.hidden = false;
      }
      return body;
    }).catch(function () {
      return null;
    }).then(function (body) {
      peopleInFlight = null;
      if (peopleQueued) {
        peopleQueued = false;
        return loadPeople(false);
      }
      return body;
    });
    return peopleInFlight;
  }

  function renderTags() {
    if (!tagsList) {
      return;
    }
    const rows = tagsCatalog.slice();
    if (tagsEmpty) {
      tagsEmpty.hidden = rows.length > 0;
    }
    tagsList.innerHTML = "";
    rows.forEach(function (tag) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tag-row";
      btn.dataset.tagId = tag.id;
      btn.setAttribute("aria-pressed", selectedThings().indexOf(tag.id) >= 0 ? "true" : "false");
      const name = document.createElement("span");
      name.textContent = tag.name || tag.id;
      const count = document.createElement("span");
      count.textContent = String(tag.itemCount || 0);
      btn.appendChild(name);
      btn.appendChild(count);
      btn.addEventListener("click", function (event) {
        selectTag(tag.id, event.metaKey || event.ctrlKey);
      });
      li.appendChild(btn);
      tagsList.appendChild(li);
    });
    if (tagPick) {
      const current = tagPick.value;
      tagPick.innerHTML = "";
      const blank = document.createElement("option");
      blank.value = "";
      blank.textContent = t("tag");
      tagPick.appendChild(blank);
      rows.forEach(function (tag) {
        const opt = document.createElement("option");
        opt.value = tag.id;
        opt.textContent = tag.name || tag.id;
        tagPick.appendChild(opt);
      });
      if (current) {
        tagPick.value = current;
      }
    }
  }

  let tagsInFlight = null;
  let tagsQueued = false;
  function loadTags(refresh) {
    if (tagsInFlight) {
      if (refresh !== false) { tagsQueued = true; }
      return tagsInFlight;
    }
    tagsInFlight = fetch("/api/tags").then(readJson).then(function (body) {
      if (tagsQueued) { return body; }
      tagsCatalog = (body && body.tags) || [];
      renderTags();
      renderActiveFilters();
      return body;
    }).catch(function () {
      return null;
    }).then(function (body) {
      tagsInFlight = null;
      if (tagsQueued) {
        tagsQueued = false;
        return loadTags(false);
      }
      return body;
    });
    return tagsInFlight;
  }

  function selectTag(id, additive) {
    if (!id) {
      return;
    }
    const current = selectedThings();
    const already = current.indexOf(id) >= 0;
    const next = copyFilter(filter);
    if (additive) {
      next.thing = csvToggle(filter.thing, id, true);
    } else if (already) {
      next.thing = csvWithout(filter.thing, id);
    } else {
      next.q = "";
      next.scope = "";
      next.person = "";
      next.place = "";
      next.thing = id;
    }
    applyFilterState(next, next.q);
    renderKey = "";
    return loadCatalog();
  }

  function selectedItemIds() {
    if (selectedIds.length) {
      return selectedIds.slice();
    }
    if (viewerItemId) {
      return [viewerItemId];
    }
    if (selectedId) {
      return [selectedId];
    }
    return [];
  }

  function createTagFromBox() {
    if (!tagNewInput) {
      return Promise.resolve();
    }
    const name = tagNewInput.value.trim();
    if (!name) {
      return Promise.resolve();
    }
    return fetch("/api/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name }),
    }).then(readJson).then(function (row) {
      tagNewInput.value = "";
      return loadTags().then(function () {
        if (row && row.id && tagPick) {
          tagPick.value = row.id;
        }
        const ids = selectedItemIds();
        if (row && row.id && ids.length) {
          return applyTagsToItems(ids, [row.id], []);
        }
      });
    });
  }

  function applyTagsToItems(itemIds, add, remove) {
    if (!itemIds.length || (!add.length && !remove.length)) {
      return Promise.resolve();
    }
    return fetch("/api/items/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemIds: itemIds, add: add, remove: remove }),
    }).then(readJson).then(function () {
      return Promise.all([loadTags(), loadCatalog()]);
    });
  }

  function pickTagId() {
    if (tagPick && tagPick.value) {
      return tagPick.value;
    }
    if (tagNewInput && tagNewInput.value.trim()) {
      return tagNewInput.value.trim();
    }
    return "";
  }

  function selectPerson(id, additive) {
    if (!id) {
      return;
    }
    const current = selectedPeople();
    const already = current.indexOf(id) >= 0;
    const next = copyFilter(filter);
    if (additive) {
      next.person = csvToggle(filter.person, id, true);
    } else if (already) {
      next.person = csvWithout(filter.person, id);
    } else {
      next.q = "";
      next.scope = "";
      next.place = "";
      next.thing = "";
      next.person = id;
    }
    applyFilterState(next, next.q);
    renderKey = "";
    return loadCatalog();
  }

  function savePerson(personId, payload) {
    return fetch("/api/people/" + encodeURIComponent(personId), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(readJson).then(function (row) {
      if (payload && Object.prototype.hasOwnProperty.call(payload, "thumbnailItemId") && !Object.prototype.hasOwnProperty.call(payload, "name")) {
        return row;
      }
      return loadPeople();
    });
  }

  function syncFaceChoicePressed(personId) {
    if (!personFaces) {
      return;
    }
    const person = peopleCatalog.filter(function (row) { return row.id === personId; })[0] || { id: personId };
    let marked = false;
    Array.prototype.forEach.call(personFaces.querySelectorAll(".person-face-choice"), function (btn) {
      let box = null;
      try {
        box = JSON.parse(btn.dataset.box || "null");
      } catch (err) {
        box = null;
      }
      const on = !marked && faceIsChosen(person, { itemId: btn.dataset.itemId, box: box });
      if (on) {
        marked = true;
      }
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function choosePersonThumb(personId, thumb) {
    const itemId = thumb && thumb.itemId;
    if (!personId || !itemId) {
      return;
    }
    if (pendingThumb && pendingThumb.personId === personId && pendingThumb.itemId === itemId && boxesEqual(pendingThumb.box, thumb.box || null)) {
      syncFaceChoicePressed(personId);
      return;
    }
    pendingThumb = { personId: personId, itemId: itemId, box: thumb.box || null };
    peopleCatalog.forEach(function (row) {
      if (row.id === personId) {
        row.thumbnailItemId = itemId;
        row.thumbnail = { itemId: itemId, box: thumb.box || null };
      }
    });
    syncFaceChoicePressed(personId);
    const face = peopleList && peopleList.querySelector('.person-row[data-person-id="' + personId + '"] .person-face');
    if (face) {
      paintFace(face, { itemId: itemId, box: thumb.box || null });
    }
    savePerson(personId, { thumbnailItemId: itemId }).catch(function () {
      pendingThumb = null;
      loadPeople();
    });
  }

  function splitFace(personId, itemId, box) {
    if (!personId || !itemId) {
      return Promise.resolve();
    }
    const body = { personId: personId, itemId: itemId };
    if (box && box.length === 4) {
      body.box = box;
    }
    return fetch("/api/people/split", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(readJson).then(function (row) {
      const nextId = row && row.id;
      return loadPeople().then(function () {
        if (nextId) {
          return selectPerson(nextId);
        }
        return loadCatalog();
      });
    });
  }

  function joinPersonNames(list) {
    if (!list.length) {
      return "";
    }
    if (list.length === 1) {
      return list[0];
    }
    if (language === "zh-Hans") {
      return list.join("、");
    }
    if (list.length === 2) {
      return list[0] + " and " + list[1];
    }
    return list.slice(0, -1).join(", ") + ", and " + list[list.length - 1];
  }

  function askMergePeople() {
    const ids = selectedPeople();
    if (ids.length < 2) {
      return;
    }
    const keepId = ids[0];
    const dropIds = ids.slice(1);
    const keep = peopleCatalog.filter(function (row) { return row.id === keepId; })[0] || { id: keepId, name: null };
    const dropNames = dropIds.map(function (id) {
      const row = peopleCatalog.filter(function (person) { return person.id === id; })[0];
      return personDisplayName(row || { id: id, name: null });
    });
    pendingMerge = { keepId: keepId, dropIds: dropIds };
    if (confirmMergeTitle) {
      confirmMergeTitle.textContent = t("mergeTitle", { name: personDisplayName(keep) });
    }
    if (confirmMergeHelp) {
      confirmMergeHelp.textContent = t("mergeHelp", {
        name: personDisplayName(keep),
        names: joinPersonNames(dropNames),
      });
    }
    if (confirmMerge && confirmMerge.showModal) {
      confirmMerge.showModal();
      return;
    }
    if (window.confirm(t("mergeTitle", { name: personDisplayName(keep) }))) {
      runPendingMerge();
    }
  }

  function runPendingMerge() {
    const job = pendingMerge;
    pendingMerge = null;
    if (!job || !job.keepId || !job.dropIds || !job.dropIds.length) {
      return Promise.resolve();
    }
    let chain = Promise.resolve();
    job.dropIds.forEach(function (dropId) {
      chain = chain.then(function () {
        return fetch("/api/people/merge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ keepId: job.keepId, dropId: dropId }),
        }).then(readJson);
      });
    });
    return chain.then(function () {
      const next = copyFilter(filter);
      next.person = job.keepId;
      applyFilterState(next, next.q);
      renderKey = "";
      return Promise.all([loadPeople(), loadCatalog()]);
    });
  }

  function currentWizardPair() {
    return mergeSuggestions[wizardIndex] || null;
  }

  function paintMergeWizard() {
    const pair = currentWizardPair();
    if (!pair) {
      closeMergeWizard();
      return;
    }
    if (mergeWizardProgress) {
      mergeWizardProgress.textContent = t("mergeWizardProgress", {
        current: wizardIndex + 1,
        total: mergeSuggestions.length,
      });
    }
    if (mergeWizardKeepName) {
      mergeWizardKeepName.textContent = personDisplayName(pair.keep || { id: pair.keepId, name: null });
    }
    if (mergeWizardDropName) {
      mergeWizardDropName.textContent = personDisplayName(pair.drop || { id: pair.dropId, name: null });
    }
    if (mergeWizardKeepFace) {
      paintFace(mergeWizardKeepFace, (pair.keep || {}).thumbnail || null);
    }
    if (mergeWizardDropFace) {
      paintFace(mergeWizardDropFace, (pair.drop || {}).thumbnail || null);
    }
  }

  function openMergeWizard() {
    if (!mergeWizard) {
      return;
    }
    loadSuggestions().then(function () {
      if (!mergeSuggestions.length) {
        return;
      }
      if (wizardIndex >= mergeSuggestions.length) {
        wizardIndex = 0;
      }
      paintMergeWizard();
      if (mergeWizard.showModal) {
        mergeWizard.showModal();
      }
    });
  }

  function closeMergeWizard() {
    if (mergeWizard && mergeWizard.open) {
      mergeWizard.close();
    }
  }

  function wizardSkip() {
    wizardIndex += 1;
    if (wizardIndex >= mergeSuggestions.length) {
      wizardIndex = 0;
      closeMergeWizard();
      return;
    }
    paintMergeWizard();
  }

  function wizardNotSame() {
    const pair = currentWizardPair();
    if (!pair) {
      return;
    }
    fetch("/api/people/not-same", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ a: pair.keepId, b: pair.dropId }),
    }).then(readJson).then(function () {
      return loadSuggestions();
    }).then(function () {
      if (!mergeSuggestions.length) {
        closeMergeWizard();
        return;
      }
      if (wizardIndex >= mergeSuggestions.length) {
        wizardIndex = 0;
      }
      paintMergeWizard();
    });
  }

  function wizardMerge() {
    const pair = currentWizardPair();
    if (!pair) {
      return;
    }
    pendingMerge = { keepId: pair.keepId, dropIds: [pair.dropId] };
    runPendingMerge().then(function () {
      return loadSuggestions();
    }).then(function () {
      if (wizardIndex >= mergeSuggestions.length) {
        wizardIndex = 0;
      }
      if (!mergeSuggestions.length) {
        closeMergeWizard();
        return;
      }
      paintMergeWizard();
    });
  }

  function loadSuggestions() {
    return fetch("/api/people/suggestions").then(readJson).then(function (body) {
      mergeSuggestions = (body && body.suggestions) || [];
      if (wizardIndex >= mergeSuggestions.length) {
        wizardIndex = 0;
      }
      if (peopleReviewBtn) {
        peopleReviewBtn.hidden = false;
      }
      return body;
    }).catch(function () {
      mergeSuggestions = [];
      if (peopleReviewBtn) {
        peopleReviewBtn.hidden = false;
      }
      return null;
    });
  }

  function printSrcForViewer() {
    if (viewerOriginal && !viewerOriginal.hidden && viewerOriginal.getAttribute("src")) {
      return viewerOriginal.getAttribute("src");
    }
    if (viewerImage && viewerImage.getAttribute("src")) {
      return viewerImage.getAttribute("src");
    }
    if (viewerItemId) {
      return mediaUrl(viewerItemId, viewerStillWhich(itemById(viewerItemId)) === "preview" ? "preview" : "original");
    }
    return "";
  }

  function preparePrint() {
    const src = printSrcForViewer();
    if (printImage) {
      if (src) {
        printImage.src = src;
      } else {
        printImage.removeAttribute("src");
      }
    }
    if (printSheet) {
      printSheet.setAttribute("aria-hidden", src ? "false" : "true");
    }
    return !!src;
  }

  function printViewer() {
    if (viewer.hidden) {
      return;
    }
    if (!preparePrint()) {
      return;
    }
    window.print();
  }

  function commitPersonName() {
    if (!personNameInput) {
      return;
    }
    const personId = personNameInput.dataset.personId;
    if (!personId) {
      return;
    }
    const value = personNameInput.value.trim();
    const current = peopleCatalog.filter(function (row) { return row.id === personId; })[0];
    const existing = current && current.name ? current.name : "";
    if (value === existing) {
      return;
    }
    savePerson(personId, { name: value || null }).then(function () {
      return loadCatalog();
    });
  }

  function applySectionLayout() {
    if (librarySide) {
      librarySide.classList.toggle("people-collapsed", !peopleOpen);
      librarySide.classList.toggle("tags-collapsed", !tagsOpen);
      librarySide.style.setProperty("--people-share", String(peopleShare));
    }
    if (peopleToggle) {
      peopleToggle.setAttribute("aria-expanded", peopleOpen ? "true" : "false");
      peopleToggle.setAttribute("aria-label", t(peopleOpen ? "collapsePeople" : "expandPeople"));
    }
    if (tagsToggle) {
      tagsToggle.setAttribute("aria-expanded", tagsOpen ? "true" : "false");
      tagsToggle.setAttribute("aria-label", t(tagsOpen ? "collapseTags" : "expandTags"));
    }
    if (sideVsplit) {
      sideVsplit.hidden = !(peopleOpen && tagsOpen);
    }
  }

  function applySideLayout() {
    if (!workspace) {
      return;
    }
    workspace.classList.toggle("side-collapsed", !sideOpen);
    workspace.style.setProperty("--side-width", sideWidth + "px");
    if (librarySide) {
      librarySide.setAttribute("aria-hidden", sideOpen ? "false" : "true");
    }
    if (sideCollapse) {
      sideCollapse.setAttribute("aria-expanded", sideOpen ? "true" : "false");
      sideCollapse.textContent = t("hide");
    }
    if (librarySplitter) {
      librarySplitter.title = sideOpen ? t("resizePeople") : t("showPanel");
    }
    if (viewerDocked && !viewer.hidden) {
      applyPreviewLayout();
    }
    applySectionLayout();
  }

  function toggleSide(open) {
    sideOpen = open == null ? !sideOpen : !!open;
    applySideLayout();
  }

  function activitySentence(activity) {
    if (!activity || !activity.phase || activity.phase === "idle" || activity.phase === "paused") {
      return "";
    }
    const label = activity.phase === "scan"
      ? t("readingPictures")
      : I18N.queueLabel(activity.phase, activity.detail || activity.phase);
    const parts = [label];
    if (activity.phase === "scan" && activity.detail === "Discovering pictures") {
      parts[0] = t("discoveringPictures");
      if (activity.done) {
        parts.push(t("foundSoFar", { n: Number(activity.done).toLocaleString() }));
      }
    }
    if (activity.phase === "scan" && activity.detail === "Sorting pictures") {
      parts[0] = t("sortingPictures");
    }
    if (activity.derivative) {
      parts.push(t("derivative_" + activity.derivative));
    }
    if (activity.file) {
      parts.push(activity.file);
    }
    if (activity.total) {
      parts.push(t("progressCount", { done: activity.done || 0, total: activity.total }));
    }
    if (activity.timing) {
      parts.push(activity.timing);
    }
    if (activity.at) {
      const secs = Math.max(0, Math.round(Number(activity.elapsedSeconds || 0) + (performance.now() - activityReceivedAt) / 1000));
      parts.push(t("activitySeconds", { n: secs }));
    }
    return parts.join(" · ");
  }

  function paintServeLine() {
    if (!jobsServe) {
      return;
    }
    jobsServe.textContent = t("servedHere", { host: window.location.host });
  }

  function liveActivityLine() {
    return [activitySentence(lastActivity), activitySentence(lastActivity && lastActivity.scan)]
      .filter(Boolean).join(" • ");
  }

  function jobsLine(body) {
    const live = liveActivityLine();
    if (live) {
      return live + (body && body.paused ? " · " + t("pausingCurrent") : "");
    }
    if (!body || body.paused) {
      const pending = ((body && body.queues) || []).reduce(function (sum, q) {
        return sum + (q.pending || 0);
      }, 0);
      return pending ? t("pausedWaiting", { n: pending }) : t("paused");
    }
    if (body.processing) {
      const active = (body.queues || []).filter(function (q) { return q.state === "running"; });
      const bits = active.map(function (q) {
        return I18N.queueLabel(q.id, q.label) + " " + q.pending;
      });
      return bits.length ? t("processingLine", { bits: bits.join(" · ") }) : t("processing");
    }
    return t("idle");
  }

  function folderWorkLine(source, sources) {
    if (!source || !sources || !sources.length) {
      return "";
    }
    let primary = sources[0];
    sources.forEach(function (row) {
      const photos = Number((row.stats || {}).photos || 0);
      const best = Number((primary.stats || {}).photos || 0);
      if (photos > best) {
        primary = row;
      }
    });
    if ((source.id || "") !== (primary.id || "")) {
      return "";
    }
    const live = activitySentence(lastActivity);
    if (live) {
      return live;
    }
    const running = ((lastJobs && lastJobs.queues) || []).filter(function (queue) {
      return queue && queue.state === "running" && (queue.pending || 0) > 0;
    });
    if (!running.length) {
      return "";
    }
    return running.map(function (queue) {
      return t("queueLeft", {
        label: I18N.queueLabel(queue.id, queue.label),
        n: Number(queue.pending || 0).toLocaleString(),
      });
    }).join(" · ");
  }

  function renderJobs(body) {
    lastJobs = body;
    if (!jobsStatus || !jobsQueues) {
      return;
    }
    const line = jobsLine(body);
    jobsStatus.textContent = line;
    const live = liveActivityLine();
    jobsStatus.dataset.state = body && body.paused ? "paused" : (live || (body && body.processing) ? "running" : "idle");
    jobsQueues.innerHTML = "";
    ((body && body.queues) || []).forEach(function (queue) {
      const li = document.createElement("li");
      li.dataset.id = queue.id;
      li.dataset.state = queue.state || "idle";
      const extra = queue.available ? (queue.state === "paused" ? " · " + t("paused") : "") : " · " + t("setupNeeded");
      const total = Number(queue.done || 0) + Number(queue.pending || 0);
      const percent = total > 0 ? Math.floor(100 * Number(queue.done || 0) / total) : null;
      const label = document.createElement("span");
      label.textContent = (percent == null
        ? I18N.queueLabel(queue.id, queue.label) + " · " + t("queueCounts", {
          done: queue.done || 0, pending: queue.pending || 0, error: queue.error || 0,
        })
        : I18N.queueLabel(queue.id, queue.label) + " · " + t("queueProgress", {
          percent: percent, done: queue.done || 0, pending: queue.pending || 0, error: queue.error || 0,
        })) + extra;
      li.appendChild(label);
      if (body && body.queuePause && (queue.pending > 0 || queue.state === "paused") && !body.paused) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "queue-pause";
        const held = queue.state === "paused";
        button.textContent = held ? t("resume") : t("pause");
        button.addEventListener("click", function () {
          postJobs(held ? "resume" : "pause", queue.id);
        });
        li.appendChild(button);
      }
      jobsQueues.appendChild(li);
    });
    if (jobsFolders) {
      jobsFolders.innerHTML = "";
      (lastSources || []).forEach(function (source) {
        const scan = source.scan || {};
        const stats = source.stats || {};
        const li = document.createElement("li");
        li.dataset.sourceId = source.id || "";
        li.dataset.state = scan.state || "idle";
        const bodyEl = document.createElement("div");
        bodyEl.className = "jobs-folder-body";
        const name = document.createElement("p");
        name.textContent = sourceFolderName(source);
        bodyEl.appendChild(name);
        const scanLine = document.createElement("p");
        const bits = [sourceScanLabel(scan)];
        const progress = scanProgressText(scan);
        if (progress) {
          bits.push(progress);
        }
        scanLine.textContent = bits.join(" · ");
        bodyEl.appendChild(scanLine);
        const countBits = [t("photosCount", { n: Number(stats.photos || 0) })];
        const videos = Number(stats.videos || 0);
        if (videos > 0) {
          countBits.push(t("videosCount", { n: videos }));
        }
        const counts = document.createElement("p");
        counts.textContent = countBits.join(" · ");
        bodyEl.appendChild(counts);
        const previews = document.createElement("p");
        previews.textContent = t("previewsDone", {
          done: Number(stats.renditionsDone || 0),
          queued: Number(stats.renditionsQueued || 0),
          error: Number(stats.renditionsError || 0),
        });
        bodyEl.appendChild(previews);
        const work = folderWorkLine(source, lastSources || []);
        if (work) {
          const workLine = document.createElement("p");
          workLine.textContent = work;
          bodyEl.appendChild(workLine);
        }
        const action = document.createElement("button");
        action.type = "button";
        const canResume = scan.state === "interrupted" || scan.state === "error";
        action.textContent = canResume ? t("resume") : t("checkFolder");
        action.disabled = !!scanning || scan.state === "running";
        action.addEventListener("click", function () {
          rescanSource(source.id);
        });
        li.appendChild(bodyEl);
        li.appendChild(action);
        jobsFolders.appendChild(li);
      });
    }
    if (jobsFolderHint) {
      jobsFolderHint.textContent = t("jobsFolderHint");
    }
    const pending = ((body && body.queues) || []).some(function (q) { return (q.pending || 0) > 0; });
    if (jobsPause) {
      jobsPause.disabled = !(body && body.processing);
    }
    if (jobsResume) {
      jobsResume.disabled = !!(body && body.processing);
      jobsResume.textContent = body && body.paused ? t("resume") : t("start");
      if (!pending && !(body && body.paused)) {
        jobsResume.textContent = t("start");
      }
    }
  }

  function loadActivity() {
    if (activityInFlight) {
      return activityInFlight;
    }
    activityInFlight = fetch("/api/activity").then(readJson).then(function (body) {
      lastActivity = body;
      activityReceivedAt = performance.now();
      if (lastJobs) {
        renderJobs(lastJobs);
      } else if (jobsStatus) {
        jobsStatus.textContent = liveActivityLine();
      }
      return body;
    }).catch(function () {
      return null;
    }).finally(function () {
      activityInFlight = null;
    });
    return activityInFlight;
  }

  function loadJobs() {
    if (jobsInFlight) {
      return jobsInFlight;
    }
    jobsInFlight = fetch("/api/jobs").then(readJson).then(function (body) {
      renderJobs(body);
      return body;
    }).catch(function () {
      return null;
    }).finally(function () {
      jobsInFlight = null;
    });
    return jobsInFlight;
  }

  function postJobs(action, queue) {
    const payload = { action: action };
    if (queue) {
      payload.queue = queue;
    }
    return fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(readJson).then(function (body) {
      renderJobs(body);
      return body;
    });
  }

  function refreshIdleSettings() {
    const before = JSON.stringify(settings);
    const generation = settingsWriteGeneration;
    return fetch("/api/settings").then(readJson).then(function (data) {
      if (settingsWritesPending || generation !== settingsWriteGeneration || JSON.stringify(settings) !== before) { return null; }
      applySettings(data);
      if (JSON.stringify(settings) !== before) {
        renderKey = "";
        return loadCatalog();
      }
      return null;
    });
  }

  function catalogNeedsStills() {
    if (lastJobs && lastJobs.queues) {
      for (let i = 0; i < lastJobs.queues.length; i += 1) {
        const queue = lastJobs.queues[i];
        if (queue && queue.id === "renditions" && (queue.pending || 0) > 0) {
          return true;
        }
      }
    }
    const catalogItems = items.slice();
    Object.keys(extraById).forEach(function (id) {
      catalogItems.push(extraById[id]);
    });
    for (let i = 0; i < catalogItems.length; i += 1) {
      const item = catalogItems[i];
      const slot = stillWhich(item);
      const status = ((item.renditions || {}).status || {})[slot];
      if (status !== "ready" && status !== "error" && status !== "not-applicable") {
        return true;
      }
    }
    return false;
  }

  let renditionStatusInFlight = null;
  let renditionStatusGen = 0;
  let renditionStatusOffset = 0;

  function visibleRenditionStatusIds() {
    const ids = [];
    const seen = Object.create(null);
    function add(id) {
      if (!id || seen[id]) {
        return;
      }
      seen[id] = true;
      ids.push(id);
    }
    const statusCells = stillNear.size ? stillNear : stillIntersecting;
    if (stillObserver && stillObserverReady && statusCells.size) {
      statusCells.forEach(function (cell) {
        if (cell.isConnected) {
          add(cell.dataset.id);
        }
      });
    } else {
      const cells = main.querySelectorAll(".cell");
      for (let i = 0; i < cells.length && ids.length < 40; i += 1) {
        add(cells[i].dataset.id);
      }
    }
    if (ids.length <= 80) {
      renditionStatusOffset = 0;
      return ids;
    }
    // Rotate through dense viewports instead of repeatedly checking only the
    // first 80. The endpoint caps each request at 80 IDs.
    const start = renditionStatusOffset % ids.length;
    const selected = ids.concat(ids).slice(start, start + 80);
    renditionStatusOffset = (start + 80) % ids.length;
    return selected;
  }

  function loadVisibleRenditionStatus() {
    if (renditionStatusInFlight) {
      return renditionStatusInFlight;
    }
    const ids = visibleRenditionStatusIds();
    if (!ids.length) {
      return Promise.resolve(null);
    }
    const gen = ++renditionStatusGen;
    renditionStatusInFlight = fetch("/api/rendition-status?ids=" + ids.join(",")).then(readJson).then(function (body) {
      if (gen !== renditionStatusGen) {
        return null;
      }
      let changed = false;
      (body && body.items || []).forEach(function (row) {
        if (!row || !row.id) {
          return;
        }
        const index = itemIndexById[row.id];
        const live = index != null ? items[index] : extraById[row.id];
        if (!live) {
          return;
        }
        const nextStatus = row.status && typeof row.status === "object" ? row.status : {};
        const before = JSON.stringify((live.renditions || {}).status || {});
        const after = JSON.stringify(nextStatus);
        if (before === after) {
          return;
        }
        if (!live.renditions) {
          live.renditions = {};
        }
        live.renditions.status = nextStatus;
        changed = true;
      });
      if (changed) {
        paintGridStills();
      }
      return body;
    }).finally(function () {
      renditionStatusInFlight = null;
    });
    return renditionStatusInFlight;
  }

  let catalogChromeInFlight = null;
  let initialSettingsLoaded = false;
  function refreshCatalogChrome() {
    // These records are global, not query results. Keep their own single flight
    // so a slow sidebar cannot delay the grid or be perpetually aborted by polls.
    loadJobs();
    loadPeople(false);
    loadTags(false);
    if (catalogChromeInFlight) { return catalogChromeInFlight; }
    const settingsBefore = JSON.stringify(settings);
    const generation = settingsWriteGeneration;
    catalogChromeInFlight = Promise.all([
      fetch("/api/sources").then(readJson).then(function (sources) {
        if (!Array.isArray(sources)) { return; }
        lastSources = sources;
        fillFolderSelect(sources);
        if (currentView === "settings") { renderSettingsSources(sources); }
        const status = sourcesStatus(sources);
        scanning = status.running;
        showStatus(sources.length ? status.text : "", !!sources.length);
        syncScanRetry(sources);
        if (lastJobs) {
          renderJobs(lastJobs);
        }
      }).catch(function () {}),
      fetch("/api/settings").then(readJson).then(function (data) {
        // A user edit after this request started takes precedence over its snapshot.
        if (settingsWritesPending || generation !== settingsWriteGeneration || JSON.stringify(settings) !== settingsBefore) { return; }
        const beforeQuery = queryString();
        const beforeLevel = settings.zoomLevel;
        applySettings(data);
        if (!initialSettingsLoaded && gridSizeRevision === 0) {
          gridSize = DEFAULT_SIZE[settings.zoomLevel] != null ? DEFAULT_SIZE[settings.zoomLevel] : 0;
          applyGridMetrics();
        }
        initialSettingsLoaded = true;
        if (queryString() !== beforeQuery) { loadCatalog(); }
        else if (settings.zoomLevel !== beforeLevel && catalogReady) {
          groups = arrangeBy === "dates" ? groupsFromItems(items, settings.zoomLevel) : groupsFromArrange(items, arrangeBy);
          render();
        }
      }).catch(function () {}),
    ]).finally(function () { catalogChromeInFlight = null; });
    return catalogChromeInFlight;
  }

  function showCatalogLoading() {
    if (!main.querySelector(".cell") && !main.querySelector("#grid-loading")) {
      main.replaceChildren();
      const loading = document.createElement("p");
      loading.id = "grid-loading";
      loading.textContent = hasActiveFilter() ? t("filteringLibrary") : t("loadingPictures");
      main.appendChild(loading);
    }
    main.setAttribute("aria-busy", "true");
  }

  function releaseGrid() {
    stopHover();
    stillSuspended = true;
    stillQueue.length = 0;
    stillTargets = new Set();
    stillJobs.forEach(cancelStill);
    main.querySelectorAll(".cell").forEach(rememberPaintedCell);
    main.replaceChildren();
    main.scrollTop = 0;
    items = [];
    itemIndexById = Object.create(null);
    groups = [];
    resetStreamGroups();
    virtualActiveCache = false;
    virtualRecountAt = 0;
    virtualKey = "";
    virtualQuick = "";
    virtualIndex = null;
    metricsCache = null;
    extraById = Object.create(null);
    togetherByPerson = Object.create(null);
    catalogReady = false;
    catalogLoading = true;
    catalogFailure = false;
    showDisconnected(false);
    selectedIds = [];
    selectedId = null;
    lastClickedId = null;
    renderKey = "";
    syncViewerIndex();
    syncNavChrome();
    showCatalogLoading();
  }

  function clearCatalogForQuery() {
    if (catalogRequest) { catalogRequest.controller.abort(); }
    filterWait = false;
    queryResetPending = true;
    releaseGrid();
  }

  function streamSectionKey(group) {
    return "group:" + arrangeBy + ":" + (group.id || ("key:" + group.key));
  }

  function streamLayout() {
    const sections = new Map();
    Array.prototype.forEach.call(main.children, function (section) {
      let key = section.dataset.streamSection;
      if (!key && section.id === "favorites") { key = "favorites"; }
      else if (!key && section.id === "photos-together") { key = "together"; }
      else if (!key && section.dataset.personId) { key = "solo:" + section.dataset.personId; }
      else if (!key && section.classList.contains("group") && section.dataset.key != null) {
        key = streamSectionKey({ id: section.dataset.id, key: section.dataset.key });
      }
      if (key) { sections.set(key, section); }
    });
    return { sections: sections, cells: collectCells(), wall: main.querySelector(".wall-list") };
  }

  function ensureStreamSection(layout, key, group, request) {
    let section = layout.sections.get(key);
    const mosaic = !flatWall() && groupDates && (settings.zoomLevel === "years" || settings.zoomLevel === "months");
    if (!section) {
      section = document.createElement("section");
      section.dataset.streamSection = key;
      const heading = document.createElement("h2");
      heading.className = "group-key";
      const list = document.createElement("div");
      list.className = mosaic ? "mosaic" : "item-list";
      section.className = "group";
      let toggle = heading;
      let open = true;
      if (key === "favorites" || key === "together" || key.indexOf("solo:") === 0) {
        toggle = document.createElement("button");
        toggle.type = "button";
        heading.appendChild(toggle);
        if (key === "favorites") {
          section.id = "favorites";
          section.classList.add("favorites");
          toggle.id = "favorites-toggle";
          open = favoritesOpen;
        } else if (key === "together") {
          section.id = "photos-together";
          section.classList.add("photos-together");
          toggle.id = "photos-together-toggle";
          open = togetherOpen;
        } else {
          const id = key.slice(5);
          section.id = "photos-person-" + id;
          section.dataset.personId = id;
          section.classList.add("photos-person");
          toggle.className = "photos-person-toggle";
          open = togetherSolosOpen[id] !== false;
        }
      } else {
        section.dataset.key = group.key;
        if (group.id) { section.dataset.id = group.id; }
        open = !collapsedGroups[arrangeBy + ":" + (group.id || group.key)];
        heading.setAttribute("role", "button");
        heading.tabIndex = 0;
        heading.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); heading.click(); }
        });
      }
      section.classList.toggle("collapsed", !open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        const next = section.classList.contains("collapsed");
        section.classList.toggle("collapsed", !next);
        toggle.setAttribute("aria-expanded", next ? "true" : "false");
        if (key === "favorites") { favoritesOpen = next; }
        else if (key === "together") { togetherOpen = next; }
        else if (key.indexOf("solo:") === 0) { togetherSolosOpen[key.slice(5)] = next; }
        else { collapsedGroups[arrangeBy + ":" + (group.id || group.key)] = !next; }
        scheduleGridStills();
      });
      section.appendChild(heading);
      section.appendChild(list);
      layout.sections.set(key, section);
    }
    const label = section.querySelector(".group-key button") || section.querySelector(".group-key");
    if (key === "favorites") { label.textContent = t("favorites"); }
    else if (key === "together") { label.textContent = t("photosTogether", { n: items.length }); }
    else if (key.indexOf("solo:") === 0) {
      const id = key.slice(5);
      const person = peopleCatalog.find(function (row) { return row.id === id; }) || { id: id };
      label.textContent = t("photosOfPerson", { name: personDisplayName(person), n: (togetherByPerson[id] || []).length });
    } else {
      section.dataset.key = group.key;
      label.textContent = displayGroupKey(group);
    }
    if (!section.isConnected) {
      if (key === "favorites") { main.insertBefore(section, main.firstChild); }
      else if (key === "together") {
        const favorite = layout.sections.get("favorites");
        main.insertBefore(section, favorite && favorite.isConnected ? favorite.nextSibling : main.firstChild);
      } else if (key.indexOf("solo:") === 0) { main.appendChild(section); }
      else {
        const solo = Array.prototype.find.call(main.children, function (child) { return !!child.dataset.personId; });
        main.insertBefore(section, solo || null);
      }
    }
    if (key.indexOf("solo:") === 0) {
      const index = request.people.indexOf(key.slice(5));
      const before = Array.prototype.find.call(main.children, function (child) {
        return child !== section && child.dataset.personId && request.people.indexOf(child.dataset.personId) > index;
      });
      if (before) { main.insertBefore(section, before); }
    }
    if (key.indexOf("group:") === 0 && arrangeBy !== "dates") {
      const normals = Array.prototype.filter.call(main.children, function (child) {
        return child !== section && child.classList.contains("group") && child.dataset.key != null;
      });
      const before = normals.find(function (other) {
        const left = group.id ? 0 : 1;
        const right = other.dataset.id ? 0 : 1;
        return left < right || (left === right && (groupTextCompare(group.key, other.dataset.key) || groupTextCompare(group.id, other.dataset.id, true)) < 0);
      });
      const solo = Array.prototype.find.call(main.children, function (child) { return !!child.dataset.personId; });
      if (before) { main.insertBefore(section, before); }
      else { main.insertBefore(section, solo || null); }
    }
    return section.querySelector(".item-list, .mosaic");
  }

  function placeStreamCell(layout, request, item, slot, list) {
    const key = slot + ":" + item.id;
    if (isStackHidden(item)) {
      if (layout.cells[key] && layout.cells[key].isConnected) { rememberPaintedCell(layout.cells[key]); }
      return;
    }
    const cell = takeCell(layout.cells, item.id, slot);
    layout.cells[key] = cell;
    cell.classList.toggle("selected", selectedIds.indexOf(item.id) >= 0);
    const ranks = slot.indexOf("solo-") === 0 ? request.soloRanks.get(slot.slice(5)) : request.ranks;
    const rank = ranks.get(item.id);
    if (rank != null) {
      cell.dataset.streamRank = String(rank);
    }
    const before = request.background ? Array.prototype.find.call(list.children, function (node) {
      return node !== cell && (ranks.get(node.dataset.id) == null || ranks.get(node.dataset.id) > rank);
    }) : null;
    if (!request.background || before !== cell.nextSibling || cell.parentNode !== list) {
      list.insertBefore(cell, before || null);
    }
    const loading = main.querySelector("#grid-loading");
    if (loading) { loading.remove(); }
  }

  function appendStreamRows(request, rows, soloId) {
    if (!request.current()) { return; }
    if (request.deferClear) {
      request.deferClear = false;
      filterWait = false;
      releaseGrid();
      request.layout = null;
      request.layoutRevision = -1;
    }
    if (!request.layout || request.layoutRevision !== gridRenderRevision) {
      request.layout = streamLayout();
      request.layoutRevision = gridRenderRevision;
    }
    const layout = request.layout;
    rows.forEach(function (item) {
      if (soloId) {
        if (itemIndexById[item.id] != null) { return; }
        if (!request.soloRanks.has(soloId)) { request.soloRanks.set(soloId, new Map()); }
        const ranks = request.soloRanks.get(soloId);
        ranks.set(item.id, ranks.size);
        extraById[item.id] = item;
        const list = togetherByPerson[soloId] || (togetherByPerson[soloId] = []);
        const index = list.findIndex(function (row) { return row.id === item.id; });
        if (index < 0) { list.push(item); } else { list[index] = item; }
        const target = ensureStreamSection(layout, "solo:" + soloId, null, request);
        placeStreamCell(layout, request, item, "solo-" + soloId, target);
        return;
      }
      request.records.set(item.id, item);
      request.ranks.set(item.id, request.order.length);
      request.order.push(item.id);
      const index = itemIndexById[item.id];
      if (index == null) {
        itemIndexById[item.id] = items.length;
        items.push(item);
        addStreamGroupItem(item);
      } else {
        items[index] = item;
        streamGroupsTrusted = false;
      }
      if (item.favorite) {
        placeStreamCell(layout, request, item, "fav", ensureStreamSection(layout, "favorites", null, request));
      } else if (layout.cells["fav:" + item.id] && layout.cells["fav:" + item.id].isConnected) {
        rememberPaintedCell(layout.cells["fav:" + item.id]);
      }
      if (request.people.length >= 2) {
        main.dataset.together = String(items.length);
        placeStreamCell(layout, request, item, "together", ensureStreamSection(layout, "together", null, request));
      } else { delete main.dataset.together; }
      refreshVirtualActive();
      if (virtualActiveCache) {
        return;
      }
      let list;
      if (flatWall()) {
        list = layout.wall;
        if (!list) {
          list = document.createElement("div");
          list.className = "item-list wall-list";
          main.appendChild(list);
          layout.wall = list;
        }
      } else {
        const group = arrangeBy === "dates" ? groupsFromItems([item], settings.zoomLevel)[0] : groupsFromArrange([item], arrangeBy)[0];
        list = ensureStreamSection(layout, streamSectionKey(group), group, request);
      }
      placeStreamCell(layout, request, item, "grid", list);
    });
    if (virtualActiveCache && streamGroupsTrusted && streamGroupState) {
      publishStreamGroups();
    } else {
      groups = arrangeBy === "dates" ? groupsFromItems(items, settings.zoomLevel) : groupsFromArrange(items, arrangeBy);
    }
    stillSuspended = false;
    renderKey = "";
    applyGridMetrics();
    syncSelectionChrome();
    syncViewerIndex();
    syncNavChrome();
    if (virtualActiveCache) {
      scheduleVirtualGrid();
    }
    if (!virtualActiveCache || !document.querySelector("#virtual-grid .virtual-chunk")) {
      paintGridStills();
    }
  }

  async function readItemStream(url, request, commit) {
    const response = await fetch(url, { signal: request.controller.signal });
    if (!response.ok) { await readJson(response); }
    if (!response.body || !response.body.getReader || (response.headers.get("Content-Type") || "").indexOf("application/x-ndjson") < 0) {
      throw new Error("stream-unavailable");
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let buffer = "";
    let started = false;
    let done = false;
    let count = 0;
    let painted = false;
    let pending = [];
    const ids = new Set();
    async function flush() {
      if (!pending.length) { return; }
      const rows = pending;
      pending = [];
      await new Promise(function (resolve) {
        window.requestAnimationFrame(function () {
          if (request.current()) { commit(rows); }
          // Let clicks, scrolling, and thumbnail loads run before the next records.
          window.setTimeout(resolve, 0);
        });
      });
      painted = true;
    }
    async function line(text) {
      if (!text.trim()) { return; }
      if (!request.current()) { throw new DOMException("Superseded", "AbortError"); }
      const frame = JSON.parse(text);
      if (done || !frame || !frame.type) { throw new Error("invalid-stream"); }
      if (frame.type === "start" && !started) { started = true; return; }
      if (!started) { throw new Error("missing-stream-start"); }
      if (frame.type === "error") { throw new Error(frame.error || "stream-error"); }
      if (frame.type === "item" && frame.item && typeof frame.item.id === "string" && !ids.has(frame.item.id)) {
        ids.add(frame.item.id);
        pending.push(frame.item);
        count += 1;
        if (!painted || pending.length >= 24) { await flush(); }
      } else if (frame.type === "done" && frame.count === count) {
        await flush();
        done = true;
      } else { throw new Error("invalid-stream"); }
    }
    try {
      while (true) {
        const chunk = await reader.read();
        buffer += decoder.decode(chunk.value || new Uint8Array(), { stream: !chunk.done });
        let start = 0;
        let newline = buffer.indexOf("\n", start);
        while (newline >= 0) {
          const text = buffer.slice(start, newline);
          start = newline + 1;
          newline = buffer.indexOf("\n", start);
          await line(text);
        }
        if (start) { buffer = buffer.slice(start); }
        await flush();
        if (chunk.done) { break; }
      }
      if (buffer.trim()) { await line(buffer); }
      if (!started || !done) { throw new Error("incomplete-stream"); }
      return ids;
    } finally {
      await reader.cancel().catch(function () {});
      reader.releaseLock();
    }
  }

  let baseCatalog = null;
  const BIT_PICK = 1;
  const BIT_REJECT = 2;
  const BIT_BLURRY = 4;
  const BIT_THUMB = 8;
  const BIT_POSTER = 16;
  const BIT_STACK_HIDDEN = 32;
  const BIT_LIVE = 64;
  const BIT_BURST = 128;
  const BIT_RECENT = 256;
  const UNNAMED_LABELS = { unnamed: 1, "未命名": 1, unknown: 1, "未知": 1 };
  const NO_PLACE_LABELS = { "no place": 1, "无地点": 1, "no location": 1, "无位置": 1 };
  const UNTAGGED_LABELS = { untagged: 1, "无标签": 1 };

  function wideLibraryQuery() {
    return !filter.q && !filter.scope && !filter.person && !filter.place && !filter.thing
      && !filter.kind && !filter.favorite && !filter.source && !filter.recent
      && !filter.minStars && !filter.pick && !filter.flag && !filter.hasPeople;
  }

  function rememberBaseCatalog() {
    if (!catalogMaster && !wideLibraryQuery()) {
      return;
    }
    const source = catalogMaster || items;
    const knowsEntities = source.some(function (item) {
      return item.entities && (Array.isArray(item.entities.people) || Array.isArray(item.entities.places) || Array.isArray(item.entities.things));
    });
    libraryCache = {
      sort: settings.sort,
      dir: settings.dir,
      hideRejects: filter.hideRejects,
      knowsEntities: knowsEntities,
      items: (catalogMaster || items).slice(),
    };
    baseCatalog = libraryCache;
  }

  function normQuery(value) {
    return String(value || "").normalize("NFC").trim().toLowerCase();
  }

  function hydrateCatalogRow(row, sources, places, people, things) {
    const id = row[0];
    const kind = row[1];
    const fav = !!row[2];
    let capturedAt = "";
    if (typeof row[3] === "number" && row[3] > 0) {
      capturedAt = new Date(row[3]).toISOString().replace(/\.\d{3}Z$/, "Z");
    } else if (typeof row[3] === "string" && row[3]) {
      capturedAt = row[3];
    }
    const filename = row[4] || "";
    const sizeBytes = typeof row[5] === "number" ? row[5] : 0;
    const sourceIndex = row[6];
    const placeIndex = row[7];
    const peopleIndexes = row[8];
    const thingIndexes = row[9];
    const stars = typeof row[10] === "number" ? row[10] : 0;
    const bits = typeof row[11] === "number" ? row[11] : 0;
    const stackCount = typeof row[12] === "number" ? row[12] : 0;
    const thumbV = row[13];
    const said = typeof row[14] === "string" ? row[14] : "";
    const durationMs = typeof row[15] === "number" ? row[15] : 0;
    const width = typeof row[16] === "number" ? row[16] : 0;
    const height = typeof row[17] === "number" ? row[17] : 0;
    const item = {
      id: id,
      filename: filename,
      kind: kind,
      favorite: fav,
      capturedAt: capturedAt,
      recent: !!(bits & BIT_RECENT),
      locations: [],
      entities: { people: [], things: [] },
      rating: {
        stars: stars,
        pick: !!(bits & BIT_PICK),
        reject: !!(bits & BIT_REJECT),
        flags: (bits & BIT_BLURRY) ? ["blurry"] : [],
      },
      renditions: {
        status: {
          thumb: (bits & BIT_THUMB) ? "ready" : "queued",
          poster: (bits & BIT_POSTER) ? "ready" : "queued",
        },
      },
      said: said,
      thumbV: thumbV,
    };
    if (placeIndex != null && placeIndex >= 0 && places[placeIndex]) {
      const place = places[placeIndex];
      item.placeId = place.id;
      item.entities.places = [{ id: place.id, name: place.name || "" }];
    }
    if (sourceIndex != null && sourceIndex >= 0 && sources[sourceIndex] != null && sources[sourceIndex] !== "") {
      item.locations.push({ sourceId: sources[sourceIndex], sizeBytes: sizeBytes });
    } else if (sizeBytes) {
      item.locations.push({ sizeBytes: sizeBytes });
    }
    (Array.isArray(peopleIndexes) ? peopleIndexes : []).forEach(function (idx) {
      if (idx != null && idx >= 0 && people[idx]) {
        item.entities.people.push({ id: people[idx].id, name: people[idx].name || "" });
      }
    });
    (Array.isArray(thingIndexes) ? thingIndexes : []).forEach(function (idx) {
      if (idx != null && idx >= 0 && things[idx]) {
        item.entities.things.push({ id: things[idx].id, name: things[idx].name || "" });
      }
    });
    if ((bits & (BIT_LIVE | BIT_BURST | BIT_STACK_HIDDEN)) || stackCount > 1) {
      item.stack = {
        kind: (bits & BIT_LIVE) ? "live" : ((bits & BIT_BURST) ? "burst" : ""),
        count: stackCount > 0 ? stackCount : 1,
        representative: !(bits & BIT_STACK_HIDDEN),
      };
    }
    const meta = {};
    if (width) { meta.width = width; }
    if (height) { meta.height = height; }
    if (durationMs) { meta.durationSec = durationMs / 1000; }
    if (meta.width || meta.height || meta.durationSec) {
      item.metadata = meta;
    }
    return item;
  }

  function applyCatalogIndex(body) {
    if (!body || !Array.isArray(body.items)) {
      throw new Error("catalog-index");
    }
    const sources = Array.isArray(body.sources) ? body.sources : [];
    const places = Array.isArray(body.places) ? body.places : [];
    const people = Array.isArray(body.people) ? body.people : [];
    const things = Array.isArray(body.things) ? body.things : [];
    catalogIndexV = body.v != null ? body.v : catalogIndexV;
    catalogIndexSources = sources;
    catalogIndexPlaces = places;
    catalogIndexPeople = people;
    catalogIndexThings = things;
    if (Array.isArray(body.recent)) {
      catalogRecentIds = new Set(body.recent);
    }
    catalogMaster = body.items.map(function (row) {
      return hydrateCatalogRow(row, sources, places, people, things);
    });
    rememberBaseCatalog();
    return catalogMaster;
  }

  function ensureCatalogIndex() {
    if (catalogMaster) {
      return Promise.resolve(catalogMaster);
    }
    if (catalogIndexPromise) {
      return catalogIndexPromise;
    }
    catalogIndexPromise = fetch("/api/catalog/index").then(readJson).then(function (body) {
      applyCatalogIndex(body);
      return catalogMaster;
    }).catch(function (err) {
      catalogIndexPromise = null;
      throw err;
    });
    return catalogIndexPromise;
  }

  function itemSizeBytes(item) {
    const locs = item.locations || [];
    let i;
    for (i = 0; i < locs.length; i += 1) {
      if (locs[i] && locs[i].current === true && typeof locs[i].sizeBytes === "number") {
        return locs[i].sizeBytes;
      }
    }
    for (i = 0; i < locs.length; i += 1) {
      if (locs[i] && typeof locs[i].sizeBytes === "number") {
        return locs[i].sizeBytes;
      }
    }
    return 0;
  }

  function itemPlaceRecord(item) {
    const places = (item.entities && item.entities.places) || [];
    return places[0] || null;
  }

  function locationCategory(item) {
    const place = itemPlaceRecord(item);
    if (place && place.name) { return 0; }
    if (place && (place.latitude != null || place.longitude != null)) { return 1; }
    const meta = item.metadata || {};
    if (meta.latitude != null || meta.longitude != null) { return 1; }
    return 2;
  }

  function locationLabelKey(item) {
    const place = itemPlaceRecord(item);
    if (place && place.name) {
      return [String(place.name), 0, 0];
    }
    if (place && place.latitude != null && place.longitude != null) {
      return ["", Number(place.latitude) || 0, Number(place.longitude) || 0];
    }
    const meta = item.metadata || {};
    if (meta.latitude != null && meta.longitude != null) {
      return ["", Number(meta.latitude) || 0, Number(meta.longitude) || 0];
    }
    return ["", 0, 0];
  }

  function compareTuples(a, b) {
    const n = Math.max(a.length, b.length);
    let i;
    for (i = 0; i < n; i += 1) {
      const left = a[i];
      const right = b[i];
      if (left < right) { return -1; }
      if (left > right) { return 1; }
    }
    return 0;
  }

  function sortLocalItems(list) {
    const sort = settings.sort || "date";
    const reverse = (settings.dir || "desc") === "desc";
    const copy = list.slice();
    if (sort === "location") {
      copy.sort(function (a, b) {
        return compareTuples(
          [a.capturedAt || "", a.id],
          [b.capturedAt || "", b.id]
        );
      });
      if (reverse) { copy.reverse(); }
      copy.sort(function (a, b) {
        const cmp = compareTuples(locationLabelKey(a), locationLabelKey(b));
        return reverse ? -cmp : cmp;
      });
      copy.sort(function (a, b) {
        return locationCategory(a) - locationCategory(b);
      });
      return copy;
    }
    copy.sort(function (a, b) {
      let keyA;
      let keyB;
      if (sort === "name") {
        keyA = [a.filename || "", a.capturedAt || "", a.id];
        keyB = [b.filename || "", b.capturedAt || "", b.id];
      } else if (sort === "size") {
        keyA = [itemSizeBytes(a), a.capturedAt || "", a.id];
        keyB = [itemSizeBytes(b), b.capturedAt || "", b.id];
      } else if (sort === "rating") {
        const ra = itemRating(a);
        const rb = itemRating(b);
        keyA = [
          typeof ra.stars === "number" ? ra.stars : 0,
          ra.pick === true ? 1 : 0,
          typeof ra.suggested === "number" ? ra.suggested : 0,
          a.capturedAt || "",
          a.id,
        ];
        keyB = [
          typeof rb.stars === "number" ? rb.stars : 0,
          rb.pick === true ? 1 : 0,
          typeof rb.suggested === "number" ? rb.suggested : 0,
          b.capturedAt || "",
          b.id,
        ];
      } else {
        keyA = [a.capturedAt || "", a.id];
        keyB = [b.capturedAt || "", b.id];
      }
      const cmp = compareTuples(keyA, keyB);
      return reverse ? -cmp : cmp;
    });
    return copy;
  }

  function dateQueryMatch(captured, needle) {
    if (!captured || !needle) { return false; }
    const calendar = normQuery(String(captured).slice(0, 10));
    if (needle.length === 4 && /^\d{4}$/.test(needle)) {
      return calendar.indexOf(needle) === 0;
    }
    if (needle.length === 7 && needle.charAt(4) === "-") {
      return calendar.indexOf(needle) === 0;
    }
    if (needle.length === 10 && needle.charAt(4) === "-" && needle.charAt(7) === "-") {
      return calendar === needle || calendar.indexOf(needle) === 0;
    }
    return false;
  }

  function labelQueryMatch(item, needle) {
    if (UNNAMED_LABELS[needle]) {
      const people = (item.entities && item.entities.people) || [];
      return people.some(function (rec) { return rec && !rec.name; });
    }
    if (NO_PLACE_LABELS[needle]) {
      const places = (item.entities && item.entities.places) || [];
      return !places.length;
    }
    if (UNTAGGED_LABELS[needle]) {
      const things = (item.entities && item.entities.things) || [];
      return !things.length;
    }
    return false;
  }

  function saidQueryMatch(item, rawQ, needle) {
    const said = item.said;
    if (typeof said === "string" && said && needle && normQuery(said).indexOf(needle) >= 0) {
      return { text: said.length > 80 ? said.slice(0, 80) : said, field: "said" };
    }
    const rec = item.transcript;
    if (!rec || typeof rec !== "object" || rec.status !== "ready") {
      return null;
    }
    let i;
    const words = rec.words || [];
    for (i = 0; i < words.length; i += 1) {
      const token = words[i] && words[i].word;
      if (typeof token === "string" && token && normQuery(token).indexOf(needle) >= 0) {
        const start = words[i].start;
        return {
          start: typeof start === "number" ? start : 0,
          text: token.trim(),
          field: "transcript",
        };
      }
    }
    const segments = rec.segments || [];
    for (i = 0; i < segments.length; i += 1) {
      const text = segments[i] && segments[i].text;
      if (typeof text === "string" && text && normQuery(text).indexOf(needle) >= 0) {
        const start = segments[i].start;
        return {
          start: typeof start === "number" ? start : 0,
          text: text.trim(),
          field: "transcript",
        };
      }
    }
    if (typeof rec.summary === "string" && rec.summary && normQuery(rec.summary).indexOf(needle) >= 0) {
      return { text: rec.summary.trim(), field: "summary" };
    }
    const keywords = rec.keywords || [];
    for (i = 0; i < keywords.length; i += 1) {
      if (typeof keywords[i] === "string" && keywords[i] && normQuery(keywords[i]).indexOf(needle) >= 0) {
        return { text: keywords[i], field: "keyword" };
      }
    }
    if (typeof rec.text === "string" && rec.text && normQuery(rec.text).indexOf(needle) >= 0) {
      const snippet = rec.text.trim();
      return { text: snippet.length > 80 ? snippet.slice(0, 80) : snippet, field: "transcript" };
    }
    return null;
  }

  function itemMatchesSearch(item, markSaid) {
    const raw = filter.q;
    if (raw == null || raw === "") {
      if (item.saidInVideo) { delete item.saidInVideo; }
      return true;
    }
    if (typeof raw !== "string") {
      return false;
    }
    const needle = normQuery(raw);
    const scope = filter.scope || null;
    let matched = false;
    let saidHit = null;
    const people = (item.entities && item.entities.people) || [];
    const places = (item.entities && item.entities.places) || [];
    const things = (item.entities && item.entities.things) || [];
    if (!scope || scope === "people") {
      people.forEach(function (rec) {
        const name = rec && rec.name;
        if (typeof name === "string" && name && normQuery(name).indexOf(needle) >= 0) {
          matched = true;
        }
      });
      if (UNNAMED_LABELS[needle] && people.some(function (rec) { return rec && !rec.name; })) {
        matched = true;
      }
    }
    if (!scope || scope === "places") {
      places.forEach(function (rec) {
        const name = rec && rec.name;
        if (typeof name === "string" && name && normQuery(name).indexOf(needle) >= 0) {
          matched = true;
        }
      });
    }
    if (!scope || scope === "things") {
      things.forEach(function (rec) {
        const name = rec && rec.name;
        if (typeof name === "string" && name && normQuery(name).indexOf(needle) >= 0) {
          matched = true;
        }
        (rec && rec.aliases || []).forEach(function (alias) {
          if (typeof alias === "string" && alias && normQuery(alias).indexOf(needle) >= 0) {
            matched = true;
          }
        });
      });
    }
    if (!scope) {
      if (normQuery(item.filename || "").indexOf(needle) >= 0) {
        matched = true;
      }
      if (dateQueryMatch(item.capturedAt || "", needle)) {
        matched = true;
      }
      if (labelQueryMatch(item, needle)) {
        matched = true;
      }
      saidHit = saidQueryMatch(item, raw, needle);
      if (saidHit) {
        matched = true;
      }
    }
    if (markSaid) {
      if (saidHit) {
        item.saidInVideo = saidHit;
      } else if (item.saidInVideo) {
        delete item.saidInVideo;
      }
    }
    return matched;
  }

  function matchesActiveFilter(item) {
    if (filter.recent === "1") {
      if (item.recent !== true) {
        return false;
      }
    }
    if (filter.kind) {
      const kinds = filter.kind.split(",").map(function (part) { return part.trim(); }).filter(Boolean);
      if (kinds.indexOf(item.kind) < 0) {
        return false;
      }
    }
    if (filter.favorite === "1" && item.favorite !== true) {
      return false;
    }
    if (filter.hasPeople === "1" && !((item.entities && item.entities.people) || []).length) {
      return false;
    }
    if (filter.source) {
      const locs = item.locations || [];
      if (!locs.some(function (loc) { return loc && loc.sourceId === filter.source; })) {
        return false;
      }
    }
    if (filter.minStars) {
      const stars = Number(itemRating(item).stars);
      if (!(stars >= Number(filter.minStars))) {
        return false;
      }
    }
    if (filter.pick === "1" && itemRating(item).pick !== true) {
      return false;
    }
    if (filter.hideRejects === "1" && itemRating(item).reject === true) {
      return false;
    }
    if (filter.flag && (itemRating(item).flags || []).indexOf(filter.flag) < 0) {
      return false;
    }
    if (filter.person) {
      const wanted = filter.person.split(",").filter(Boolean);
      const ids = ((item.entities && item.entities.people) || []).map(function (person) { return person.id; });
      if (!wanted.every(function (id) { return ids.indexOf(id) !== -1; })) {
        return false;
      }
    }
    if (filter.place) {
      const wanted = filter.place.split(",").filter(Boolean);
      const ids = ((item.entities && item.entities.places) || []).map(function (place) { return place.id; });
      if (item.placeId) {
        ids.push(item.placeId);
      }
      if (!wanted.some(function (id) { return ids.indexOf(id) !== -1; })) {
        return false;
      }
    }
    if (filter.thing) {
      const wanted = filter.thing.split(",").filter(Boolean);
      const ids = ((item.entities && item.entities.things) || []).map(function (thing) { return thing.id; });
      if (!wanted.every(function (id) { return ids.indexOf(id) !== -1; })) {
        return false;
      }
    }
    return true;
  }

  function localFilteredItems() {
    if (!catalogMaster) {
      return null;
    }
    const matched = [];
    catalogMaster.forEach(function (item) {
      if (!matchesActiveFilter(item)) {
        if (item.saidInVideo) { delete item.saidInVideo; }
        return;
      }
      if (!itemMatchesSearch(item, true)) {
        return;
      }
      matched.push(item);
    });
    return sortLocalItems(matched);
  }

  function localPersonItems() {
    return localFilteredItems();
  }

  function buildTogetherFromMaster(mainItems) {
    togetherByPerson = Object.create(null);
    extraById = Object.create(null);
    const people = selectedPeople();
    if (people.length < 2 || !catalogMaster) {
      return;
    }
    const inMain = Object.create(null);
    mainItems.forEach(function (item) { inMain[item.id] = true; });
    const savedPerson = filter.person;
    people.forEach(function (personId) {
      filter.person = personId;
      const list = [];
      catalogMaster.forEach(function (item) {
        if (inMain[item.id]) { return; }
        if (!matchesActiveFilter(item)) { return; }
        if (!itemMatchesSearch(item, false)) { return; }
        list.push(item);
        extraById[item.id] = item;
      });
      togetherByPerson[personId] = sortLocalItems(list);
    });
    filter.person = savedPerson;
  }

  function showLocalCatalog(nextItems) {
    if (catalogRequest) {
      catalogRequest.controller.abort();
      catalogRequest = null;
    }
    catalogInFlight = null;
    items = nextItems;
    itemIndexById = Object.create(null);
    items.forEach(function (item, index) { itemIndexById[item.id] = index; });
    groups = arrangeBy === "dates" ? groupsFromItems(items, settings.zoomLevel) : groupsFromArrange(items, arrangeBy);
    buildTogetherFromMaster(nextItems);
    catalogReady = true;
    catalogLoading = false;
    filterWait = false;
    catalogFailure = false;
    stillSuspended = false;
    queryResetPending = false;
    main.setAttribute("aria-busy", "false");
    main.dataset.catalogState = "done";
    showDisconnected(false);
    renderKey = "";
    virtualKey = "";
    if (!items.length && leftoverCount() === 0) {
      render();
      pruneSelection();
      syncSelectionChrome();
      syncNavChrome();
      syncGridLoadStatus();
      return;
    }
    applyGridMetrics();
    const previousAnchor = main.style.overflowAnchor;
    main.style.overflowAnchor = "none";
    const existing = collectCells();
    const mosaic = !flatWall() && groupDates && (settings.zoomLevel === "years" || settings.zoomLevel === "months");
    main.querySelectorAll("#favorites, #photos-together, .photos-person").forEach(function (node) {
      node.querySelectorAll(".cell").forEach(function (cell) {
        const key = (cell.dataset.slot || "grid") + ":" + cell.dataset.id;
        if (!existing[key]) {
          existing[key] = cell;
        }
      });
      node.remove();
    });
    let host = document.getElementById("virtual-grid");
    if (!host || !host.isConnected) {
      main.querySelectorAll(".cell").forEach(rememberPaintedCell);
      main.replaceChildren();
      host = makeVirtualHost();
      main.appendChild(host);
    }
    const fav = makeFavoritesSection(existing, mosaic);
    if (fav) {
      main.insertBefore(fav, host);
    }
    const together = makeTogetherSection(existing, mosaic);
    if (together) {
      main.insertBefore(together, host);
    }
    makePersonSoloSections(existing, mosaic).forEach(function (section) {
      main.appendChild(section);
    });
    if (!virtualActiveCache) {
      refreshVirtualActive();
    }
    main.scrollTop = 0;
    if (virtualActiveCache) {
      mountVirtualGrid();
    } else {
      pinGridTop = true;
      render();
      pinGridTop = false;
    }
    main.style.overflowAnchor = previousAnchor;
    pruneSelection();
    syncSelectionChrome();
    syncNavChrome();
    syncGridLoadStatus();
    paintGridStills();
  }

  function applyLocalCatalog() {
    const local = localFilteredItems();
    if (local === null) {
      return false;
    }
    showLocalCatalog(local);
    if (filter.person || filter.place || filter.thing) {
      refreshInspectorFromItems();
    }
    return true;
  }

  function loadCatalog(options) {
    if (catalogMaster) {
      applyLocalCatalog();
      return Promise.resolve();
    }
    if (!items.length) {
      catalogLoading = true;
      main.setAttribute("aria-busy", "true");
      main.dataset.catalogState = "loading";
      showCatalogLoading();
    }
    return ensureCatalogIndex().then(function () {
      applyLocalCatalog();
      refreshCatalogChrome();
    }).catch(function () {
      return loadCatalogFromStream(options);
    });
  }

  function loadCatalogFromStream(options) {
    const local = !(options && options.background) ? localFilteredItems() : null;
    if (local !== null) {
      showLocalCatalog(local);
      return Promise.resolve();
    }
    const qs = queryString();
    if (catalogInFlight && catalogRequest && catalogRequest.qs === qs && !queryResetPending) {
      catalogQueued = true;
      return catalogInFlight;
    }
    const previous = catalogRequest;
    const background = !queryResetPending && catalogReady && previous && previous.qs === qs;
    let deferClear = false;
    if (!background && !queryResetPending) {
      if (items.length) {
        deferClear = true;
        filterWait = true;
        syncGridLoadStatus();
      } else {
        clearCatalogForQuery();
      }
    }
    const request = {
      qs: qs, controller: new AbortController(), successor: null, promise: null,
      people: selectedPeople(), records: new Map(), order: [], ranks: new Map(), soloRanks: new Map(), background: background,
      deferClear: deferClear,
    };
    queryResetPending = false;
    catalogRequest = request;
    catalogQueued = false;
    catalogLoading = true;
    main.setAttribute("aria-busy", "true");
    main.dataset.catalogState = "loading";
    request.current = function () { return catalogRequest === request && queryString() === qs && !queryResetPending; };
    if (previous) {
      previous.successor = request;
      previous.controller.abort();
    }
    function rebuildIndex() {
      itemIndexById = Object.create(null);
      items.forEach(function (item, index) { itemIndexById[item.id] = index; });
      groups = arrangeBy === "dates" ? groupsFromItems(items, settings.zoomLevel) : groupsFromArrange(items, arrangeBy);
    }
    function removeMissing(ids, slot) {
      main.querySelectorAll(".cell").forEach(function (cell) {
        const currentSlot = cell.dataset.slot || "grid";
        const applies = slot ? currentSlot === slot : currentSlot.indexOf("solo-") !== 0;
        if (applies && !ids.has(cell.dataset.id)) { rememberPaintedCell(cell); }
      });
    }
    function finishEmpty() {
      main.querySelectorAll(".group").forEach(function (section) {
        if (!section.querySelector(".cell")) { section.remove(); }
      });
      const loading = main.querySelector("#grid-loading");
      if (loading) { loading.remove(); }
      if (!items.length && leftoverCount() === 0) {
        main.replaceChildren();
        const text = document.createElement("p");
        text.textContent = hasActiveFilter() ? emptySearchText() : t("emptyLibrary");
        main.appendChild(text);
        if (!hasActiveFilter()) {
          const button = document.createElement("button");
          button.type = "button";
          button.id = "empty-add-folder";
          button.textContent = t("addFolder");
          button.addEventListener("click", openAddDialog);
          main.appendChild(button);
          const iphone = document.createElement("button");
          iphone.type = "button";
          iphone.id = "empty-import-iphone";
          iphone.textContent = t("importIphone");
          main.appendChild(iphone);
        }
      }
    }
    request.promise = readItemStream("/api/items/stream?" + qs, request, function (rows) {
      appendStreamRows(request, rows);
    }).then(async function (ids) {
      if (!request.current()) { return; }
      if (request.deferClear) {
        request.deferClear = false;
        filterWait = false;
        releaseGrid();
      }
      items = request.order.map(function (id) { return request.records.get(id); });
      rebuildIndex();
      removeMissing(ids);
      if (request.people.length >= 2 && !catalogMaster) {
        await Promise.all(request.people.map(async function (personId) {
          const order = [];
          const records = new Map();
          const soloIds = await readItemStream("/api/items/stream?" + queryString({ person: personId }), request, function (rows) {
            rows.forEach(function (item) {
              if (itemIndexById[item.id] == null) { order.push(item.id); records.set(item.id, item); }
            });
            appendStreamRows(request, rows, personId);
          });
          if (!request.current()) { return; }
          togetherByPerson[personId] = order.map(function (id) { return records.get(id); });
          const visibleIds = new Set(Array.from(soloIds).filter(function (id) { return itemIndexById[id] == null; }));
          removeMissing(visibleIds, "solo-" + personId);
        }));
      }
      if (!request.current()) { return; }
      const extras = Object.create(null);
      Object.keys(togetherByPerson).forEach(function (id) {
        (togetherByPerson[id] || []).forEach(function (item) { extras[item.id] = item; });
      });
      extraById = extras;
      catalogReady = true;
      catalogLoading = false;
      stillSuspended = false;
      rememberBaseCatalog();
      main.setAttribute("aria-busy", "false");
      main.dataset.catalogState = "done";
      catalogFailure = false;
      showDisconnected(false);
      finishEmpty();
      pruneSelection();
      paintSelection();
      syncSelectionChrome();
      renderPeople();
      const open = syncViewerIndex();
      if (open) {
        renderViewerLabels(open);
        syncViewerChrome(open);
        if (open.kind === "video" || open.kind === "live") { maybePromoteFullSource(open); }
        else { adoptReadyViewerStill(open); }
      } else if (!viewer.hidden) { syncNavChrome(); }
      if (filter.person || filter.place || filter.thing) { refreshInspectorFromItems(); }
      virtualQuick = "";
      if (virtualActiveCache) { scheduleVirtualGrid(); }
      paintGridStills();
    }).catch(function (err) {
      if (!request.current() || err.name === "AbortError") { return; }
      catalogLoading = false;
      stillSuspended = false;
      main.setAttribute("aria-busy", "false");
      main.dataset.catalogState = "error";
      catalogFailure = true;
      showDisconnected(true);
      const loading = main.querySelector("#grid-loading");
      if (loading) { loading.textContent = t("disconnected"); }
      paintGridStills();
    }).then(function () {
      if (catalogRequest !== request) {
        return request.successor ? request.successor.promise : undefined;
      }
      catalogInFlight = null;
      if (catalogQueued && request.current()) {
        catalogQueued = false;
        return loadCatalog({ background: true });
      }
      return undefined;
    });
    catalogInFlight = request.promise;
    refreshCatalogChrome();
    return request.promise;
  }

  function setLevel(level, persistChange, keepSize) {
    if (LEVELS.indexOf(level) === -1) {
      return Promise.resolve();
    }
    const same = level === settings.zoomLevel;
    const anchor = visibleAnchorId();
    settings.zoomLevel = level;
    if (!keepSize) {
      gridSizeRevision += 1;
      gridSize = DEFAULT_SIZE[level] != null ? DEFAULT_SIZE[level] : 0;
    }
    applyGridMetrics();
    if (!same) {
      groups = groupsFromItems(items, level);
      renderKey = "";
      render();
      scrollIdIntoView(anchor || hoveredId);
    }
    const done = persistChange && !same ? persist({ zoomLevel: level }) : Promise.resolve();
    return done.then(function () {
      if (same) {
        return;
      }
      return loadCatalog();
    }).then(function () {
      scrollIdIntoView(anchor || hoveredId);
      rearmHover();
    });
  }

  function setDateMode(mode, persistChange) {
    if (DATE_MODES.indexOf(mode) === -1) {
      return Promise.resolve();
    }
    if (mode === "off") {
      if (!groupDates) {
        applyGridMetrics();
        return Promise.resolve();
      }
      groupDates = false;
      applyGridMetrics();
      renderKey = "";
      render();
      rearmHover();
      return Promise.resolve();
    }
    const wasOff = !groupDates;
    groupDates = true;
    const level = mode === "days" && settings.zoomLevel === "all" ? "all" : mode;
    if (wasOff && level === settings.zoomLevel) {
      applyGridMetrics();
      renderKey = "";
      render();
      rearmHover();
      return Promise.resolve();
    }
    return setLevel(level, persistChange, true);
  }

  function setGridSize(index) {
    gridSizeRevision += 1;
    const next = Math.max(0, Math.min(SIZE_STEPS.length - 1, Number(index)));
    if (next === gridSize) {
      applyGridMetrics();
      rearmHover();
      return;
    }
    gridSize = next;
    applyGridMetrics();
    metricsCache = null;
    virtualKey = "";
    if (virtualActiveCache) {
      mountVirtualGrid();
    }
    rearmHover();
  }

  function stepGridSize(delta) {
    setGridSize(gridSize + delta);
  }

  function handleGridWheel(event) {
    if (levelWheelLock) {
      return;
    }
    levelWheelLock = true;
    window.setTimeout(function () {
      levelWheelLock = false;
    }, 80);
    stepGridSize(event.deltaY < 0 ? 1 : -1);
  }

  function handleViewerZoom(event) {
    const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1;
    const pt = stagePoint(event.clientX, event.clientY);
    zoomAt(factor, pt.x, pt.y);
  }

  function textFocused() {
    const node = document.activeElement;
    if (!node) {
      return false;
    }
    const tag = (node.tagName || "").toLowerCase();
    return tag === "input" || tag === "textarea" || tag === "select" || node.isContentEditable;
  }

  function filterByEntity(kind, id) {
    if (!id) {
      return;
    }
    const next = emptyFilter();
    if (kind === "person") {
      next.person = id;
    } else if (kind === "place") {
      next.place = id;
    } else if (kind === "thing") {
      next.thing = id;
    }
    applyFilterState(next, "");
    renderKey = "";
    if (!viewer.hidden) {
      hideViewerChrome();
      if (!skipHistory) {
        stayOnLiveOrigin({ library: true, view: "grid" }, "", true);
      }
    }
    return loadCatalog().then(function () {
      refreshInspectorFromItems();
    });
  }

  function applySearchFromBox() {
    applyFilterState({
      q: searchInput ? searchInput.value : "",
      scope: filter.scope,
      person: "",
      place: "",
      thing: "",
      kind: filter.kind,
      favorite: filter.favorite,
      source: filter.source,
      recent: filter.recent,
      hasPeople: filter.hasPeople,
    }, searchInput ? searchInput.value : "");
    renderKey = "";
    return loadCatalog();
  }

  function commitAnnotate(field, kind) {
    if (!field || annotateBusy || viewerIndex < 0 || viewer.hidden) {
      return;
    }
    const item = syncViewerIndex();
    if (!item) {
      return;
    }
    const value = field.value.trim();
    if (!value) {
      return;
    }
    if (field.dataset.committed === value) {
      return;
    }
    const payload = {};
    if (kind === "person") {
      if (namingPersonId) {
        payload.people = [{ id: namingPersonId, name: value }];
      } else {
        payload.people = [{ name: value }];
      }
    } else if (kind === "place") {
      payload.places = [{ name: value }];
    } else if (kind === "thing") {
      payload.things = [{ name: value }];
    } else {
      return;
    }
    clearAnnotateError();
    annotateBusy = true;
    fetch("/api/items/" + encodeURIComponent(item.id) + "/annotations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(readJson).then(function (updated) {
      annotateBusy = false;
      field.dataset.committed = value;
      field.value = "";
      delete field.dataset.committed;
      if (kind === "person") {
        namingPersonId = "";
        delete field.dataset.renameId;
        field.placeholder = "Person";
        const renamed = updated && updated.entities && updated.entities.people
          ? updated.entities.people
          : [];
        items.forEach(function (cached, idx) {
          if (!cached || !cached.entities || !cached.entities.people) {
            return;
          }
          cached.entities.people = cached.entities.people.map(function (rec) {
            const fresh = renamed.find(function (row) {
              return row && rec && row.id === rec.id;
            });
            return fresh || rec;
          });
          items[idx] = cached;
        });
      }
      if (viewerIndex >= 0) {
        items[viewerIndex] = updated;
        renderViewerLabels(updated);
      }
    }).catch(function (err) {
      annotateBusy = false;
      if (annotateError) {
        annotateError.hidden = false;
        annotateError.textContent = (err && err.body && err.body.error) || "invalid-argument";
      }
    });
  }

  function afterAddAccepted() {
    closeAddDialog();
    showStatus("Folder added", true);
    renderKey = "";
    return loadCatalog();
  }

  function submitAdd() {
    const path = addPath.value.trim();
    const mode = selectedMode();
    if (!path || !mode) {
      return;
    }
    addError.hidden = true;
    const body = { path: path, mode: mode };
    if (mode === "serve-from-there") {
      body.previewStore = "with-source";
    }
    fetch("/api/sources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(readJson).then(function () {
      return afterAddAccepted();
    }).catch(function (err) {
      if (err && (err.status === 409 || (err.body && err.body.error === "busy"))) {
        return afterAddAccepted();
      }
      addError.hidden = false;
      addError.textContent = (err && err.body && err.body.error) || "invalid-argument";
    });
  }

  function browseFolder() {
    fetch("/api/pick-folder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(function (res) {
      return res.json().catch(function () {
        return {};
      }).then(function (body) {
        if (res.status === 404 && body && body.error === "picker-unavailable") {
          return;
        }
        if (res.ok && body && body.path) {
          addPath.value = body.path;
          syncAddEnabled();
        }
      });
    }).catch(function () {});
  }

  function askRemove(id) {
    const ids = Array.isArray(id) ? id.filter(Boolean) : (id ? [id] : []);
    pendingRemoveIds = ids;
    pendingRemoveId = ids.length === 1 ? ids[0] : null;
    syncRemoveConfirm();
    if (confirmRemove && confirmRemove.showModal) {
      confirmRemove.showModal();
      return;
    }
    const msg = ids.length > 1
      ? t("removeTitleMany", { n: ids.length }) + " " + t("removeHelpMany")
      : t("removeTitle") + " " + t("removeHelp");
    if (window.confirm(msg)) {
      performRemoveIds(ids);
    }
  }

  function askDeleteFile(id) {
    pendingRemoveId = id;
    if (confirmDeleteFile && confirmDeleteFile.showModal) {
      confirmDeleteFile.showModal();
      return;
    }
    if (window.confirm("Delete this file from disk?")) {
      performDeleteFile(id);
    }
  }

  function afterItemsGone(ids) {
    const gone = {};
    (ids || []).forEach(function (id) {
      gone[id] = true;
    });
    if (viewerItemId && gone[viewerItemId]) {
      hideViewerChrome();
      stayOnLiveOrigin({ library: true, view: "grid" }, "", true);
    }
    selectedIds = selectedIds.filter(function (id) {
      return !gone[id];
    });
    if (selectedId && gone[selectedId]) {
      selectedId = selectedIds.length ? selectedIds[selectedIds.length - 1] : null;
    }
    pendingRemoveId = null;
    pendingRemoveIds = [];
    syncSelectionChrome();
    renderKey = "";
    return loadCatalog();
  }

  function afterItemGone(id) {
    return afterItemsGone(id ? [id] : []);
  }

  function performRemoveIds(ids) {
    const list = (ids || []).filter(Boolean);
    if (!list.length) {
      return Promise.resolve();
    }
    if (list.length === 1) {
      return fetch("/api/items/" + encodeURIComponent(list[0]) + "/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      }).then(readJson).then(function () {
        return afterItemsGone(list);
      }).catch(function () {});
    }
    return fetch("/api/items/remove", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemIds: list }),
    }).then(readJson).then(function () {
      return afterItemsGone(list);
    }).catch(function () {});
  }

  function performRemove(id) {
    return performRemoveIds(id ? [id] : []);
  }

  function favoriteSelected() {
    const ids = selectedIds.length ? selectedIds.slice() : selectedItemIds();
    if (!ids.length) {
      return Promise.resolve();
    }
    const on = selectionFavoriteOn();
    return fetch("/api/items/favorite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemIds: ids, favorite: on }),
    }).then(readJson).then(function (body) {
      const rows = (body && body.items) || [];
      rows.forEach(function (item) {
        if (item && item.id) {
          setItemFavorite(item.id, !!item.favorite);
        }
      });
      ids.forEach(function (id) {
        setItemFavorite(id, on);
      });
      syncSelectionChrome();
    }).catch(function () {});
  }

  function performDeleteFile(id) {
    return fetch("/api/items/" + encodeURIComponent(id) + "/delete-file", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(readJson).then(function () {
      return afterItemGone(id);
    }).catch(function () {});
  }

  if (removeItemBtn) {
    removeItemBtn.addEventListener("click", function () {
      if (viewerItemId) {
        askRemove(viewerItemId);
        return;
      }
      const ids = selectedIds.length ? selectedIds.slice() : selectedItemIds();
      if (ids.length) {
        askRemove(ids);
      }
    });
  }
  if (selectionFavoriteBtn) {
    selectionFavoriteBtn.addEventListener("click", function () {
      favoriteSelected();
    });
  }
  let pendingMoveIds = [];
  let pendingMoveSourceId = "";

  function closeMoveFolder() {
    pendingMoveIds = [];
    pendingMoveSourceId = "";
    if (moveFolder && moveFolder.open) {
      moveFolder.close();
    }
  }

  function sourceDestPath(source) {
    if (!source) {
      return "";
    }
    if (source.mode === "copy-here" && source.copyRoot) {
      return source.path || "";
    }
    return source.path || "";
  }

  function syncMoveConfirm() {
    const n = pendingMoveIds.length;
    const path = moveFolderPath ? (moveFolderPath.value || "").trim() : "";
    if (moveFolderConfirm) {
      moveFolderConfirm.textContent = n && path ? t("moveConfirm", { n: n, path: path }) : "";
    }
    if (moveFolderOk) {
      moveFolderOk.disabled = !(n && path);
    }
  }

  function paintMoveSources() {
    if (!moveFolderSources) {
      return;
    }
    moveFolderSources.innerHTML = "";
    (lastSources || []).forEach(function (source) {
      if (!source || !source.available) {
        return;
      }
      const path = sourceDestPath(source);
      if (!path) {
        return;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-source-id", source.id);
      btn.setAttribute("aria-pressed", source.id === pendingMoveSourceId ? "true" : "false");
      btn.textContent = path;
      btn.addEventListener("click", function () {
        pendingMoveSourceId = source.id;
        if (moveFolderPath) {
          moveFolderPath.value = path;
        }
        paintMoveSources();
        syncMoveConfirm();
      });
      moveFolderSources.appendChild(btn);
    });
  }

  function openMoveFolder(ids) {
    pendingMoveIds = (ids || []).filter(Boolean);
    pendingMoveSourceId = "";
    if (moveFolderError) {
      moveFolderError.hidden = true;
      moveFolderError.textContent = "";
    }
    if (moveFolderReport) {
      moveFolderReport.hidden = true;
      moveFolderReport.textContent = "";
    }
    if (moveFolderPath) {
      moveFolderPath.value = "";
    }
    paintMoveSources();
    syncMoveConfirm();
    if (moveFolder && moveFolder.showModal) {
      moveFolder.showModal();
    }
  }

  function browseMoveFolder() {
    fetch("/api/pick-folder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(function (res) {
      return res.json().catch(function () {
        return {};
      }).then(function (body) {
        if (res.status === 404 && body && body.error === "picker-unavailable") {
          return;
        }
        if (res.ok && body && body.path) {
          pendingMoveSourceId = "";
          if (moveFolderPath) {
            moveFolderPath.value = body.path;
          }
          paintMoveSources();
          syncMoveConfirm();
        }
      });
    }).catch(function () {});
  }

  function performMove() {
    const ids = pendingMoveIds.slice();
    const path = moveFolderPath ? (moveFolderPath.value || "").trim() : "";
    if (!ids.length || !path) {
      return Promise.resolve();
    }
    const body = { itemIds: ids };
    if (pendingMoveSourceId) {
      const chosen = (lastSources || []).find(function (source) {
        return source && source.id === pendingMoveSourceId;
      });
      if (chosen && sourceDestPath(chosen) === path) {
        body.sourceId = pendingMoveSourceId;
      } else {
        body.destination = path;
      }
    } else {
      body.destination = path;
    }
    if (moveFolderError) {
      moveFolderError.hidden = true;
      moveFolderError.textContent = "";
    }
    return fetch("/api/items/move", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(readJson).then(function (payload) {
      const moved = (payload && payload.moved) || [];
      const skipped = (payload && payload.skipped) || [];
      let renamed = 0;
      moved.forEach(function (row) {
        (row.files || []).forEach(function (file) {
          if (file && file.renamed) {
            renamed += 1;
          }
        });
      });
      if (moveFolderReport) {
        moveFolderReport.hidden = false;
        moveFolderReport.textContent = t("moveReport", {
          moved: moved.length,
          renamed: renamed,
          skipped: skipped.length,
        });
      }
      renderKey = "";
      return loadCatalog().then(function () {
        closeMoveFolder();
      });
    }).catch(function (err) {
      if (moveFolderError) {
        moveFolderError.hidden = false;
        moveFolderError.textContent = (err && err.body && err.body.error) || "invalid-argument";
      }
    });
  }

  if (selectionMoveBtn) {
    selectionMoveBtn.addEventListener("click", function () {
      const ids = selectedIds.slice();
      if (ids.length) {
        openMoveFolder(ids);
      }
    });
  }
  if (moveFolderCancel) {
    moveFolderCancel.addEventListener("click", function () {
      closeMoveFolder();
    });
  }
  if (moveFolderOk) {
    moveFolderOk.addEventListener("click", function () {
      performMove();
    });
  }
  if (moveFolderBrowse) {
    moveFolderBrowse.addEventListener("click", function () {
      browseMoveFolder();
    });
  }
  if (moveFolderPath) {
    moveFolderPath.addEventListener("input", function () {
      pendingMoveSourceId = "";
      paintMoveSources();
      syncMoveConfirm();
    });
  }
  if (selectionRemoveBtn) {
    selectionRemoveBtn.addEventListener("click", function () {
      const ids = selectedIds.slice();
      if (ids.length) {
        askRemove(ids);
      }
    });
  }
  if (selectionClearBtn) {
    selectionClearBtn.addEventListener("click", function () {
      clearSelection();
    });
  }
  if (selectionCompareBtn) {
    selectionCompareBtn.addEventListener("click", function () {
      openCompareForIds(selectedIds.slice());
    });
  }
  if (filterDuplicatesBtn) {
    filterDuplicatesBtn.addEventListener("click", function () {
      openDetectedCompare();
    });
  }
  if (duplicateCompareCancel) {
    duplicateCompareCancel.addEventListener("click", function () {
      closeCompare();
    });
  }
  if (duplicateCompareApply) {
    duplicateCompareApply.addEventListener("click", function () {
      applyCompareChoices();
    });
  }
  if (duplicateComparePrev) {
    duplicateComparePrev.addEventListener("click", function () {
      if (compareIndex > 0) {
        compareIndex -= 1;
        paintCompare();
      }
    });
  }
  if (duplicateCompareNext) {
    duplicateCompareNext.addEventListener("click", function () {
      if (compareIndex < compareGroups.length - 1) {
        compareIndex += 1;
        paintCompare();
      }
    });
  }
  if (deleteFileBtn) {
    deleteFileBtn.addEventListener("click", function () {
      const id = viewerItemId || selectedId;
      if (id) {
        askDeleteFile(id);
      }
    });
  }
  if (confirmRemove) {
    const cancel = document.getElementById("confirm-remove-cancel");
    const ok = document.getElementById("confirm-remove-ok");
    if (cancel) {
      cancel.addEventListener("click", function () {
        confirmRemove.close();
      });
    }
    if (ok) {
      ok.addEventListener("click", function () {
        const ids = pendingRemoveIds.length ? pendingRemoveIds.slice() : (pendingRemoveId ? [pendingRemoveId] : []);
        confirmRemove.close();
        if (ids.length) {
          performRemoveIds(ids);
        }
      });
    }
  }
  if (confirmDeleteFile) {
    const cancel = document.getElementById("confirm-delete-cancel");
    const ok = document.getElementById("confirm-delete-ok");
    if (cancel) {
      cancel.addEventListener("click", function () {
        confirmDeleteFile.close();
      });
    }
    if (ok) {
      ok.addEventListener("click", function () {
        const id = pendingRemoveId;
        confirmDeleteFile.close();
        if (id) {
          performDeleteFile(id);
        }
      });
    }
  }
  if (confirmMerge) {
    const cancelMerge = document.getElementById("confirm-merge-cancel");
    const okMerge = document.getElementById("confirm-merge-ok");
    if (cancelMerge) {
      cancelMerge.addEventListener("click", function () {
        pendingMerge = null;
        confirmMerge.close();
      });
    }
    if (okMerge) {
      okMerge.addEventListener("click", function () {
        confirmMerge.close();
        runPendingMerge();
      });
    }
  }
  if (peopleMergeBtn) {
    peopleMergeBtn.addEventListener("click", function (event) {
      event.preventDefault();
      askMergePeople();
    });
  }
  if (peopleReviewBtn) {
    peopleReviewBtn.addEventListener("click", function (event) {
      event.preventDefault();
      openMergeWizard();
    });
  }
  if (mergeWizard) {
    const skipBtn = document.getElementById("merge-wizard-skip");
    const notSameBtn = document.getElementById("merge-wizard-not-same");
    const mergeBtn = document.getElementById("merge-wizard-merge");
    const closeBtn = document.getElementById("merge-wizard-close");
    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        wizardSkip();
      });
    }
    if (notSameBtn) {
      notSameBtn.addEventListener("click", function () {
        wizardNotSame();
      });
    }
    if (mergeBtn) {
      mergeBtn.addEventListener("click", function () {
        wizardMerge();
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeMergeWizard();
      });
    }
  }
  if (viewerPrintBtn) {
    viewerPrintBtn.addEventListener("click", function (event) {
      event.preventDefault();
      printViewer();
    });
  }
  window.addEventListener("beforeprint", function () {
    if (!viewer.hidden) {
      preparePrint();
    }
  });
  if (scanRetry) {
    scanRetry.addEventListener("click", function () {
      const path = scanRetry.dataset.path || "";
      const mode = scanRetry.dataset.mode || "serve-from-there";
      if (!path) {
        return;
      }
      scanRetry.disabled = true;
      const body = { path: path, mode: mode };
      if (mode === "serve-from-there") {
        body.previewStore = "with-source";
      }
      fetch("/api/sources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }).then(readJson).then(function () {
        scanRetry.disabled = false;
        showStatus("Retrying scan", true);
        renderKey = "";
        return loadCatalog();
      }).catch(function () {
        scanRetry.disabled = false;
        return loadCatalog();
      });
    });
  }
  if (reconnectRetry) {
    reconnectRetry.addEventListener("click", function () {
      fetch("/api/health").then(function (res) {
        if (!res.ok) {
          showDisconnected(true);
          return;
        }
        showDisconnected(false);
        return loadCatalog();
      }).catch(function () {
        showDisconnected(true);
      });
    });
  }

  hideSlideshowEmpty();
  syncFullscreenChrome();
  syncSlideshowChrome();
  addFolderBtn.addEventListener("click", openAddDialog);
  addCancel.addEventListener("click", closeAddDialog);
  addSubmit.addEventListener("click", submitAdd);
  if (addBrowse) {
    addBrowse.addEventListener("click", browseFolder);
  }
  addPath.addEventListener("input", syncAddEnabled);
  addDialog.querySelectorAll('input[name="add-mode"]').forEach(function (node) {
    node.addEventListener("change", syncAddEnabled);
  });
  addDialog.addEventListener("close", function () {
    addFolderBtn.focus();
  });
  addDialog.addEventListener("cancel", function () {
    addError.hidden = true;
  });

  function persistSort() {
    renderKey = "";
    loadCatalog();
    persist({ sort: settings.sort, dir: settings.dir }).catch(function () {});
  }
  if (sortPresentable) {
    sortPresentable.addEventListener("change", function () {
      applyPresentableSort(sortPresentable.value);
      persistSort();
    });
  }
  sortSelect.addEventListener("change", function () {
    settings.sort = sortSelect.value;
    syncPresentableSort();
    persistSort();
  });
  dirSelect.addEventListener("change", function () {
    settings.dir = dirSelect.value;
    syncPresentableSort();
    persistSort();
  });

  function setKindFilter(kind, favorite) {
    const next = copyFilter(filter);
    next.kind = kind || "";
    next.favorite = favorite || "";
    next.recent = "";
    applyFilterState(next, next.q);
    renderKey = "";
    loadCatalog();
  }

  function setRecentFilter(on) {
    const next = copyFilter(filter);
    next.recent = on ? "1" : "";
    if (on) {
      next.kind = "";
      next.favorite = "";
    }
    applyFilterState(next, next.q);
    renderKey = "";
    loadCatalog();
  }

  function setSourceFilter(sourceId) {
    const next = copyFilter(filter);
    next.source = sourceId || "";
    applyFilterState(next, next.q);
    renderKey = "";
    loadCatalog();
  }

  function paintSelection() {
    main.querySelectorAll(".cell").forEach(function (cell) {
      cell.classList.toggle("selected", selectedIds.indexOf(cell.dataset.id) >= 0);
    });
    if (main) {
      main.dataset.selected = selectedIds.join(",");
    }
  }

  function toggleSelectedId(id) {
    const idx = selectedIds.indexOf(id);
    if (idx >= 0) {
      selectedIds.splice(idx, 1);
    } else {
      selectedIds.push(id);
    }
    selectedId = id;
    lastClickedId = id;
    paintSelection();
    syncSelectionChrome();
  }

  function selectRange(fromId, toId) {
    const order = items.map(function (item) { return item.id; });
    const a = order.indexOf(fromId);
    const b = order.indexOf(toId);
    if (a < 0 || b < 0) {
      toggleSelectedId(toId);
      return;
    }
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    selectedIds = order.slice(lo, hi + 1);
    selectedId = toId;
    lastClickedId = toId;
    paintSelection();
    syncSelectionChrome();
  }

  function setArrange(value) {
    const next = value === "people" || value === "places" || value === "tags" || value === "off" ? value : "dates";
    if (next === arrangeBy) {
      return;
    }
    arrangeBy = next;
    renderKey = "";
    applyGridMetrics();
    if (arrangeBy === "people" || arrangeBy === "places" || arrangeBy === "tags") {
      return loadCatalog();
    }
    groups = arrangeBy === "dates" ? groupsFromItems(items, settings.zoomLevel) : [];
    render();
  }
  if (filterAll) {
    filterAll.addEventListener("click", function () {
      setKindFilter("", "");
    });
  }
  if (filterPhotos) {
    filterPhotos.addEventListener("click", function () {
      setKindFilter("photo,live", "");
    });
  }
  function onSizeSliderInput(event) {
    setGridSize(Number(event.target.value));
    if (sizeSlider && sizeSlider !== event.target) {
      sizeSlider.value = String(gridSize);
    }
  }
  if (sizeSlider) {
    sizeSlider.addEventListener("input", onSizeSliderInput);
    sizeSlider.addEventListener("change", onSizeSliderInput);
  }
  main.addEventListener("pointerover", function (event) {
    const cell = event.target && event.target.closest ? event.target.closest("#grid .cell") : null;
    if (!cell) {
      return;
    }
    hoveredId = cell.dataset.id;
    startHover(cell, itemById(cell.dataset.id));
    showThumbHover(cell);
  });
  main.addEventListener("pointerout", function (event) {
    const cell = event.target && event.target.closest ? event.target.closest("#grid .cell") : null;
    if (!cell) {
      return;
    }
    const related = event.relatedTarget;
    if (related && cell.contains(related)) {
      return;
    }
    if (thumbHoverCell === cell) {
      hideThumbHover();
    }
    if (hoverCell === cell) {
      if (hoveredId === cell.dataset.id) {
        hoveredId = null;
      }
      stopHover();
    }
  });
  if (filterVideos) {
    filterVideos.addEventListener("click", function () {
      setKindFilter(filter.kind === "video" ? "" : "video", "");
    });
  }
  if (filterFavorites) {
    filterFavorites.addEventListener("click", function () {
      setKindFilter("", filter.favorite === "1" ? "" : "1");
    });
  }
  if (filterWithPeople) {
    filterWithPeople.addEventListener("click", function () {
      toggleRatingFilter("hasPeople", "1");
    });
  }
  if (filterRecent) {
    filterRecent.addEventListener("click", function () {
      setRecentFilter(filter.recent !== "1");
    });
  }
  function toggleRatingFilter(key, onValue) {
    const next = copyFilter(filter);
    next[key] = filter[key] === onValue ? (key === "hideRejects" ? "0" : "") : onValue;
    applyFilterState(next, next.q);
    renderKey = "";
    loadCatalog();
  }
  if (filterStars) {
    filterStars.addEventListener("click", function () {
      toggleRatingFilter("minStars", "4");
    });
  }
  if (filterPicks) {
    filterPicks.addEventListener("click", function () {
      toggleRatingFilter("pick", "1");
    });
  }
  if (filterHideRejects) {
    filterHideRejects.addEventListener("click", function () {
      toggleRatingFilter("hideRejects", "1");
    });
  }
  if (filterBlurry) {
    filterBlurry.addEventListener("click", function () {
      toggleRatingFilter("flag", "blurry");
    });
  }
  if (filterFolder) {
    filterFolder.addEventListener("change", function () {
      setSourceFilter(filterFolder.value || "");
    });
  }
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", function () {
      clearAllFilters();
    });
  }
  if (arrangeSelect) {
    arrangeSelect.addEventListener("change", function () {
      setArrange(arrangeSelect.value);
    });
  }
  if (tagCreateBtn) {
    tagCreateBtn.addEventListener("click", function () {
      createTagFromBox();
    });
  }
  if (tagNewInput) {
    tagNewInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        createTagFromBox();
      }
    });
  }
  if (tagApplyBtn) {
    tagApplyBtn.addEventListener("click", function () {
      const token = pickTagId();
      if (token) {
        applyTagsToItems(selectedItemIds(), [token], []);
      }
    });
  }
  if (tagRemoveBtn) {
    tagRemoveBtn.addEventListener("click", function () {
      const token = pickTagId();
      if (token) {
        applyTagsToItems(selectedItemIds(), [], [token]);
      }
    });
  }
  if (dateGroupSelect) {
    dateGroupSelect.addEventListener("change", function () {
      setDateMode(dateGroupSelect.value, true);
    });
  }
  if (sideCollapse) {
    sideCollapse.addEventListener("click", function () {
      toggleSide(false);
    });
  }
  if (peopleToggle) {
    peopleToggle.addEventListener("click", function () {
      peopleOpen = !peopleOpen;
      applySectionLayout();
    });
  }
  if (tagsToggle) {
    tagsToggle.addEventListener("click", function () {
      tagsOpen = !tagsOpen;
      applySectionLayout();
    });
  }
  if (sideVsplit) {
    sideVsplit.addEventListener("pointerdown", function (event) {
      if (!peopleOpen || !tagsOpen) {
        return;
      }
      vSplitDragging = true;
      sideVsplit.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    sideVsplit.addEventListener("pointermove", function (event) {
      if (!vSplitDragging || !librarySide) {
        return;
      }
      const peopleEl = document.getElementById("people-panel");
      const jobsEl = document.getElementById("jobs-panel");
      if (!peopleEl) {
        return;
      }
      const top = peopleEl.getBoundingClientRect().top;
      const bottom = jobsEl ? jobsEl.getBoundingClientRect().top : librarySide.getBoundingClientRect().bottom;
      const span = Math.max(80, bottom - top);
      peopleShare = Math.max(0.22, Math.min(0.78, (event.clientY - top) / span));
      applySectionLayout();
    });
    sideVsplit.addEventListener("pointerup", function () {
      window.setTimeout(function () {
        vSplitDragging = false;
      }, 0);
    });
  }
  if (librarySplitter) {
    librarySplitter.addEventListener("click", function () {
      if (!splitDragging && !sideOpen) {
        toggleSide(true);
      }
    });
    librarySplitter.addEventListener("dblclick", function () {
      toggleSide();
    });
    librarySplitter.addEventListener("pointerdown", function (event) {
      if (!sideOpen) {
        return;
      }
      splitDragging = true;
      librarySplitter.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    librarySplitter.addEventListener("pointermove", function (event) {
      if (!splitDragging || !workspace) {
        return;
      }
      const rect = workspace.getBoundingClientRect();
      const next = Math.round(rect.right - event.clientX);
      sideWidth = Math.max(180, Math.min(420, next));
      applySideLayout();
    });
    librarySplitter.addEventListener("pointerup", function () {
      window.setTimeout(function () {
        splitDragging = false;
      }, 0);
    });
  }
  if (previewSplitter) {
    previewSplitter.addEventListener("pointerdown", function (event) {
      if (!viewerDocked || viewer.hidden) {
        return;
      }
      previewDragging = true;
      previewSplitter.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    previewSplitter.addEventListener("pointermove", function (event) {
      if (!previewDragging || !workspace) {
        return;
      }
      const rect = workspace.getBoundingClientRect();
      const peopleW = peopleWidthForDock();
      const previewRight = rect.right - peopleW - 6;
      previewWidth = clampPreviewWidth(previewRight - event.clientX);
      applyPreviewLayout();
    });
    previewSplitter.addEventListener("pointerup", function () {
      window.setTimeout(function () {
        previewDragging = false;
      }, 0);
    });
  }
  if (personNameInput) {
    personNameInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        commitPersonName();
      }
    });
    personNameInput.addEventListener("blur", commitPersonName);
  }
  if (jobsPause) {
    jobsPause.addEventListener("click", function () {
      postJobs("pause");
    });
  }
  if (jobsResume) {
    jobsResume.addEventListener("click", function () {
      postJobs("resume");
    });
  }
  if (jobsRerunFaces) {
    jobsRerunFaces.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      postJobs("rerun-faces");
    });
  }
  applySideLayout();

  function wheelTargetIsChrome(event) {
    const node = event.target;
    if (!node || !node.closest) {
      return false;
    }
    return !!node.closest("input, select, textarea, button, label, a, #viewer-info-panel");
  }

  function onViewerWheel(event) {
    if (viewer.hidden) {
      return;
    }
    const node = event.target;
    if (!node || !node.closest || !node.closest("#viewer")) {
      return;
    }
    if (wheelTargetIsChrome(event)) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (!naturalW) {
      const item = syncViewerIndex();
      lockLayoutSize(item, viewerVideo && !viewerVideo.hidden ? viewerVideo : viewerImage);
    }
    handleViewerZoom(event);
  }
  viewer.addEventListener("wheel", onViewerWheel, { passive: false, capture: true });

  window.addEventListener("wheel", function (event) {
    const node = event.target;
    const inStage = !!(node && node.closest && node.closest("#library-stage"));
    const inSide = !!(node && node.closest && node.closest("#library-side"));
    const inViewer = !!(node && node.closest && node.closest("#viewer"));
    const pinch = !!(event.ctrlKey || event.metaKey);

    if (!viewer.hidden) {
      if (inSide) {
        return;
      }
      if (inStage) {
        if (!pinch) {
          return;
        }
        event.preventDefault();
        if (currentView === "library") {
          handleGridWheel(event);
        }
        return;
      }
      if (inViewer) {
        return;
      }
      return;
    }

    if (!pinch) {
      return;
    }
    event.preventDefault();
    if (currentView !== "library") {
      return;
    }
    handleGridWheel(event);
  }, { passive: false });

  function keyboardHelpOpen() {
    return !!(keyboardHelp && keyboardHelp.open);
  }

  function closeKeyboardHelp() {
    if (keyboardHelp && keyboardHelp.open) {
      keyboardHelp.close();
    }
  }

  function openKeyboardHelp() {
    if (keyboardHelp && keyboardHelp.showModal && !keyboardHelp.open) {
      keyboardHelp.showModal();
    }
  }

  function toggleKeyboardHelp() {
    if (keyboardHelpOpen()) {
      closeKeyboardHelp();
      return;
    }
    openKeyboardHelp();
  }

  if (keyboardHelpClose) {
    keyboardHelpClose.addEventListener("click", function () {
      closeKeyboardHelp();
    });
  }
  if (viewerFitBtn) {
    viewerFitBtn.addEventListener("click", function () {
      setFitMode("fit");
    });
  }
  if (viewerFillBtn) {
    viewerFillBtn.addEventListener("click", function () {
      setFitMode("fill");
    });
  }

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && (event.key === "f" || event.key === "F")) {
      if (searchInput) {
        event.preventDefault();
        searchInput.focus();
      }
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key === ",") {
      event.preventDefault();
      openSettings();
      return;
    }
    if (event.key === "F5") {
      event.preventDefault();
      startSlideshow();
      return;
    }
    if (event.key === "Escape") {
      if (mergeWizard && mergeWizard.open) {
        event.preventDefault();
        closeMergeWizard();
        return;
      }
      if (keyboardHelp && keyboardHelp.open) {
        event.preventDefault();
        closeKeyboardHelp();
        return;
      }
      if (moveFolder && moveFolder.open) {
        event.preventDefault();
        closeMoveFolder();
        return;
      }
      if (confirmRemove && confirmRemove.open) {
        event.preventDefault();
        confirmRemove.close();
        return;
      }
      if (compareOpen()) {
        event.preventDefault();
        closeCompare();
        return;
      }
      if (confirmDeleteFile && confirmDeleteFile.open) {
        event.preventDefault();
        confirmDeleteFile.close();
        return;
      }
      if (confirmMerge && confirmMerge.open) {
        event.preventDefault();
        pendingMerge = null;
        confirmMerge.close();
        return;
      }
      if (confirmRemoveSource && confirmRemoveSource.open) {
        event.preventDefault();
        confirmRemoveSource.close();
        return;
      }
      if (addDialog.open) {
        return;
      }
      if (!slideshowEmpty.hidden) {
        hideSlideshowEmpty();
        event.preventDefault();
        return;
      }
      if (window.libraryGlobe && window.libraryGlobe.stopTour && window.libraryGlobe.stopTour()) {
        event.preventDefault();
        return;
      }
      if (!viewer.hidden && infoOpen()) {
        event.preventDefault();
        setInfoOpen(false);
        return;
      }
      if (stopSlideshow()) {
        event.preventDefault();
        return;
      }
      if (exitFullscreen()) {
        event.preventDefault();
        return;
      }
      if (!viewer.hidden) {
        closeViewer();
        return;
      }
      if (currentView === "settings") {
        event.preventDefault();
        showView(previousView === "settings" ? "library" : previousView);
        return;
      }
      if (selectedIds.length) {
        event.preventDefault();
        clearSelection();
        return;
      }
      return;
    }
    if (event.key === "Delete" && !textFocused()) {
      if ((confirmRemove && confirmRemove.open) || (confirmDeleteFile && confirmDeleteFile.open) || (confirmMerge && confirmMerge.open)) {
        return;
      }
      if (viewerItemId) {
        event.preventDefault();
        askRemove(viewerItemId);
        return;
      }
      const ids = selectedIds.length ? selectedIds.slice() : (selectedId ? [selectedId] : []);
      if (!ids.length) {
        return;
      }
      event.preventDefault();
      askRemove(ids);
      return;
    }
    if (textFocused()) {
      return;
    }
    if (event.key === "?" || (event.key === "/" && event.shiftKey) || (event.code === "Slash" && event.shiftKey)) {
      event.preventDefault();
      toggleKeyboardHelp();
      return;
    }
    const accel = event.ctrlKey || event.metaKey;
    if (accel && (event.key === "p" || event.key === "P")) {
      if (!viewer.hidden) {
        event.preventDefault();
        printViewer();
      }
      return;
    }
    if (!viewer.hidden && accel) {
      const plus = event.key === "+" || event.key === "=" || event.code === "Equal" || event.code === "NumpadAdd";
      const minus = event.key === "-" || event.key === "_" || event.code === "Minus" || event.code === "NumpadSubtract";
      if (plus) {
        event.preventDefault();
        zoomByStep(1);
        return;
      }
      if (minus) {
        event.preventDefault();
        zoomByStep(-1);
        return;
      }
      if (event.key === "0") {
        event.preventDefault();
        fitViewer();
        return;
      }
      if (event.key === "1") {
        event.preventDefault();
        zoomActual();
        return;
      }
      if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        rotateDisplay();
        return;
      }
    }
    if (!viewer.hidden && !accel && !event.altKey && (event.key === "F11" || event.key === "f" || event.key === "F")) {
      event.preventDefault();
      toggleFullscreen();
      return;
    }
    if (!viewer.hidden && ((event.key === "i" || event.key === "I") || (event.altKey && event.key === "Enter"))) {
      event.preventDefault();
      setInfoOpen(!infoOpen());
      return;
    }
    if (viewer.hidden) {
      return;
    }
    if (!accel && (event.key === "v" || event.key === "V")) {
      event.preventDefault();
      toggleFitFill();
      return;
    }
    if (!accel && !event.altKey && (event.key === "p" || event.key === "P")) {
      event.preventDefault();
      rateViewer({ pick: true });
      return;
    }
    if (!accel && !event.altKey && (event.key === "x" || event.key === "X")) {
      event.preventDefault();
      rateViewer({ reject: true });
      return;
    }
    if (!accel && !event.altKey && event.key === "0") {
      event.preventDefault();
      rateViewer({ clear: true });
      return;
    }
    if (!accel && !event.altKey && event.key >= "1" && event.key <= "5") {
      event.preventDefault();
      rateViewer({ stars: Number(event.key) });
      return;
    }
    if (event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      if (slideshowActive) {
        toggleSlideshowPause();
        return;
      }
      toggleViewerPlay();
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepViewer(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepViewer(1);
    }
  });

  document.addEventListener("mousedown", function (event) {
    if (event.button === 1) {
      event.preventDefault();
    }
  }, true);

  function startPan(event) {
    if (viewer.hidden) {
      return;
    }
    fitOnLoad = false;
    panCandidate = null;
    panning = true;
    panMoved = false;
    panLastX = event.clientX;
    panLastY = event.clientY;
    viewer.dataset.panning = "1";
  }

  function stopPan() {
    panning = false;
    panCandidate = null;
    if (viewer) {
      delete viewer.dataset.panning;
    }
  }

  function refitOpenViewer() {
    if (!viewer || viewer.hidden || panning) {
      return;
    }
    const item = syncViewerIndex();
    if (!item) {
      return;
    }
    if ((item.kind === "video" || item.kind === "live") && viewerVideo && !viewerVideo.hidden) {
      layoutVideo(item, true);
      return;
    }
    if (naturalW > 0 && naturalH > 0) {
      applyFitMode();
    }
  }

  let viewerRefitTimer = 0;
  function scheduleViewerRefit() {
    window.clearTimeout(viewerRefitTimer);
    viewerRefitTimer = window.setTimeout(refitOpenViewer, 160);
  }

  const viewerStageWatch = document.getElementById("viewer-stage");
  if (viewerStageWatch && typeof ResizeObserver === "function") {
    let stageBox = "";
    new ResizeObserver(function () {
      const next = viewerStageWatch.clientWidth + "x" + viewerStageWatch.clientHeight;
      if (next === stageBox) {
        return;
      }
      stageBox = next;
      scheduleViewerRefit();
    }).observe(viewerStageWatch);
  } else {
    window.addEventListener("resize", scheduleViewerRefit, { passive: true });
  }

  viewer.addEventListener("mousedown", function (event) {
    if (viewer.hidden) {
      return;
    }
    if (event.button === 1) {
      event.preventDefault();
      startPan(event);
      return;
    }
    if (event.button !== 0) {
      return;
    }
    if (event.target.closest("button, input, label, a, select, textarea")) {
      return;
    }
    if (!event.target.closest("#viewer-stage")) {
      return;
    }
    panCandidate = { x: event.clientX, y: event.clientY };
    panMoved = false;
  });
  window.addEventListener("mousemove", function (event) {
    if (panCandidate && !panning) {
      const dx = event.clientX - panCandidate.x;
      const dy = event.clientY - panCandidate.y;
      if (dx * dx + dy * dy >= 16) {
        startPan(panCandidate);
      }
    }
    if (!panning || viewer.hidden) {
      return;
    }
    event.preventDefault();
    const dx = event.clientX - panLastX;
    const dy = event.clientY - panLastY;
    if (dx || dy) {
      panMoved = true;
    }
    tx += dx;
    ty += dy;
    panLastX = event.clientX;
    panLastY = event.clientY;
    applyTransform();
  });
  window.addEventListener("mouseup", function () {
    stopPan();
  });
  viewer.addEventListener("auxclick", function (event) {
    if (event.button === 1) {
      event.preventDefault();
    }
  });
  viewerVideo.addEventListener("click", function (event) {
    event.preventDefault();
    if (panMoved) {
      panMoved = false;
      return;
    }
    toggleViewerPlay();
  });
  viewerVideo.addEventListener("timeupdate", syncViewerScrub);
  viewerVideo.addEventListener("durationchange", syncViewerScrub);
  viewerVideo.addEventListener("seeked", syncViewerScrub);
  if (viewerScrub) {
    viewerScrub.addEventListener("pointerdown", function () {
      scrubbingViewer = true;
    });
    viewerScrub.addEventListener("pointerup", function () {
      scrubbingViewer = false;
      syncViewerScrub();
    });
    viewerScrub.addEventListener("input", function () {
      if (!viewerVideo.duration || !isFinite(viewerVideo.duration)) {
        return;
      }
      viewerVideo.currentTime = (Number(viewerScrub.value) / 1000) * viewerVideo.duration;
    });
  }
  if (viewerMute) {
    viewerMute.addEventListener("click", function () {
      viewerMuted = !viewerMuted;
      if (!viewerMuted && viewerVolume <= 0) {
        viewerVolume = 1;
      }
      applyViewerVolume();
    });
  }
  if (viewerVolumeSlider) {
    viewerVolumeSlider.addEventListener("input", function () {
      viewerVolume = Math.max(0, Math.min(1, Number(viewerVolumeSlider.value) / 100));
      viewerMuted = viewerVolume <= 0;
      applyViewerVolume();
    });
  }
  const viewerStage = document.getElementById("viewer-stage");
  if (viewerStage) {
    viewerStage.addEventListener("click", function (event) {
      if (event.target === viewerVideo) {
        return;
      }
      if (panMoved) {
        panMoved = false;
        return;
      }
      const item = syncViewerIndex();
      if (!item || item.kind !== "live") {
        return;
      }
      event.preventDefault();
      toggleViewerPlay();
    });
  }
  if (viewLibrary) {
    viewLibrary.addEventListener("click", function () {
      showView("library");
    });
  }
  if (viewGlobe) {
    viewGlobe.addEventListener("click", function () {
      showView("globe");
    });
  }
  if (viewSettings) {
    viewSettings.addEventListener("click", function () {
      openSettings();
    });
  }
  if (settingsAddFolder) {
    settingsAddFolder.addEventListener("click", openAddDialog);
  }
  if (confirmRemoveSource) {
    const cancelSource = document.getElementById("confirm-remove-source-cancel");
    const okSource = document.getElementById("confirm-remove-source-ok");
    if (cancelSource) {
      cancelSource.addEventListener("click", function () {
        confirmRemoveSource.close();
      });
    }
    if (okSource) {
      okSource.addEventListener("click", function () {
        const id = pendingSourceId;
        confirmRemoveSource.close();
        performRemoveSource(id);
      });
    }
  }
  wireSettingsForm();

  let faceFrames = [];
  let faceIndex = 0;
  let faceTimer = 0;
  let facePersonId = "";
  let facePlaying = false;

  function faceSeconds() {
    const field = document.getElementById("face-time-seconds");
    const n = field ? Number(field.value) : 0.45;
    if (!isFinite(n) || n < 0.15 || n > 3) {
      return 0.45;
    }
    return n;
  }

  function stopFacePlay() {
    facePlaying = false;
    if (faceTimer) {
      clearTimeout(faceTimer);
      faceTimer = 0;
    }
    const play = document.getElementById("face-time-play");
    if (play) {
      play.textContent = t("play");
    }
  }

  function faceFrameUrl(itemId) {
    return "/api/people/" + encodeURIComponent(facePersonId) + "/frame/" + encodeURIComponent(itemId);
  }

  function faceCountText() {
    return t("mergeWizardProgress", { current: faceIndex + 1, total: faceFrames.length });
  }

  function showFaceFrame() {
    const frame = faceFrames[faceIndex];
    const img = document.getElementById("face-time-frame");
    const date = document.getElementById("face-time-date");
    const place = document.getElementById("face-time-place");
    const scrub = document.getElementById("face-time-scrub");
    const status = document.getElementById("face-time-status");
    const moment = document.getElementById("face-time-moment");
    if (!frame) {
      return;
    }
    const token = String(faceIndex) + ":" + frame.itemId;
    if (date) {
      const captured = frame.capturedAt || "";
      date.textContent = captured.length > 10
        ? captured.slice(0, 10) + " " + captured.slice(11, 16)
        : captured.slice(0, 10);
    }
    if (place) {
      place.textContent = frame.placeName || "";
    }
    if (scrub) {
      scrub.value = String(faceIndex);
    }
    if (moment) {
      const hasPlace = frame.latitude != null && frame.longitude != null;
      moment.textContent = t(hasPlace ? "seeThisPlace" : "seeThisTime");
    }
    if (status) {
      status.textContent = t("faceTimeLining");
    }
    if (!img) {
      return;
    }
    img.onload = function () {
      if (img.dataset.faceToken !== token) {
        return;
      }
      if (status) {
        status.textContent = faceCountText();
      }
      if (facePlaying) {
        scheduleFace();
      }
    };
    img.onerror = function () {
      if (img.dataset.faceToken !== token) {
        return;
      }
      if (status) {
        status.textContent = faceCountText() + " — " + t("faceTimeMiss");
      }
      if (facePlaying) {
        scheduleFace();
      }
    };
    img.dataset.faceToken = token;
    img.src = faceFrameUrl(frame.itemId);
  }

  function scheduleFace() {
    if (!facePlaying) {
      return;
    }
    if (faceTimer) {
      clearTimeout(faceTimer);
    }
    faceTimer = setTimeout(function () {
      faceTimer = 0;
      if (!facePlaying) {
        return;
      }
      if (faceIndex >= faceFrames.length - 1) {
        stopFacePlay();
        return;
      }
      faceIndex += 1;
      showFaceFrame();
    }, Math.round(faceSeconds() * 1000));
  }

  function openFaceTime(personId) {
    const dialog = document.getElementById("face-time");
    if (!dialog || !dialog.showModal) {
      return;
    }
    stopFacePlay();
    facePersonId = personId;
    faceFrames = [];
    faceIndex = 0;
    let person = null;
    peopleCatalog.forEach(function (row) {
      if (row.id === personId) {
        person = row;
      }
    });
    const title = document.getElementById("face-time-title");
    if (title) {
      title.textContent = personDisplayName(person || { id: personId, name: null });
    }
    const status = document.getElementById("face-time-status");
    if (status) {
      status.textContent = t("faceTimeLining");
    }
    const img = document.getElementById("face-time-frame");
    if (img) {
      img.removeAttribute("src");
    }
    if (!dialog.open) {
      dialog.showModal();
    }
    fetch("/api/people/" + encodeURIComponent(personId) + "/timeline").then(readJson).then(function (body) {
      if (facePersonId !== personId) {
        return;
      }
      faceFrames = (body && body.frames) || [];
      const scrub = document.getElementById("face-time-scrub");
      if (scrub) {
        scrub.max = String(Math.max(0, faceFrames.length - 1));
        scrub.value = "0";
        scrub.disabled = faceFrames.length < 2;
      }
      if (!faceFrames.length) {
        if (status) {
          status.textContent = t("faceTimeEmpty");
        }
        return;
      }
      showFaceFrame();
      facePlaying = true;
      const play = document.getElementById("face-time-play");
      if (play) {
        play.textContent = t("pause");
      }
    }).catch(function () {
      if (status) {
        status.textContent = t("faceTimeMiss");
      }
    });
  }

  function enterFaceMoment() {
    const frame = faceFrames[faceIndex];
    if (!frame) {
      return;
    }
    stopFacePlay();
    const dialog = document.getElementById("face-time");
    if (dialog && dialog.open) {
      dialog.close();
    }
    const day = String(frame.capturedAt || "").slice(0, 10);
    const next = copyFilter(filter);
    next.q = day;
    next.person = "";
    next.place = "";
    next.thing = "";
    next.scope = "";
    applyFilterState(next, day);
    const land = function () {
      scrollIdIntoView(frame.itemId);
      const hasPlace = frame.latitude != null && frame.longitude != null && window.libraryGlobe && window.libraryGlobe.showMoment;
      if (hasPlace) {
        showView("globe");
        window.libraryGlobe.showMoment(frame);
      } else {
        showView("library");
      }
    };
    Promise.resolve(setDateMode("days", false)).then(function () {
      return loadCatalog();
    }).then(land);
  }

  function bindFaceTime() {
    const dialog = document.getElementById("face-time");
    if (!dialog) {
      return;
    }
    dialog.addEventListener("close", stopFacePlay);
    const play = document.getElementById("face-time-play");
    if (play) {
      play.addEventListener("click", function () {
        if (!faceFrames.length) {
          return;
        }
        if (facePlaying) {
          stopFacePlay();
          return;
        }
        if (faceIndex >= faceFrames.length - 1) {
          faceIndex = 0;
        }
        facePlaying = true;
        play.textContent = t("pause");
        showFaceFrame();
      });
    }
    const scrub = document.getElementById("face-time-scrub");
    if (scrub) {
      scrub.addEventListener("input", function () {
        stopFacePlay();
        faceIndex = Number(scrub.value) || 0;
        showFaceFrame();
      });
    }
    const moment = document.getElementById("face-time-moment");
    if (moment) {
      moment.addEventListener("click", enterFaceMoment);
    }
    const closeBtn = document.getElementById("face-time-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }
    const save = document.getElementById("face-time-save");
    if (save) {
      save.addEventListener("click", function () {
        if (!facePersonId) {
          return;
        }
        stopFacePlay();
        const status = document.getElementById("face-time-status");
        if (status) {
          status.textContent = t("faceTimeSaving");
        }
        save.disabled = true;
        fetch("/api/people/" + encodeURIComponent(facePersonId) + "/film", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ seconds: faceSeconds() }),
        }).then(readJson).then(function (body) {
          if (status) {
            status.textContent = body && body.path ? body.path : "";
          }
        }).catch(function () {
          if (status) {
            status.textContent = t("faceTimeMiss");
          }
        }).then(function () {
          save.disabled = false;
        });
      });
    }
  }
  bindFaceTime();

  window.libraryApp = {
    mediaUrl: mediaUrl,
    openCluster: openCluster,
    currentView: function () {
      return currentView;
    },
    slideshowState: function () {
      return {
        active: slideshowActive,
        paused: slideshowPaused,
        intervalMs: SLIDESHOW_MS,
      };
    },
    advanceSlideshow: function () {
      slideshowAdvance();
    },
    startSlideshow: startSlideshow,
    stopSlideshow: stopSlideshow,
  };

  viewerBack.addEventListener("click", function () {
    closeViewer();
  });
  viewerPrev.addEventListener("click", function () {
    stepViewer(-1);
  });
  viewerNext.addEventListener("click", function () {
    stepViewer(1);
  });
  function onViewerZoomSlider() {
    const box = viewerBox();
    setZoomPercent(Number(viewerZoomSlider.value), box.w / 2, box.h / 2);
    syncZoomChrome();
  }
  viewerZoomSlider.addEventListener("input", onViewerZoomSlider);
  viewerZoomSlider.addEventListener("change", onViewerZoomSlider);
  viewerRotate.addEventListener("click", function () {
    rotateDisplay();
  });
  viewerInfo.addEventListener("click", function (event) {
    event.stopPropagation();
    setInfoOpen(!infoOpen());
  });
  document.addEventListener("click", function (event) {
    if (!infoOpen()) {
      return;
    }
    const wrap = document.getElementById("viewer-info-wrap");
    if (wrap && wrap.contains(event.target)) {
      return;
    }
    setInfoOpen(false);
  });
  viewerSlideshow.addEventListener("click", function () {
    if (slideshowActive) {
      stopSlideshow();
      return;
    }
    startSlideshow();
  });
  viewerFullscreen.addEventListener("click", function () {
    toggleFullscreen();
  });
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement) {
      appFullscreen = false;
      fullscreenExitRequested = false;
    } else {
      appFullscreen = true;
      fullscreenExitRequested = false;
    }
    syncFullscreenChrome();
  });
  document.querySelectorAll(".viewer-star").forEach(function (btn) {
    btn.addEventListener("click", function () {
      rateViewer({ stars: Number(btn.getAttribute("data-stars")) });
    });
  });
  if (viewerPick) {
    viewerPick.addEventListener("click", function () {
      const item = syncViewerIndex();
      const on = !(item && item.rating && item.rating.pick);
      rateViewer({ pick: on });
    });
  }
  if (viewerReject) {
    viewerReject.addEventListener("click", function () {
      const item = syncViewerIndex();
      const on = !(item && item.rating && item.rating.reject);
      rateViewer({ reject: on });
    });
  }
  if (ratingWeightsReset) {
    ratingWeightsReset.addEventListener("click", function () {
      fetch("/api/rate/weights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      }).catch(function () {});
    });
  }
  viewerFavorite.addEventListener("click", function () {
    const item = syncViewerIndex();
    if (!item) {
      return;
    }
    const next = !item.favorite;
    viewerFavorite.disabled = true;
    fetch("/api/items/" + encodeURIComponent(item.id) + "/favorite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorite: next }),
    }).then(readJson).then(function (updated) {
      viewerFavorite.disabled = false;
      const on = !!(updated && updated.favorite);
      setItemFavorite(item.id, on);
      if (viewerIndex >= 0 && items[viewerIndex] && items[viewerIndex].id === item.id) {
        items[viewerIndex] = updated;
        syncFavoriteChrome(updated);
      }
    }).catch(function () {
      viewerFavorite.disabled = false;
    });
  });
  revealOriginalBtn.addEventListener("click", function () {
    if (revealOriginalBtn.disabled) {
      return;
    }
    const item = syncViewerIndex();
    if (!item || (item.available === false && !item.lastKnownFile)) {
      showRevealFailed();
      return;
    }
    fetch("/api/items/" + encodeURIComponent(item.id) + "/reveal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(readJson).then(function () {
      clearRevealFailed();
    }).catch(function () {
      showRevealFailed();
    });
  });
  if (locateOriginalBtn) {
    locateOriginalBtn.addEventListener("click", function () {
      if (locateOriginalBtn.disabled) {
        return;
      }
      const item = syncViewerIndex();
      if (!item || (!item.lastKnownFolder && !item.lastKnownFile)) {
        showRevealFailed();
        return;
      }
      fetch("/api/items/" + encodeURIComponent(item.id) + "/locate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      }).then(readJson).then(function () {
        clearRevealFailed();
      }).catch(function () {
        showRevealFailed();
      });
    });
  }
  openOriginalBtn.addEventListener("click", function () {
    if (openOriginalBtn.disabled) {
      return;
    }
    const item = syncViewerIndex();
    if (!item || item.available === false) {
      showRevealFailed();
      return;
    }
    fetch("/api/items/" + encodeURIComponent(item.id) + "/open", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }).then(readJson).then(function () {
      clearRevealFailed();
    }).catch(function () {
      showRevealFailed();
    });
  });
  function applyVersion(body) {
    if (!libraryVersion) {
      return;
    }
    const sha = (body && (body.git_sha || body.revision || body.label)) || "";
    if (!sha) {
      libraryVersion.hidden = true;
      libraryVersion.textContent = "";
      libraryVersion.removeAttribute("title");
      return;
    }
    libraryVersion.hidden = false;
    libraryVersion.textContent = sha;
    const bits = [];
    if (body && body.git_branch) {
      bits.push(body.git_branch);
    }
    if (body && body.git_date) {
      bits.push(body.git_date);
    }
    if (body && body.git_subject) {
      bits.push(body.git_subject);
    }
    if (bits.length) {
      libraryVersion.title = bits.join(" · ");
    } else {
      libraryVersion.removeAttribute("title");
    }
  }

  function loadVersion() {
    fetch("/api/version").then(readJson).then(applyVersion).catch(function () {});
  }

  function updateStatusText(body) {
    if (!body) {
      return t("updateUnavailable");
    }
    const sha = body.git_sha || body.revision || "";
    const branch = body.git_branch || body.branch || "main";
    const code = body.code || body.reason || "";
    if (body.restarting || code === "restarting") {
      return t("updateRestarting", { sha: sha, branch: branch });
    }
    if (body.ok && body.alreadyCurrent) {
      return t("updateAlready", { sha: sha, branch: branch });
    }
    if (body.ok && body.updated) {
      return t("updateDone", { sha: sha, branch: branch });
    }
    if (code === "git-missing") {
      return t("updateGitMissing");
    }
    if (code === "not-a-git-copy") {
      return t("updateNotGit");
    }
    if (code === "diverged") {
      return t("updateDiverged");
    }
    if (code === "need-public") {
      return t("updateNeedPublic");
    }
    if (code === "fetch-failed" || code === "pull-failed" || code === "timeout") {
      return t("updateFailed");
    }
    if (body.error === "update-unavailable" || code === "update-unavailable") {
      return t("updateUnavailable");
    }
    return body.message || t("updateUnavailable");
  }

  function waitForLibraryRestart() {
    let sawDown = false;
    let tries = 0;
    const timer = window.setInterval(function () {
      tries += 1;
      fetch("/api/health").then(function (res) {
        if (!res.ok) {
          sawDown = true;
          return;
        }
        if (sawDown || tries > 8) {
          window.clearInterval(timer);
          window.location.reload();
        }
      }).catch(function () {
        sawDown = true;
      });
      if (tries > 50) {
        window.clearInterval(timer);
      }
    }, 400);
  }

  if (updateLibraryBtn) {
    updateLibraryBtn.addEventListener("click", function () {
      updateLibraryBtn.disabled = true;
      if (updateStatus) {
        updateStatus.hidden = false;
        updateStatus.textContent = t("updating");
        updateStatus.removeAttribute("data-ok");
      }
      fetch("/api/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      }).then(readJson).then(function (body) {
        updateLibraryBtn.disabled = false;
        if (updateStatus) {
          updateStatus.hidden = false;
          updateStatus.textContent = updateStatusText(body);
          updateStatus.setAttribute("data-ok", body && body.ok ? "true" : "false");
        }
        if (body && body.ok) {
          applyVersion(body);
        } else {
          loadVersion();
        }
        if (body && body.restarting) {
          waitForLibraryRestart();
        }
      }).catch(function (err) {
        updateLibraryBtn.disabled = false;
        if (updateStatus) {
          updateStatus.hidden = false;
          updateStatus.textContent = updateStatusText(err && err.body) || t("updateUnavailable");
          updateStatus.setAttribute("data-ok", "false");
        }
      });
    });
  }
  playPreviewBtn.addEventListener("click", function () {
    if (playPreviewBtn.disabled) {
      return;
    }
    const item = syncViewerIndex();
    if (!item || !proxyReady(item)) {
      return;
    }
    showViewerPlaceholder(false);
    viewerImage.hidden = true;
    resetViewerOriginal();
    showingOriginal = false;
    syncOriginalChrome();
    playOriginalOrProxy(item);
    if (viewerVideo.paused) {
      const play = viewerVideo.play();
      if (play && play.catch) {
        play.catch(function () {});
      }
    } else {
      viewerVideo.pause();
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(function () {
        searchTimer = null;
        applySearchFromBox();
      }, 150);
    });
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        window.clearTimeout(searchTimer);
        searchTimer = null;
        applySearchFromBox();
      }
    });
  }
  if (searchChips) {
    searchChips.querySelectorAll("button[data-scope]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const scope = btn.getAttribute("data-scope") || "";
        applyFilterState({
          q: filter.q,
          scope: filter.scope === scope ? "" : scope,
          person: "",
          place: "",
          thing: "",
          kind: filter.kind,
          favorite: filter.favorite,
          source: filter.source,
          recent: filter.recent,
          hasPeople: filter.hasPeople,
        }, filter.q);
        renderKey = "";
        loadCatalog();
      });
    });
  }
  function bindAnnotateField(field, kind) {
    if (!field) {
      return;
    }
    field.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        commitAnnotate(field, kind);
      }
    });
    field.addEventListener("blur", function () {
      commitAnnotate(field, kind);
    });
  }
  bindAnnotateField(personField, "person");
  bindAnnotateField(placeField, "place");
  bindAnnotateField(thingField, "thing");

  document.body.dataset.view = "library";

  var skipHistory = false;

  function liveHref(hash) {
    return (window.location.pathname || "/") + (window.location.search || "") + (hash || "");
  }

  function stayOnLiveOrigin(state, hash, replace) {
    var next = state || { library: true, view: "grid" };
    try {
      if (replace) {
        history.replaceState(next, "", liveHref(hash));
      } else {
        history.pushState(next, "", liveHref(hash));
      }
    } catch (err) {}
  }

  stayOnLiveOrigin({ library: true, view: "grid" }, "", true);
  stayOnLiveOrigin({ library: true, view: "grid" }, "", false);

  window.addEventListener("popstate", function (event) {
    var state = event.state;
    if (!state || !state.library) {
      stayOnLiveOrigin(
        { library: true, view: viewer.hidden ? "grid" : "viewer", id: viewerItemId },
        viewer.hidden ? "" : ("#item/" + encodeURIComponent(viewerItemId || "")),
        false
      );
      return;
    }
    skipHistory = true;
    try {
      if (state.view === "viewer" && state.id) {
        if (viewer.hidden || viewerItemId !== state.id) {
          openViewer(state.id);
        }
      } else if (!viewer.hidden) {
        closeViewer();
      } else {
        stayOnLiveOrigin({ library: true, view: "grid" }, "", false);
      }
    } finally {
      skipHistory = false;
    }
  });

  // Show results using defaults immediately; the shared ancillary settings read
  // adopts persisted language/grouping/sort independently when it arrives.
  applyGridMetrics();
  loadVersion();
  if (peopleReviewBtn) {
    peopleReviewBtn.hidden = false;
  }
  loadCatalog();

  if (languageSelect) {
    languageSelect.addEventListener("change", function () {
      applyLanguage(languageSelect.value, true);
    });
  }

  function gridThumbStats() {
    const cells = main.querySelectorAll('.cell[data-slot="grid"]');
    let painted = 0;
    const files = [];
    cells.forEach(function (cell) {
      const img = cell.querySelector("img");
      const placeholder = cell.querySelector(".placeholder");
      const ok = stillLooksGood(img);
      if (ok) {
        painted += 1;
      }
      files.push({
        file: cell.dataset.filename || "",
        kind: cell.dataset.kind || "",
        painted: !!ok,
        which: (img && (img.getAttribute("data-still") || img.getAttribute("src"))) || "",
        placeholder: !!(placeholder && !placeholder.hidden),
      });
    });
    return { count: cells.length, painted: painted, missing: cells.length - painted, files: files };
  }

  window.libraryTest = {
    loadCatalog: loadCatalog,
    openSettings: openSettings,
    currentView: function () {
      return currentView;
    },
    itemCount: function () {
      return items.length;
    },
    language: function () {
      return language;
    },
    polling: function () { return { catalog: pollInFlight, activity: !!activityInFlight }; },
    gridThumbs: gridThumbStats,
    paintGridStills: paintGridStills,
    recoverStills: recoverStills,
    stillStats: stillStats,
    peopleOpen: function () {
      return peopleOpen;
    },
    tagsOpen: function () {
      return tagsOpen;
    },
  };

  paintServeLine();
  activityTimer = window.setInterval(function () {
    loadActivity();
  }, 1000);
  pollTimer = window.setInterval(function () {
    recoverStills();
    if (jobsStatus && lastJobs) {
      jobsStatus.textContent = jobsLine(lastJobs);
    }
    if (pollInFlight || searchTimer) {
      return;
    }
    pollInFlight = true;
    fetch("/api/health").then(function (res) {
      if (!res.ok) {
        showDisconnected(true);
        return;
      }
      showDisconnected(false);
      // An empty library keeps refreshing until pictures arrive; an empty
      // *filter result* (nobody has 4 stars yet) does not re-download the catalog.
      const emptyLibrary = !items.length && !hasActiveFilter() && leftoverCount() === 0;
      const catalogRefresh = scanning || (lastActivity && lastActivity.scan && lastActivity.scan.phase === "scan") || emptyLibrary || currentView === "settings";
      const follow = catalogRefresh
        ? loadCatalog({ background: true })
        : (catalogNeedsStills() ? loadVisibleRenditionStatus() : refreshIdleSettings());
      return Promise.all([loadJobs(), follow]);
    }).catch(function () {
      showDisconnected(true);
    }).finally(function () {
      pollInFlight = false;
    });
  }, 1000);
  window.addEventListener("beforeunload", function () {
    window.clearInterval(pollTimer);
    window.clearInterval(activityTimer);
  });
})();
