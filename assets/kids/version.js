/* Which version opens (2026-12-26): «صغار» (kids.html, pictures and no reading) or «كبار» (index.html, teens and adults).
 * Loaded right after suite-child.js in both pages, before anything is drawn.
 * - The age group on the clinic board decides: child → «صغار», teen or adult → «كبار». A family always gets that version;
 *   without an age it gets «صغار».
 * - The therapist gets the version of the child open in «عيادتي», unless they pressed the other version (?mode=older|kids).
 *   Without a child, the last choice on this device. */
(function () {
    var here = /kids\.html$/.test(location.pathname) ? 'kids' : 'older', asked = new URLSearchParams(location.search).get('mode'), C = window.SuiteChild;
    function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
    var hub = read('speech-hub-child-v1'), group = C ? (C.family ? C.active().group : hub && hub.name ? C.of(hub.name).group : '') : '', want = '';
    if (!(C && C.family) && (asked === 'kids' || asked === 'older')) { try { localStorage.setItem('ff-mode', asked); } catch (e) {} want = asked; }
    else if (group) want = group === 'child' ? 'kids' : 'older';
    else if (C && C.family) want = 'kids';
    else try { want = localStorage.getItem('ff-mode') || ''; } catch (e) {}
    window.FF_VERSION = { chosen: !!want, fixed: !!(C && C.family) };
    if (want && want !== here) location.replace((want === 'kids' ? 'kids.html' : 'index.html') + location.hash);
})();
