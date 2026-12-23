(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const originalText = new Map();
  const originalHtml = new Map();
  $$('[data-i18n]').forEach((element) => originalText.set(element, element.textContent));
  $$('[data-i18n-html]').forEach((element) => originalHtml.set(element, element.innerHTML));

  const fr = {
    "skip": "Aller au contenu principal",
    "brand_small": "TECHNOLOGIES",
    "nav_home": "Accueil",
    "nav_demo": "Démo",
    "nav_apps": "Applications",
    "nav_features": "Fonctionnalités",
    "nav_trust": "Confiance",
    "nav_contact": "Nous contacter",
    "install_pwa": "Installer",
    "hero_eyebrow": "BADGEMINE · DÉMO INTERACTIVE",
    "hero_title": "BadgeMine<br><span>en action.</span>",
    "hero_copy": "Créez, scannez et contrôlez vos badges avec une expérience simple, rapide et hors connexion.",
    "hero_cta": "Essayer la démo",
    "hero_secondary": "Voir les applications",
    "hero_note": "Aucune installation nécessaire pour tester la démo.",
    "ai_scan": "Analyse IA · démo",
    "ai_status": "Réseau neuronal · animation locale",
    "ai_running": "Analyse visuelle en cours…",
    "ai_done": "Analyse terminée · démo locale",
    "ai_label": "NEURAL DEMO · LOCAL",
    "hero_verdict_title": "Badge valide",
    "hero_verdict_sub": "Entrée autorisée · Site Central",
    "demo_kicker": "ESSAYER SANS INSTALLER",
    "demo_title": "Un badge. Un scan. Un résultat.",
    "demo_intro": "Choisissez un badge de démonstration et observez le contrôle en temps réel dans votre navigateur.",
    "profile_director": "Dirigeant",
    "profile_officer": "Contrôleur",
    "profile_agent": "Agent",
    "profile_director_note": "Vue d’ensemble : suivez les contrôles et les sites.",
    "profile_officer_note": "Vue contrôleur : vérifiez la validité et les alertes de passage.",
    "profile_agent_note": "Vue agent : scannez les badges et enregistrez les mouvements.",
    "demo_valid": "Badge valide",
    "demo_expired": "Badge expiré",
    "demo_repeated": "Passage répété",
    "demo_input_label": "Matricule de démo",
    "demo_run": "Contrôler",
    "direction_in": "Entrée",
    "direction_out": "Sortie",
    "demo_qr": "Scanner le QR de démonstration",
    "demo_result_kicker": "RÉSULTAT DE DÉMONSTRATION",
    "demo_name": "Nom",
    "demo_site": "Site",
    "demo_direction": "Direction",
    "demo_disclaimer": "Données factices à but de démonstration. Aucun badge réel n’est lu et aucune donnée n’est envoyée.",
    "story_kicker": "LE PARCOURS BADGEMINE",
    "story_title": "De la création au rapport.",
    "story_intro": "Une chaîne simple et visible pour les équipes comme pour les responsables.",
    "story_create_title": "Créer avec Pro",
    "story_create_text": "Créez un badge professionnel avec ses informations et son identité visuelle.",
    "story_scan_title": "Scanner",
    "story_scan_text": "Présentez le badge à la caméra ou saisissez son matricule.",
    "story_control_title": "Contrôler",
    "story_control_text": "Consultez le verdict, la validité et les alertes de passage.",
    "story_export_title": "Exporter",
    "story_export_text": "Téléchargez les rapports journaliers, hebdomadaires ou mensuels.",
    "dashboard_kicker": "VUE D’ENSEMBLE",
    "dashboard_title": "Votre activité en un regard.",
    "dashboard_intro": "Visualisez les entrées, les sorties et les sites dans un tableau de bord de démonstration.",
    "demo_label": "DONNÉES DE DÉMONSTRATION",
    "metric_entries": "Entrées",
    "metric_exits": "Sorties",
    "metric_allowed": "Autorisés",
    "metric_denied": "Refusés",
    "chart_title": "Contrôles par site",
    "activity_title": "Derniers mouvements",
    "apps_kicker": "NOTRE ÉCOSYSTÈME",
    "apps_title": "Nos",
    "apps_title_accent": "applications",
    "apps_intro": "Des outils numériques pensés pour simplifier les opérations et accompagner le travail quotidien.",
    "pro_category": "IDENTIFICATION PROFESSIONNELLE",
    "available": "Disponible",
    "pro_description": "Une application dédiée à la création et à la gestion de badges professionnels, adaptée aux environnements multi-sites.",
    "download_app": "Télécharger l'application",
    "web_version": "Version web",
    "android_note": "APK Android · installation directe sur votre téléphone",
    "control_category": "CONTRÔLE DES ACCÈS",
    "version_control": "Version 1.3.1",
    "control_description": "Contrôlez les badges BadgeMine Pro avec un PIN chiffré, une récupération WhatsApp hors ligne, des alertes entrée/sortie et des rapports exportables.",
    "control_android_note": "Version 1.3.1 · APK Android · installation directe sur votre téléphone",
    "features_kicker": "PENSÉES POUR LE TERRAIN",
    "features_title": "Simple à utiliser.",
    "features_title_accent": "Fiable au quotidien.",
    "features_intro": "BadgeMine Pro et BadgeMine Contrôle 1.3.1 forment un ensemble cohérent pour créer, contrôler et suivre les badges.",
    "feature_offline_title": "Fonctionne hors connexion",
    "feature_offline_text": "Les données restent disponibles sur le téléphone pour poursuivre les opérations sans réseau.",
    "feature_security_title": "Accès protégé",
    "feature_security_text": "Le PIN est chiffré et le code de récupération WhatsApp reste utilisable hors connexion.",
    "feature_trace_title": "Traçabilité des passages",
    "feature_trace_text": "Entrées, sorties, alertes de passage répété et rapports sont centralisés.",
    "feature_sites_title": "Organisation multi-sites",
    "feature_sites_text": "Retrouvez les sociétés, les sites et les postes dans une organisation structurée.",
    "feature_export_title": "Export et sauvegarde",
    "feature_export_text": "Exportez les rapports ; les PIN et codes de récupération ne sont pas inclus dans les sauvegardes.",
    "feature_updates_title": "Mises à jour suivies",
    "feature_updates_text": "BadgeMine Contrôle 1.3.1 est publié avec ses corrections de sécurité et de contrôle.",
    "install_kicker": "INSTALLATION ANDROID",
    "install_title": "Trois étapes, sans serveur.",
    "install_text": "Téléchargez le fichier APK, ouvrez-le sur votre téléphone, puis acceptez l’installation si Android vous le demande.",
    "choose_app": "Choisir une application",
    "tour_kicker": "VISITE GUIDÉE",
    "tour_title": "Une présentation en 4 étapes.",
    "tour_text": "Lancez la visite animée pour découvrir BadgeMine sans lire tout le site.",
    "tour_start": "Lancer la visite",
    "tour_prev": "Précédent",
    "tour_next": "Suivant",
    "tour_finish": "Terminer",
    "tour_step": "Étape {current} / {total}",
    "vision_kicker": "CAP SUR L'AVENIR",
    "vision_title": "La technologie comme<br><span>moteur de transformation.</span>",
    "vision_intro": "Notre ambition est de bâtir une entreprise technologique capable de concevoir des solutions pertinentes en Afrique et à l’international.",
    "vision_our_title": "Notre vision",
    "vision_our_text": "Devenir un acteur technologique reconnu pour transformer les défis réels en solutions durables.",
    "vision_mission_title": "Notre mission",
    "vision_mission_text": "Imaginer, développer et améliorer des outils numériques utiles et adaptés aux réalités du terrain.",
    "vision_commit_title": "Nos engagements",
    "vision_commit_text": "Placer l'utilité, la fiabilité, l'innovation et l'amélioration continue au cœur de chaque projet.",
    "domains_kicker": "DOMAINES D'INNOVATION ENVISAGÉS",
    "domain_apps": "Logiciels & applications",
    "domain_ai": "Intelligence artificielle",
    "domain_industry": "Solutions industrielles",
    "domain_systems": "Systèmes numériques",
    "domain_research": "Recherche & développement",
    "domains_note": "Ces axes de développement pourront évoluer avec les projets de l'entreprise.",
    "trust_kicker": "CONFIANCE & TRANSPARENCE",
    "trust_title": "Des applications que vous pouvez vérifier.",
    "trust_intro": "Versions, sécurité, développeur et empreinte du fichier sont visibles au même endroit.",
    "trust_updates_title": "Versions et mises à jour",
    "trust_updates_text": "BadgeMine Contrôle 1.3.1 est la version actuelle de la maquette.",
    "check_updates": "Vérifier les mises à jour",
    "trust_security_title": "Sécurité des données",
    "trust_security_text": "PIN chiffré, récupération hors ligne et secrets exclus des sauvegardes.",
    "trust_developer_title": "Développeur",
    "changelog_title": "Historique des versions",
    "changelog_130": "PIN chiffré, récupération WhatsApp hors ligne et corrections des alertes de contrôle.",
    "changelog_131": "Logo BadgeMine Contrôle corrigé sur l’APK Android.",
    "changelog_120": "Téléchargements Android et application autonome hors connexion.",
    "founder_kicker": "À L'ORIGINE DE LA VISION",
    "founder_title": "Une ambition portée<br>par <span>une vision.</span>",
    "founder_role": "Fondateur — ASSI CORE TECHNOLOGIES",
    "founder_story": "À l'origine d'ASSI CORE TECHNOLOGIES, Kacou Martial Assi conçoit des solutions technologiques qui répondent à des besoins concrets.",
    "founder_quote": "« La technologie prend tout son sens lorsqu'elle améliore réellement la vie et le travail des personnes. »",
    "contact_kicker": "CONSTRUISONS ENSEMBLE",
    "contact_title": "Une idée à concrétiser ?<br><span>Parlons-en.</span>",
    "contact_text": "Pour une question, une collaboration ou une présentation de nos applications, contactez-nous.",
    "contact_cta": "Écrire un message",
    "footer_tagline": "Une vision africaine. Une ambition mondiale.",
    "footer_rights": "Tous droits réservés.",
    "back_top": "Retour en haut",
    "result_entry_allowed": "Entrée autorisée",
    "result_exit_allowed": "Sortie autorisée",
    "result_unknown": "Badge non reconnu",
    "result_expired": "Badge expiré",
    "result_repeated": "Alerte de passage",
    "result_valid_in_text": "Badge valide — entrée autorisée pour le site de démonstration.",
    "result_valid_out_text": "Badge valide — sortie autorisée pour le site de démonstration.",
    "result_unknown_text": "Ce matricule ne correspond à aucun badge de la démonstration.",
    "result_expired_text": "Ce badge de démonstration est expiré. Contrôler les dates de validité.",
    "result_repeated_in_text": "Alerte : ce badge est déjà entré sans sortie enregistrée.",
    "result_repeated_out_text": "Alerte : cette sortie n’a pas d’entrée enregistrée avant elle.",
    "unknown_badge": "Badge inconnu",
    "entry": "Entrée",
    "exit": "Sortie",
    "update_available": "Une nouvelle version {version} est disponible.",
    "update_current": "Vous utilisez la version la plus récente de la maquette.",
    "update_error": "Impossible de vérifier les mises à jour pour le moment.",
    "install_manual": "Pour installer cette page, utilisez le menu du navigateur puis « Installer l'application ».",
    "install_success": "L’application a été installée.",
    "menu_open": "Ouvrir le menu",
    "menu_close": "Fermer le menu"
  };

  const en = {
    "skip": "Skip to main content",
    "brand_small": "TECHNOLOGIES",
    "nav_home": "Home",
    "nav_demo": "Demo",
    "nav_apps": "Applications",
    "nav_features": "Features",
    "nav_trust": "Trust",
    "nav_contact": "Contact us",
    "install_pwa": "Install",
    "hero_eyebrow": "BADGEMINE · INTERACTIVE DEMO",
    "hero_title": "BadgeMine<br><span>in action.</span>",
    "hero_copy": "Create, scan and control your badges with a simple, fast and offline experience.",
    "hero_cta": "Try the demo",
    "hero_secondary": "View the applications",
    "hero_note": "No installation needed to test the demo.",
    "ai_scan": "AI analysis · demo",
    "ai_status": "Neural network · local animation",
    "ai_running": "Visual analysis in progress…",
    "ai_done": "Analysis complete · local demo",
    "ai_label": "NEURAL DEMO · LOCAL",
    "hero_verdict_title": "Valid badge",
    "hero_verdict_sub": "Entry authorized · Central Site",
    "demo_kicker": "TRY WITHOUT INSTALLING",
    "demo_title": "One badge. One scan. One result.",
    "demo_intro": "Choose a demo badge and watch the check happen in real time in your browser.",
    "profile_director": "Executive",
    "profile_officer": "Controller",
    "profile_agent": "Agent",
    "profile_director_note": "Overview: follow checks and sites.",
    "profile_officer_note": "Controller view: check validity and entry alerts.",
    "profile_agent_note": "Agent view: scan badges and record movements.",
    "demo_valid": "Valid badge",
    "demo_expired": "Expired badge",
    "demo_repeated": "Repeated entry",
    "demo_input_label": "Demo ID",
    "demo_run": "Check",
    "direction_in": "Entry",
    "direction_out": "Exit",
    "demo_qr": "Scan the demo QR code",
    "demo_result_kicker": "DEMONSTRATION RESULT",
    "demo_name": "Name",
    "demo_site": "Site",
    "demo_direction": "Direction",
    "demo_disclaimer": "Fake data for demonstration only. No real badge is read and no data is sent.",
    "story_kicker": "THE BADGEMINE JOURNEY",
    "story_title": "From creation to report.",
    "story_intro": "A simple, visible workflow for teams and managers.",
    "story_create_title": "Create with Pro",
    "story_create_text": "Create a professional badge with its details and visual identity.",
    "story_scan_title": "Scan",
    "story_scan_text": "Present the badge to the camera or enter its ID.",
    "story_control_title": "Control",
    "story_control_text": "Review the verdict, validity and entry alerts.",
    "story_export_title": "Export",
    "story_export_text": "Download daily, weekly or monthly reports.",
    "dashboard_kicker": "OVERVIEW",
    "dashboard_title": "Your activity at a glance.",
    "dashboard_intro": "Visualize entries, exits and sites in a demo dashboard.",
    "demo_label": "DEMONSTRATION DATA",
    "metric_entries": "Entries",
    "metric_exits": "Exits",
    "metric_allowed": "Allowed",
    "metric_denied": "Denied",
    "chart_title": "Checks by site",
    "activity_title": "Recent movements",
    "apps_kicker": "OUR ECOSYSTEM",
    "apps_title": "Our",
    "apps_title_accent": "applications",
    "apps_intro": "Digital tools designed to simplify operations and support everyday work.",
    "pro_category": "PROFESSIONAL IDENTIFICATION",
    "available": "Available",
    "pro_description": "An application dedicated to creating and managing professional badges for multi-site environments.",
    "download_app": "Download the app",
    "web_version": "Web version",
    "android_note": "Android APK · install directly on your phone",
    "control_category": "ACCESS CONTROL",
    "version_control": "Version 1.3.1",
    "control_description": "Control BadgeMine Pro badges with an encrypted PIN, offline WhatsApp recovery, entry/exit alerts and exportable reports.",
    "control_android_note": "Version 1.3.1 · Android APK · install directly on your phone",
    "features_kicker": "BUILT FOR THE FIELD",
    "features_title": "Easy to use.",
    "features_title_accent": "Reliable every day.",
    "features_intro": "BadgeMine Pro and BadgeMine Contrôle 1.3.1 form a consistent set for creating, checking and tracking badges.",
    "feature_offline_title": "Works offline",
    "feature_offline_text": "Data remains available on the phone so operations can continue without a network.",
    "feature_security_title": "Protected access",
    "feature_security_text": "The PIN is encrypted and the WhatsApp recovery code works offline.",
    "feature_trace_title": "Movement traceability",
    "feature_trace_text": "Entries, exits, repeated-entry alerts and reports are centralized.",
    "feature_sites_title": "Multi-site organization",
    "feature_sites_text": "Find companies, sites and posts in a structured organization.",
    "feature_export_title": "Export and backup",
    "feature_export_text": "Export reports; PINs and recovery codes are never included in backups.",
    "feature_updates_title": "Tracked updates",
    "feature_updates_text": "BadgeMine Contrôle 1.3.1 is published with security and control corrections.",
    "install_kicker": "ANDROID INSTALLATION",
    "install_title": "Three steps, no server.",
    "install_text": "Download the APK file, open it on your phone, then accept installation if Android asks you to.",
    "choose_app": "Choose an application",
    "tour_kicker": "GUIDED TOUR",
    "tour_title": "A presentation in 4 steps.",
    "tour_text": "Start the animated tour to discover BadgeMine without reading the whole site.",
    "tour_start": "Start the tour",
    "tour_prev": "Previous",
    "tour_next": "Next",
    "tour_finish": "Finish",
    "tour_step": "Step {current} / {total}",
    "vision_kicker": "LOOKING AHEAD",
    "vision_title": "Technology as a<br><span>transformation engine.</span>",
    "vision_intro": "Our ambition is to build a technology company capable of designing relevant solutions in Africa and internationally.",
    "vision_our_title": "Our vision",
    "vision_our_text": "Become a recognized technology player turning real challenges into lasting solutions.",
    "vision_mission_title": "Our mission",
    "vision_mission_text": "Imagine, develop and improve useful digital tools adapted to field realities.",
    "vision_commit_title": "Our commitments",
    "vision_commit_text": "Put usefulness, reliability, innovation and continuous improvement at the heart of every project.",
    "domains_kicker": "INNOVATION AREAS CONSIDERED",
    "domain_apps": "Software & applications",
    "domain_ai": "Artificial intelligence",
    "domain_industry": "Industrial solutions",
    "domain_systems": "Digital systems",
    "domain_research": "Research & development",
    "domains_note": "These development areas may evolve with the company's projects.",
    "trust_kicker": "TRUST & TRANSPARENCY",
    "trust_title": "Applications you can verify.",
    "trust_intro": "Versions, security, developer and file fingerprint are visible in one place.",
    "trust_updates_title": "Versions and updates",
    "trust_updates_text": "BadgeMine Contrôle 1.3.1 is the current version of this mockup.",
    "check_updates": "Check for updates",
    "trust_security_title": "Data security",
    "trust_security_text": "Encrypted PIN, offline recovery and secrets excluded from backups.",
    "trust_developer_title": "Developer",
    "changelog_title": "Version history",
    "changelog_130": "Encrypted PIN, offline WhatsApp recovery and control alert corrections.",
    "changelog_131": "BadgeMine Contrôle logo corrected on the Android APK.",
    "changelog_120": "Android downloads and standalone offline application.",
    "founder_kicker": "BEHIND THE VISION",
    "founder_title": "An ambition carried<br>by <span>a vision.</span>",
    "founder_role": "Founder — ASSI CORE TECHNOLOGIES",
    "founder_story": "At the origin of ASSI CORE TECHNOLOGIES, Kacou Martial Assi designs technology solutions that meet concrete needs.",
    "founder_quote": "“Technology makes full sense when it genuinely improves people's lives and work.”",
    "contact_kicker": "LET'S BUILD TOGETHER",
    "contact_title": "An idea to bring to life?<br><span>Let's talk.</span>",
    "contact_text": "For a question, a collaboration or a presentation of our applications, contact us.",
    "contact_cta": "Write a message",
    "footer_tagline": "An African vision. A global ambition.",
    "footer_rights": "All rights reserved.",
    "back_top": "Back to top",
    "result_entry_allowed": "Entry authorized",
    "result_exit_allowed": "Exit authorized",
    "result_unknown": "Badge not recognized",
    "result_expired": "Expired badge",
    "result_repeated": "Entry alert",
    "result_valid_in_text": "Valid badge — entry authorized for the demo site.",
    "result_valid_out_text": "Valid badge — exit authorized for the demo site.",
    "result_unknown_text": "This ID does not match any badge in the demonstration.",
    "result_expired_text": "This demo badge is expired. Check its validity dates.",
    "result_repeated_in_text": "Alert: this badge has already entered without a recorded exit.",
    "result_repeated_out_text": "Alert: this exit has no preceding recorded entry.",
    "unknown_badge": "Unknown badge",
    "entry": "Entry",
    "exit": "Exit",
    "update_available": "A new version {version} is available.",
    "update_current": "You are using the latest version of this mockup.",
    "update_error": "Unable to check for updates right now.",
    "install_manual": "To install this page, use your browser menu and choose “Install app”.",
    "install_success": "The application has been installed.",
    "menu_open": "Open menu",
    "menu_close": "Close menu"
  };

  const translations = { fr, en };
  const state = {
    lang: 'fr',
    direction: 'IN',
    profile: 'director',
    selectedBadge: 'DEMO-1001',
    tourIndex: 0,
    currentResult: null,
    counts: { entries: 128, exits: 114, allowed: 236, denied: 6 },
    activity: [
      { name: 'Awa Koné', site: 'Katiola', direction: 'IN', type: 'allow' },
      { name: 'Jean Martin', site: 'Abidjan', direction: 'OUT', type: 'allow' },
      { nameKey: 'unknown_badge', site: 'Site Central', direction: 'IN', type: 'deny' }
    ]
  };
  const demoBadges = {
    'DEMO-1001': { name: 'Awa Koné', site: 'Site Central', status: 'valid' },
    'DEMO-1002': { name: 'Jean Martin', site: 'Abidjan', status: 'expired' },
    'DEMO-1003': { name: 'Awa Koné', site: 'Katiola', status: 'repeated' }
  };
  const tourSlides = [
    { icon: '▦', titleKey: 'story_create_title', textKey: 'story_create_text' },
    { icon: '✓', titleKey: 'story_control_title', textKey: 'story_control_text' },
    { icon: '⌂', titleKey: 'dashboard_title', textKey: 'dashboard_intro' },
    { icon: '⇩', titleKey: 'story_export_title', textKey: 'story_export_text' }
  ];
  let deferredInstallPrompt = null;
  let toastTimer = null;
  let lastFocusedElement = null;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (error) { /* Storage can be unavailable in private mode. */ }
  }
  function t(key, variables = {}) {
    const dictionary = translations[state.lang] || fr;
    let value = dictionary[key] || fr[key] || key;
    Object.keys(variables).forEach((name) => {
      value = value.replace(new RegExp('\\{' + name + '\\}', 'g'), variables[name]);
    });
    return value;
  }
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4500);
  }
  function directionKey(direction) {
    return direction === 'OUT' ? 'exit' : 'entry';
  }
  function updateProfileNote() {
    const note = $('#profileNote');
    if (!note) return;
    const key = 'profile_' + state.profile + '_note';
    note.dataset.i18n = key;
    note.textContent = t(key);
  }
  function renderMetrics() {
    $('#metricEntries').textContent = state.counts.entries;
    $('#metricExits').textContent = state.counts.exits;
    $('#metricAllowed').textContent = state.counts.allowed;
    $('#metricDenied').textContent = state.counts.denied;
  }
  function renderActivity() {
    const container = $('#demoActivity');
    if (!container) return;
    container.replaceChildren();
    state.activity.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'activity-row';
      const dot = document.createElement('span');
      dot.className = 'activity-dot ' + (item.type === 'deny' ? 'deny' : 'allow');
      dot.setAttribute('aria-hidden', 'true');
      const info = document.createElement('div');
      const name = document.createElement('strong');
      name.textContent = item.nameKey ? t(item.nameKey) : item.name;
      const detail = document.createElement('small');
      detail.textContent = item.site + ' · ' + t(directionKey(item.direction));
      info.append(name, detail);
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = item.type === 'deny' ? '×' : (item.type === 'warn' ? '↻' : '✓');
      row.append(dot, info, icon);
      container.append(row);
    });
  }
  function renderDemoResult() {
    const result = state.currentResult;
    if (!result) return;
    const panel = $('#demoResult');
    panel.className = 'demo-result ' + result.type;
    $('#demoResultIcon').textContent = result.icon;
    $('#demoResultTitle').textContent = t(result.titleKey);
    $('#demoResultText').textContent = t(result.textKey);
    $('#demoName').textContent = result.nameKey ? t(result.nameKey) : result.name;
    $('#demoSite').textContent = result.site;
    $('#demoDirection').textContent = t(directionKey(result.direction));
  }
  function runDemo() {
    const input = $('#demoInput');
    const id = input.value.trim().toUpperCase();
    const badge = demoBadges[id];
    let result;
    if (!badge) {
      result = { type: 'deny', icon: '×', titleKey: 'result_unknown', textKey: 'result_unknown_text', nameKey: 'unknown_badge', site: '—', direction: state.direction };
      state.counts.denied += 1;
    } else if (badge.status === 'expired') {
      result = { type: 'deny', icon: '×', titleKey: 'result_expired', textKey: 'result_expired_text', name: badge.name, site: badge.site, direction: state.direction };
      state.counts.denied += 1;
    } else if (badge.status === 'repeated') {
      result = { type: 'warn', icon: '↻', titleKey: 'result_repeated', textKey: state.direction === 'IN' ? 'result_repeated_in_text' : 'result_repeated_out_text', name: badge.name, site: badge.site, direction: state.direction };
      state.counts.allowed += 1;
    } else {
      result = { type: 'allow', icon: '✓', titleKey: state.direction === 'IN' ? 'result_entry_allowed' : 'result_exit_allowed', textKey: state.direction === 'IN' ? 'result_valid_in_text' : 'result_valid_out_text', name: badge.name, site: badge.site, direction: state.direction };
      state.counts.allowed += 1;
    }
    if (state.direction === 'IN') state.counts.entries += 1;
    else state.counts.exits += 1;
    state.currentResult = result;
    state.activity.unshift({ name: result.name, nameKey: result.nameKey, site: result.site, direction: result.direction, type: result.type });
    state.activity = state.activity.slice(0, 5);
    renderDemoResult();
    renderMetrics();
    renderActivity();
  }
  function selectBadge(button) {
    $$('.demo-badge-choice').forEach((choice) => choice.classList.remove('active'));
    button.classList.add('active');
    state.selectedBadge = button.dataset.badge;
    $('#demoInput').value = state.selectedBadge;
    runDemo();
  }
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'fr';
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      const value = (translations[state.lang] && translations[state.lang][key]) || fr[key] || originalText.get(element) || key;
      element.textContent = value;
    });
    $$('[data-i18n-html]').forEach((element) => {
      const key = element.dataset.i18nHtml;
      const value = (translations[state.lang] && translations[state.lang][key]) || fr[key] || originalHtml.get(element) || key;
      element.innerHTML = value;
    });
    $$('[data-lang]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === state.lang)));
    const menuToggle = $('.menu-toggle');
    const navigation = $('#main-navigation');
    if (menuToggle && navigation) menuToggle.setAttribute('aria-label', t(navigation.classList.contains('open') ? 'menu_close' : 'menu_open'));
    updateProfileNote();
    renderDemoResult();
    renderActivity();
    renderTour();
    safeSet('assicore-lang', state.lang);
  }
  function renderTour() {
    const overlay = $('#tourOverlay');
    if (!overlay) return;
    const slide = tourSlides[state.tourIndex];
    $('#tourStepLabel').textContent = t('tour_step', { current: state.tourIndex + 1, total: tourSlides.length });
    $('#tourIcon').textContent = slide.icon;
    $('#tourTitle').textContent = t(slide.titleKey);
    $('#tourText').textContent = t(slide.textKey);
    $('#tourProgress').style.width = ((state.tourIndex + 1) / tourSlides.length * 100) + '%';
    $('#prevTour').textContent = '← ' + t('tour_prev');
    $('#nextTour').textContent = state.tourIndex === tourSlides.length - 1 ? t('tour_finish') : t('tour_next') + ' →';
  }
  function openTour() {
    lastFocusedElement = document.activeElement;
    state.tourIndex = 0;
    $('#tourOverlay').hidden = false;
    document.body.style.overflow = 'hidden';
    renderTour();
    $('#closeTour').focus();
  }
  function hideTour() {
    $('#tourOverlay').hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
  }
  function changeTour(step) {
    state.tourIndex = Math.max(0, Math.min(tourSlides.length - 1, state.tourIndex + step));
    renderTour();
  }
  function updateStoryProgress() {
    const section = $('#parcours');
    const progress = $('#storyProgress');
    if (!section || !progress) return;
    const rect = section.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
    progress.style.width = (ratio * 100) + '%';
  }
  async function checkForUpdates(manual) {
    try {
      const response = await fetch('version-controle.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('Version file unavailable');
      const data = await response.json();
      if (data.version && data.version !== '1.3.1') showToast(t('update_available', { version: data.version }));
      else if (manual) showToast(t('update_current'));
    } catch (error) {
      if (manual) showToast(t('update_error'));
    }
  }
  function setupMenu() {
    const toggle = $('.menu-toggle');
    const nav = $('#main-navigation');
    if (!toggle || !nav) return;
    const setMenu = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', t(open ? 'menu_close' : 'menu_open'));
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    $$('a', nav).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', (event) => {
      if (window.innerWidth <= 760 && nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
  }
  function setupInteractions() {
    $$('[data-lang]').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
    $$('.profile-chip').forEach((button) => button.addEventListener('click', () => {
      state.profile = button.dataset.profile;
      $$('.profile-chip').forEach((chip) => chip.classList.remove('active'));
      button.classList.add('active');
      updateProfileNote();
    }));
    $$('.demo-badge-choice').forEach((button) => button.addEventListener('click', () => selectBadge(button)));
    $('#runDemo').addEventListener('click', runDemo);
    $('#demoInput').addEventListener('keydown', (event) => { if (event.key === 'Enter') runDemo(); });
    $('#demoQr').addEventListener('click', runDemo);
    $('#heroDemoButton').addEventListener('click', () => {
      $('#demo').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(runDemo, 450);
    });
    $$('[data-direction]').forEach((button) => button.addEventListener('click', () => {
      state.direction = button.dataset.direction;
      $$('[data-direction]').forEach((choice) => choice.classList.remove('active'));
      button.classList.add('active');
      runDemo();
    }));
    $('#startTour').addEventListener('click', openTour);
    $('#closeTour').addEventListener('click', hideTour);
    $('#prevTour').addEventListener('click', () => changeTour(-1));
    $('#nextTour').addEventListener('click', () => {
      if (state.tourIndex === tourSlides.length - 1) hideTour();
      else changeTour(1);
    });
    $('#tourOverlay').addEventListener('click', (event) => { if (event.target === $('#tourOverlay')) hideTour(); });
    document.addEventListener('keydown', (event) => {
      if ($('#tourOverlay').hidden) return;
      if (event.key === 'Escape') hideTour();
      if (event.key === 'ArrowRight') changeTour(1);
      if (event.key === 'ArrowLeft') changeTour(-1);
    });
    $('#checkUpdates').addEventListener('click', () => checkForUpdates(true));
    $('#installPwa').addEventListener('click', async () => {
      if (!deferredInstallPrompt) {
        showToast(t('install_manual'));
        return;
      }
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice.outcome === 'accepted') showToast(t('install_success'));
      deferredInstallPrompt = null;
    });
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
    });
    window.addEventListener('appinstalled', () => showToast(t('install_success')));
  }
  function setupRevealAndProgress() {
    document.documentElement.classList.add('js');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
      }, { threshold: 0.15 });
      $$('.story-step').forEach((step) => observer.observe(step));
    } else {
      $$('.story-step').forEach((step) => step.classList.add('is-visible'));
    }
    window.addEventListener('scroll', updateStoryProgress, { passive: true });
    updateStoryProgress();
  }
  function setupServiceWorker() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* The site still works without PWA support. */ });
    });
    setInterval(() => checkForUpdates(false), 60000);
  }
  function initAiNeuralAnimation() {
    const canvas = $('#aiNeuralCanvas');
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const status = $('#aiStatus');
    const statusText = $('#aiStatusText');
    const button = $('#aiScanButton');
    let width = 0, height = 0, nodes = [], edges = [], running = false, frame = null, pulseUntil = 0, inView = true, statusTimer = null;
    const random = (min, max) => min + Math.random() * (max - min);
    function buildNetwork() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width < 340 ? 18 : 26;
      nodes = Array.from({ length: count }, () => ({
        x: random(20, Math.max(21, width - 20)), y: random(20, Math.max(21, height - 20)),
        vx: random(-.16, .16), vy: random(-.16, .16), r: random(1.5, 3.4), phase: random(0, Math.PI * 2)
      }));
      edges = [];
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i], b = nodes[j];
          if (Math.hypot(a.x - b.x, a.y - b.y) < Math.max(115, width * .32)) edges.push({ a: i, b: j, phase: Math.random() });
        }
      }
    }
    function draw(time) {
      context.clearRect(0, 0, width, height);
      const pulse = Math.max(0, pulseUntil - time);
      nodes.forEach((node) => {
        if (!reducedMotion) {
          node.x += node.vx; node.y += node.vy;
          if (node.x < 10 || node.x > width - 10) node.vx *= -1;
          if (node.y < 10 || node.y > height - 10) node.vy *= -1;
        }
      });
      edges.forEach((edge) => {
        const a = nodes[edge.a], b = nodes[edge.b];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > width * .42) return;
        const alpha = Math.max(.05, .28 - distance / (width * 1.8));
        context.strokeStyle = `rgba(98, 214, 255, ${alpha})`;
        context.lineWidth = 1;
        context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(b.x, b.y); context.stroke();
        if (!reducedMotion) {
          const progress = (time * .00007 + edge.phase) % 1;
          context.fillStyle = 'rgba(237, 199, 108, .85)';
          context.beginPath(); context.arc(a.x + (b.x - a.x) * progress, a.y + (b.y - a.y) * progress, 1.8, 0, Math.PI * 2); context.fill();
        }
      });
      nodes.forEach((node) => {
        const glow = .35 + .25 * Math.sin(time * .002 + node.phase);
        context.fillStyle = `rgba(98, 214, 255, ${glow})`;
        context.beginPath(); context.arc(node.x, node.y, node.r * 2.8, 0, Math.PI * 2); context.fill();
        context.fillStyle = '#edc76c';
        context.beginPath(); context.arc(node.x, node.y, node.r, 0, Math.PI * 2); context.fill();
      });
      const centerX = width / 2, centerY = height / 2;
      context.strokeStyle = `rgba(213, 169, 68, ${.14 + pulse / 1800 * .35})`;
      context.lineWidth = 1;
      context.beginPath(); context.arc(centerX, centerY, 75 + Math.sin(time * .001) * 5, 0, Math.PI * 2); context.stroke();
      if (pulse > 0) {
        const progress = 1 - pulse / 1800;
        context.strokeStyle = `rgba(237, 199, 108, ${pulse / 1800})`;
        context.lineWidth = 2;
        context.beginPath(); context.arc(centerX, centerY, 30 + progress * 180, 0, Math.PI * 2); context.stroke();
      }
    }
    function loop(time) { if (!running) return; draw(time); frame = requestAnimationFrame(loop); }
    function start() { if (reducedMotion || running || !inView || document.hidden) return; running = true; frame = requestAnimationFrame(loop); }
    function stop() { running = false; if (frame !== null) cancelAnimationFrame(frame); frame = null; }
    function resize() { buildNetwork(); draw(performance.now()); }
    resize();
    if (reducedMotion) draw(0); else start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        if (inView) start(); else stop();
      }, { threshold: .05 });
      observer.observe(canvas.parentElement);
    }
    if (button && status && statusText) {
      button.addEventListener('click', () => {
        pulseUntil = performance.now() + 1800;
        status.classList.add('running');
        statusText.textContent = t('ai_running');
        button.classList.add('is-running');
        clearTimeout(statusTimer);
        statusTimer = setTimeout(() => {
          status.classList.remove('running');
          statusText.textContent = t('ai_done');
          button.classList.remove('is-running');
        }, 1800);
        if (reducedMotion) draw(performance.now());
      });
    }
  }
  function init() {
    const savedLanguage = safeGet('assicore-lang');
    state.currentResult = { type: 'allow', icon: '✓', titleKey: 'result_entry_allowed', textKey: 'result_valid_in_text', name: 'Awa Koné', site: 'Site Central', direction: 'IN' };
    $('#year').textContent = new Date().getFullYear();
    setupMenu();
    setupInteractions();
    initAiNeuralAnimation();
    setupRevealAndProgress();
    renderMetrics();
    renderDemoResult();
    renderActivity();
    applyLanguage(savedLanguage === 'en' ? 'en' : 'fr');
    setupServiceWorker();
  }
  init();
})();
