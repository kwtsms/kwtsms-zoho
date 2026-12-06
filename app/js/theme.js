/*
FILE:      app/js/theme.js
CREATED:   2026-12-06 09:10 +03
TASK:      #2225
AUTHOR:    M Alhassoun
WHAT:      Follows the Zoho CRM Day/Night theme: sets html[data-kwt-theme="dark"|"light"] so css/style.css tokens switch.
WHY:       Widgets render inside Zoho CRM, which has Night mode; hard-coded light colours looked wrong there.
USAGE:     Loaded after the Zoho SDK. Call KwtTheme.refresh() once ZOHO.embeddedApp.init() has resolved; it also re-reads on window focus.
DEPENDS:   Zoho Embedded JS SDK 1.4+ (ZOHO.CRM.CONFIG.getUserPreference, added in 1.4). Without it the light default stays.
*/
var KwtTheme = (function() {
    'use strict';

    function apply(dark) {
        document.documentElement.setAttribute('data-kwt-theme', dark ? 'dark' : 'light');
    }

    // The response shape is not documented in the public SDK notes ("Get current user's theme (Day/Night)"),
    // so match on the serialised value: only "night" means dark ("Day" has a Dark variant, so never match "dark").
    function isNight(resp) {
        var s;
        try { s = (typeof resp === 'string') ? resp : JSON.stringify(resp); } catch (e) { return false; }
        s = String(s || '').toLowerCase();
        if (s.indexOf('night') !== -1) return true;
        if (s.indexOf('auto') !== -1 && window.matchMedia) return window.matchMedia('(prefers-color-scheme: dark)').matches;
        return false;
    }

    function refresh() {
        if (typeof ZOHO === 'undefined' || !ZOHO.CRM || !ZOHO.CRM.CONFIG || typeof ZOHO.CRM.CONFIG.getUserPreference !== 'function') return;
        try {
            ZOHO.CRM.CONFIG.getUserPreference().then(function(r) { apply(isNight(r)); }, function() {});
        } catch (e) { /* keep current theme */ }
    }

    window.addEventListener('focus', refresh);
    return { refresh: refresh, apply: apply };
})();
