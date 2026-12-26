
// three.min.js 0.160 prints a notice about its own build format every time it loads. The version is pinned on purpose,
// so that one line is dropped and the console stays free for real problems.
(function () { var w = console.warn; window.__warn = w; console.warn = function (m) { if (typeof m === 'string' && m.indexOf('build/three.min.js') > -1) return; w.apply(console, arguments); }; })();
