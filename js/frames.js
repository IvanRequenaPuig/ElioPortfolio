
// Each project has one flat print for fallback and an optional set of layers
// for its scrollable view. Both use the same 1600 x 1000 design coordinates.
(function () {
  'use strict';
  var FW = 1600, FH = 1000;
  function F(w, px, fam, st) { return (st ? st + ' ' : '') + w + ' ' + px + 'px ' + fam; }
  function text(g, s, x, y, font, color, ls, align) {
    g.font = font; g.fillStyle = color; g.textAlign = align || 'left'; g.textBaseline = 'alphabetic';
    if ('letterSpacing' in g) g.letterSpacing = (ls || 0) + 'px';
    g.fillText(s, x, y);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
  }
  function cover(g, img, x, y, w, h, fx, fy) {
    if (!img) return;
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, ir = iw / ih, r = w / h, sw, sh, sx, sy;
    if (ir > r) { sh = ih; sw = sh * r; sx = (iw - sw) * (fx == null ? 0.5 : fx); sy = 0; }
    else { sw = iw; sh = sw / r; sx = 0; sy = (ih - sh) * (fy == null ? 0.5 : fy); }
    g.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }
  var S = 1;   // build scale: the pinned full-bleed frame is drawn at twice the size so it stays sharp
  function make(bg) { var c = document.createElement('canvas'); c.width = FW * S; c.height = FH * S; var g = c.getContext('2d'); g.scale(S, S); g.fillStyle = bg; g.fillRect(0, 0, FW, FH); return c; }
  function hash(n) { var h = Math.sin(n * 127.1) * 43758.5453; return h - Math.floor(h); }
  function lines(g, arr, x, y, lh, font, color, ls) { arr.forEach(function (s, i) { text(g, s, x, y + i * lh, font, color, ls); }); }

  // Maison Verre: centred house mark, the vase on the left half, the breath counter. Tenor Sans.
  var TENOR = '"Tenor Sans", sans-serif';
  function verre(shot, ph) {
    var c = make('#f1ece3'), g = c.getContext('2d'), ink = '#2b1e14';
    cover(g, shot, 0, 0, 820, FH, ph ? ph.fx : 0.5, ph ? ph.fy : 0.45);
    text(g, 'Maison Verre', 900, 86, F(400, 30, TENOR), ink, 0.5);
    ['L’atelier', 'Pièces', 'Visiter'].forEach(function (s, i) { text(g, s, 1190 + i * 112, 84, F(400, 21, TENOR), ink, 0.5); });
    text(g, 'FR', 1540, 84, F(400, 21, TENOR), 'rgba(43,30,20,.6)', 0.5, 'right');
    g.fillStyle = 'rgba(43,30,20,.16)'; g.fillRect(900, 118, 640, 1);
    lines(g, ['Le four', 'ne s’éteint', 'jamais.'], 900, 360, 92, F(400, 84, TENOR), ink, -2);
    lines(g, ['Une visite de l’atelier', 'au rythme d’un souffle.'], 902, 640, 38, F(400, 27, TENOR), 'rgba(43,30,20,.78)');
    var cx = 960, cy = 840;
    g.strokeStyle = 'rgba(43,30,20,.2)'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 52, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#c4581b'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 52, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.62); g.stroke();
    text(g, 'Expirez', cx, cy + 7, F(400, 19, TENOR), ink, 0, 'center');
    text(g, 'Salle 03 / 07, le four', 1040, 848, F(400, 22, TENOR), 'rgba(43,30,20,.75)', 0);
    return c;
  }

  // Maison Verre, Salle 03. Coordinates stay in the same 1600 × 1000 space as
  // the other prints. The static print, colour samples and parallax agree.
  function verreEclipse(glass, compact) {
    const page = make('#f8f1e4'), g = page.getContext('2d');
    const ink = '#35190e', accent = '#aa310e', serif = 'Baskerville, "Bodoni 72", "Times New Roman", serif';
    const sans = '"Hanken Grotesk", Arial, sans-serif';
    const artW = 820;
    const bounds = [54, 52, 707, 884];
    const foot = bounds[1] + bounds[3] * .95;
    const layerScale = Math.min(S, 1.5);
    function layer(w,h) {
      const c = document.createElement('canvas');
      c.width = Math.round(w * layerScale); c.height = Math.round(h * layerScale);
      const p = c.getContext('2d'); p.scale(c.width/w, c.height/h);
      return p;
    }
    function ramp(gradient, stops) {
      for (const [pos, color] of stops) gradient.addColorStop(pos, color);
      return gradient;
    }
    function pool(ctx,x,y,w,h,angle,stops) {
      ctx.save(); ctx.translate(x,y); ctx.rotate(angle); ctx.scale(w,h);
      ctx.fillStyle = ramp(ctx.createRadialGradient(0,0,0,0,0,1),stops);
      ctx.fillRect(-1,-1,2,2); ctx.restore();
    }

    // Pale plaster. Afternoon light projected through the round kiln window.
    const wall = g.createLinearGradient(0,610,850,245);
    g.fillStyle = ramp(wall,[[0,'#86664f'],[.34,'#cda781'],[.72,'#ecd9be'],[1,'#f8f1e4']]);
    g.fillRect(0,0,FW,FH);
    pool(g,305,591,459,459,0,[[0,'#ffcb77'],[.71,'#ffdfa7'],[.95,'#fff4d9'],[.99,'#fff5daea'],[1,'#fff7df00']]);
    const floor = g.createLinearGradient(0,686,0,FH);
    g.fillStyle = ramp(floor,[[0,'#e9cba600'],[.05,'#e9cba654'],[.14,'#ffefd3b0'],[1,'#fff9ea']]);
    g.fillRect(0,685,FW,315);
    const falloff=g.createLinearGradient(620,0,803,0);
    g.fillStyle = ramp(falloff,[[0,'#f8f1e400'],[1,'#f8f1e4']]);
    g.fillRect(620,0,980,FH);

    // One tile of fine grain. Avoid a full-resolution per-pixel pass.
    const tile = document.createElement('canvas'); tile.width = tile.height = 192;
    const p = tile.getContext('2d'), pixels = p.createImageData(192,192);
    for (let i=0; i<pixels.data.length; i+=4) {
      const value = hash(i+7)>.5 ? 255 : 0;
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=value;
      pixels.data[i+3]=hash(i+1)*16;
    }
    p.putImageData(pixels,0,0);
    g.fillStyle = g.createPattern(tile,'repeat'); g.fillRect(0,0,FW,FH);

    // One bent stroke repeated around the hollow of the glass.
    function breath(x,y,r,count,width,color) {
      g.save(); g.translate(x,y); g.strokeStyle=color; g.lineWidth=width;
      for(let i=0;i<count;i++){
        g.rotate(2*Math.PI/count); g.beginPath();
        g.ellipse(.37*r,0,.606*r,.343*r,-.44,0,Math.PI*2); g.stroke();
      }
      g.restore();
    }
    g.lineWidth = 2.6; g.strokeStyle = ink;
    for (let i=0; i<5; i++) {
      g.beginPath(); g.ellipse(94+i*1.9,78,30-i*5.1,32-i*1.95,.54,0,Math.PI*2); g.stroke();
    }
    text(g,'Maison Verre',143,93,F(400,51,serif),ink,-1.8);
    const nav=F(500,compact ? 40 : 27,sans);
    for (const [label,x] of [['L’atelier',878],['Pièces',1076],['Visiter',1250],['FR',compact ? 1465 : 1477]]) {
      text(g,label,x,compact ? 90 : 86,nav,ink,-.55);
    }
    g.fillStyle=accent; g.beginPath(); g.arc(856,77,5,0,2*Math.PI); g.fill();

    // Keep the longest line inside the artboard on systems without Baskerville.
    g.font = F(400,158,serif);
    const width = g.measureText('ne s’éteint').width;
    const display = F(400,Math.min(158, 158*670/width),serif);
    lines(g,['Le four','ne s’éteint','jamais.'],841,317,131,display,ink,-4.7);
    lines(g,['Une visite de l’atelier','au rythme d’un souffle.'],849,698,compact ? 46 : 40,F(400,compact ? 42 : 33,sans),ink,-.85);
    breath(907,884,62,24,1.35,accent);
    const base = compact ? 896 : 893;
    text(g,'Expirez',995,base,F(500,compact ? 37 : 26,sans),accent,-.45);
    text(g,'Salle 03 / 07, le four',1511,base,F(400,compact ? 35 : 24,sans),ink,-.3,'right');
    const ruleStart=compact ? 1144 : 1118, ruleWidth=compact ? 30 : 165;
    g.fillStyle='#35190e48'; g.fillRect(ruleStart,884,ruleWidth,1.7);
    g.fillStyle=accent; g.fillRect(ruleStart,883.75,ruleWidth*3/7,2.2);

    // The light is separate from the piece, so the camera can see past it.
    const room = layer(artW,FH);
    room.drawImage(page,0,0,artW*S,FH*S,0,0,artW,FH);
    const shadowTop = 778, shadow = layer(artW,FH-shadowTop);
    shadow.translate(0,-shadowTop);
    pool(shadow,435,foot+1,292,34,0,[[0,'#55200ac0'],[.5,'#813a163b'],[1,'#ad6f2a00']]);

    // Project through a finite light source. All rays meet at the foot,
    // and diverge towards the lip. Bake this once, even while scrolling.
    const penumbra = document.createElement('canvas');
    penumbra.width=artW; penumbra.height=FH-shadowTop;
    const sun=penumbra.getContext('2d');
    sun.translate(404,foot-shadowTop);
    sun.transform(.46,.165,-.345,.075,0,0);
    sun.drawImage(glass,bounds[0]-404,bounds[1]-foot,bounds[2],bounds[3]);
    sun.globalCompositeOperation='source-atop';
    sun.fillStyle='#48200c88'; sun.fillRect(-500,-900,1000,1050);
    shadow.save();
    shadow.translate(404,foot);
    shadow.globalCompositeOperation='lighter';
    const rays=23;
    shadow.globalAlpha=.59/rays;
    for(let i=0;i<rays;i++) {
      const a=i*2.39996,r=.037*Math.sqrt((i+.5)/rays);
      shadow.save();
      shadow.transform(1+r*Math.cos(a),r*.66*Math.sin(a),0,1,0,0);
      shadow.drawImage(penumbra,-404,shadowTop-foot);
      shadow.restore();
    }
    shadow.restore();
    pool(shadow,545,foot-24,213,62,-.06,[[0,'#ffbf3bbd'],[.39,'#ff892c5d'],[1,'#f7671900']]);
    shadow.save(); shadow.translate(409,foot-6); shadow.rotate(-.077); shadow.scale(1,.26);
    shadow.globalCompositeOperation='screen';
    for(let i=0;i<48;i++) {
      const u=i/47, y=hash(3+i)*13;
      shadow.lineWidth=1+hash(i)*7; shadow.strokeStyle='rgba(255,190,82,'+(.032+.119*hash(i+15))+')';
      shadow.beginPath(); shadow.moveTo(17,-66+u*115);
      shadow.bezierCurveTo(163,-1+y-u*128,105+u*63,145-163*u,254-u*59,42+y-80*u);
      shadow.bezierCurveTo(292-u*43,-30+y-60*u,165-67*u,-172,118,-74+u*70);
      shadow.stroke();
    }
    shadow.restore();
    pool(shadow,405,foot-4,146,20,0,[[0,'#2f1005fa'],[.54,'#531e08da'],[.77,'#9b410b4a'],[1,'#9c350000']]);
    g.drawImage(shadow.canvas,0,shadowTop,artW,FH-shadowTop);
    g.drawImage(glass,...bounds);
    const lx=artW/FW, edge=.703;
    page.glassLayers = {
      i:0, images:[room.canvas,shadow.canvas,glass],
      depthArt: {
        rects:[[0,0,artW,FH],[0,shadowTop,artW,FH-shadowTop],bounds],
        pivot:[404,foot], travel:136, rise:-50, sway:52, roll:.073, lean:-.015, bob:0, glint:.11
      },
      rects:[[0,0,1,1],[0,shadowTop/FH,1,1-shadowTop/FH],
        [bounds[0]/artW,bounds[1]/FH,bounds[2]/artW,bounds[3]/FH]],
      crop:[0,0,1,1], lx,edge,dv:(foot/FH-edge)/(1-edge)
    };
    return page;
  }

  // Halden: a product page with nothing else on it. Hanken Grotesk, a strict two-column grid.
  var HANKEN = '"Hanken Grotesk", sans-serif';
  function halden(shot) {
    var c = make('#ebeae6'), g = c.getContext('2d'), ink = '#1b1b1c';
    cover(g, shot, 60, 130, 820, 820, 0.5, 0.5);
    text(g, 'Halden', 60, 80, F(700, 30, HANKEN), ink, -0.6);
    ['Watches', 'Workshop', 'Journal'].forEach(function (s, i) { text(g, s, 960 + i * 150, 80, F(500, 21, HANKEN), ink); });
    text(g, 'Bag 0', 1540, 80, F(500, 21, HANKEN), ink, 0, 'right');
    var x = 960;
    text(g, 'Watches / Model 2', x, 300, F(500, 20, HANKEN), '#6d6d6e', 0);
    lines(g, ['Model 2', 'Graphite'], x, 380, 70, F(600, 66, HANKEN), ink, -2);
    lines(g, ['Steel, 38 mm. Wound by hand,', 'once a day.'], x, 500, 32, F(400, 24, HANKEN), '#4a4a4b');
    text(g, 'CHF 6 400', x, 582, F(600, 22, HANKEN), ink);
    g.fillStyle = ink; g.fillRect(x, 616, 400, 62);
    text(g, 'Reserve one of forty', x + 200, 655, F(600, 21, HANKEN), '#ebeae6', 0, 'center');
    [['Movement', 'H-02, manual'], ['Power reserve', '52 hours'], ['Made this year', '40']].forEach(function (r, i) {
      var y = 760 + i * 46; g.fillStyle = 'rgba(27,27,28,.14)'; g.fillRect(x, y - 30, 580, 1);
      text(g, r[0], x, y, F(400, 20, HANKEN), '#6d6d6e'); text(g, r[1], x + 580, y, F(600, 20, HANKEN), ink, 0, 'right');
    });
    return c;
  }

  // Stillness Atlas: an editorial map with a vertical nav. Epilogue.
  var EPI = '"Epilogue", sans-serif';
  function atlas() {
    var c = make('#efe8dc'), g = c.getContext('2d'), ink = '#2a1d16', rust = '#8a3a1e';
    var hills = [[980, 420, 260], [1260, 650, 200], [760, 760, 170], [1300, 250, 150], [620, 330, 120]];
    function H(x, y) { var h = 0; hills.forEach(function (k) { var dx = (x - k[0]) / k[2], dy = (y - k[1]) / k[2]; h += Math.exp(-(dx * dx + dy * dy) * 1.3); }); return h + 0.06 * Math.sin(x * 0.011 + y * 0.007); }
    var step = 5, gx0 = 420, gy0 = 60, NX = Math.ceil((FW - 20 - gx0) / step) + 2, NY = Math.ceil((FH - 20 - gy0) / step) + 2, HG = new Float32Array(NX * NY);
    for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) HG[j * NX + i] = H(gx0 + i * step, gy0 + j * step);   // the terrain once, every level reads it
    for (var lv = 0.12; lv < 1.7; lv += 0.08) {
      var major = Math.round(lv / 0.08) % 5 === 0;
      g.strokeStyle = major ? 'rgba(138,58,30,.6)' : 'rgba(138,58,30,.26)'; g.lineWidth = major ? 1.8 : 1.1; g.lineCap = 'round';
      g.beginPath();
      for (var jy = 0; jy < NY - 1; jy++) for (var ix = 0; ix < NX - 1; ix++) {
        var x = gx0 + ix * step, y = gy0 + jy * step, h0 = HG[jy * NX + ix];
        var v0 = h0, v1 = HG[jy * NX + ix + 1], v2 = HG[(jy + 1) * NX + ix + 1], v3 = HG[(jy + 1) * NX + ix], pts = [];
        function cross(va, vb, xa, ya, xb, yb) { if ((va > lv) !== (vb > lv)) { var t = (lv - va) / (vb - va); pts.push([xa + (xb - xa) * t, ya + (yb - ya) * t]); } }
        cross(v0, v1, x, y, x + step, y); cross(v1, v2, x + step, y, x + step, y + step); cross(v2, v3, x + step, y + step, x, y + step); cross(v3, v0, x, y + step, x, y);
        if (pts.length >= 2) { g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); }
        if (pts.length === 4) { g.moveTo(pts[2][0], pts[2][1]); g.lineTo(pts[3][0], pts[3][1]); }
      }
      g.stroke();
    }
    var places = [[1000, 410, 'Coire Gabhail', '19 dB'], [1180, 640, 'Inner Sound', '27 dB'], [760, 760, 'Rannoch, 2 a.m.', '21 dB'], [1250, 255, 'Ben Hope', '16 dB'], [610, 320, 'Loch Coruisk', '18 dB']];
    places.forEach(function (p, i) {
      g.fillStyle = i === 0 ? rust : '#efe8dc'; g.beginPath(); g.arc(p[0], p[1], 10, 0, Math.PI * 2); g.fill();
      g.strokeStyle = rust; g.lineWidth = 2; g.stroke();
      text(g, p[2], p[0] + 20, p[1] - 2, F(600, 21, EPI), ink); text(g, p[3], p[0] + 20, p[1] + 22, F(400, 19, EPI), 'rgba(42,29,22,.6)');
    });
    g.fillStyle = 'rgba(42,29,22,.12)'; g.fillRect(380, 0, 1, FH);
    text(g, 'Stillness', 48, 96, F(600, 30, EPI), ink, -0.6); text(g, 'Atlas', 48, 130, F(300, 30, EPI), ink, -0.6);
    ['Places', 'Listen', 'Recordings', 'About'].forEach(function (s, i) { text(g, s, 48, 230 + i * 38, F(i === 0 ? 600 : 400, 22, EPI), ink); });
    lines(g, ['Forty-one places in', 'Scotland where the', 'loudest thing is', 'the wind.'], 48, 520, 36, F(300, 30, EPI), ink, -0.5);
    lines(g, ['Recorded at dawn,', 'one take each.'], 48, 690, 30, F(400, 21, EPI), 'rgba(42,29,22,.7)');
    g.fillStyle = rust;
    for (var w = 0; w < 70; w++) { var hh = 4 + Math.abs(Math.sin(w * 0.37) * Math.sin(w * 0.11 + 1)) * 30 * (0.4 + hash(w) * 0.6); g.fillRect(48 + w * 4.4, 880 - hh / 2, 2.2, hh); }
    text(g, '▶  03:12, Coire Gabhail', 48, 944, F(500, 20, EPI), ink);
    return c;
  }

  // Mistral, three continuous projections seen from the entrance.
  var SORA = '"Sora", sans-serif';
  function orbital() {
    var c=make('#070e1e'), g=c.getContext('2d');
    function height(x) {return (x<400||x>1200) ? .87+Math.abs(800-x)*.00045 : 1.05;}
    function wall(reflect) {
      for(var n=0;n<172;n++){
        g.beginPath();
        var z=n/172;
        for(var x=-20;x<=1620;x+=5){
          var t=x/1600, w=Math.sin(8*t+z*.96+2.2)+.46*Math.sin(17*t-1.3*z)+.21*Math.sin(t*31+1.8*z);
          var y=(w*91+(z-.5)*190+Math.cos(17*z+t*7)*17)*height(x);
          var at=reflect?824-y*.24:495+y;
          if(x===-20)g.moveTo(x,at);else g.lineTo(x,at);
        }
        g.strokeStyle=n%19===0?'#c8f4ff':n%3===0?'#5299ff':'#2f6fff';
        g.lineWidth=n%19===0?1.9:1.25;
        g.globalAlpha=reflect?.093:.58;
        g.stroke();
      }
      g.globalAlpha=1;
    }
    var light=g.createRadialGradient(865,460,15,820,440,730);
    light.addColorStop(0,'#174995'); light.addColorStop(.61,'#0b2651'); light.addColorStop(1,'#020810');
    g.fillStyle=light;g.fillRect(0,0,1600,1000);
    g.globalCompositeOperation='lighter';wall(false);wall(true);
    g.globalCompositeOperation='source-over';
    g.fillStyle='rgba(3,8,21,.28)'; g.fillRect(0,0,400,1000);g.fillRect(1200,0,400,1000);
    g.fillStyle='rgba(3,8,21,.56)';
    g.beginPath();g.moveTo(0,891);g.lineTo(400,748);g.lineTo(1200,748);g.lineTo(1600,891);g.lineTo(1600,1000);g.lineTo(0,1000);g.fill();
    text(g,'Mistral',60,126,F(300,92,SORA),'#f1f8ff',-5);
    text(g,'Marseille, 2022',1530,95,F(400,25,SORA),'#e6efff',0,'right');
    text(g,'VENT  /  43°17′ N   05°22′ E',65,941,'22px "IBM Plex Mono"','#bedaf7',0);
    text(g,'Projection on three walls',1530,941,F(400,22,SORA),'#e6efff',0,'right');
    return c;
  }

  // Fieldnotes: today's sea, written up at six. IBM Plex Sans Condensed and Plex Mono.
  var PLEXC = '"IBM Plex Sans Condensed", sans-serif', PLEXM = '"IBM Plex Mono", monospace';
  function fieldnotes(shot) {
    var c = make('#0f3a34'), g = c.getContext('2d'), pale = '#dcebe5';
    g.fillStyle = '#f1eee7'; g.fillRect(0, 0, 900, FH);
    cover(g, shot, 0, 0, 900, FH, 0.5, 0.5);
    text(g, 'Fieldnotes', 964, 80, F(500, 28, PLEXC), pale, 0);
    text(g, 'Observatoire, Audierne', 1536, 80, F(400, 21, PLEXC), 'rgba(220,235,229,.7)', 0, 'right');
    var today = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Paris' }).format(new Date());   // it rewrites itself every morning
    text(g, today + ', 06:00', 964, 220, '20px ' + PLEXM, 'rgba(220,235,229,.75)');
    lines(g, ['Long, clean swell from', 'the north-west, the kind', 'that arrives a day after', 'the wind that made it.'], 962, 300, 52, F(400, 42, PLEXC), pale, -0.6);
    [['Swell', '2.1 m at 11 s'], ['Wind', '14 kn NW'], ['Water', '15.8 °C'], ['First light', '07:42']].forEach(function (r, i) {
      var y = 620 + i * 46; g.fillStyle = 'rgba(220,235,229,.18)'; g.fillRect(964, y - 30, 572, 1);
      text(g, r[0], 964, y, '20px ' + PLEXM, 'rgba(220,235,229,.7)'); text(g, r[1], 1536, y, '20px ' + PLEXM, pale, 0, 'right');
    });
    g.strokeStyle = 'rgba(220,235,229,.8)'; g.lineWidth = 2; g.beginPath();
    for (var x = 0; x <= 572; x += 4) { var y = 860 - Math.sin(x / 572 * Math.PI * 3.9 + 0.6) * 30; if (x) g.lineTo(964 + x, y); else g.moveTo(964 + x, y); }
    g.stroke();
    text(g, 'Tide, today', 964, 922, '19px ' + PLEXM, 'rgba(220,235,229,.6)');
    return c;
  }

  // The other four prints. Type and setting are painted once. Keep the object
  // and its contact separate for the 3D gallery, and provide a complete canvas
  // for the thumbnails, the older camera modes and reduced motion.
  function artPrint(name, image, small) {
    const page=make('#f9f5ed'), g=page.getContext('2d');
    const sans='"Hanken Grotesk", Arial, sans-serif';
    const serif='Baskerville, "Times New Roman", serif';
    const mono='"IBM Plex Mono", monospace';
    const font=(size,face=sans,weight=400)=>F(weight,size,face);
    const label=(str,x,y,f,ink,gap=0,align='left')=>text(g,str,x,y,f,ink,gap,align);
    function gradient(brush,stops) {
      for (const [at,col] of stops) brush.addColorStop(at,col);
      return brush;
    }
    function paint(x,y,w,h,fill) { g.fillStyle=fill;g.fillRect(x,y,w,h); }
    function line(x,y,X,Y,ink,w=1) {
      g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=ink;g.lineWidth=w;g.stroke();
    }
    function dot(x,y,r,c) {
      g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill();
    }
    function glow(ctx,x,y,w,h,color,angle=0) {
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(w,h);
      ctx.fillStyle=gradient(ctx.createRadialGradient(0,0,0,0,0,1),[[0,color],[1,color.slice(0,7)+'00']]);
      ctx.fillRect(-1,-1,2,2);ctx.restore();
    }
    function layer(r,scale){
      const c=document.createElement('canvas');
      c.width=Math.round(r[2]*scale); c.height=Math.round(r[3]*scale);
      const ctx=c.getContext('2d');
      ctx.scale(c.width/r[2],c.height/r[3]);ctx.translate(-r[0],-r[1]);return ctx;
    }
    function finish(i,area,footprint,bounds,motion,shadowFn) {
      const room=layer(area,Math.min(S,1.18));
      room.drawImage(page,0,0,FW,FH);
      const shadow=layer(footprint,1);
      shadowFn(shadow);
      g.drawImage(shadow.canvas,...footprint);
      g.drawImage(image,...bounds);
      page.printLayers={i,images:[room.canvas,shadow.canvas,image],
        depthArt:{rects:[area,footprint,bounds],...motion}};
      return page;
    }
    // Fieldnotes. The light on the bottle extends down to the waterline.
    if(name==='fieldnotes'){
      const pale='#eef7e6', mint='#a5dfc1', deep='#00392f';
      paint(0,0,FW,FH,gradient(g.createLinearGradient(100,0,1540,840),[[0,'#155340'],[1,'#033229']]));
      g.save();g.beginPath();g.rect(0,0,818,FH);g.clip();
      paint(0,0,818,FH,gradient(g.createLinearGradient(0,0,0,1000),[
        [0,'#99c9c4'],[.31,'#d8e8d6'],[.535,'#fff2cd'],[.536,'#659693'],[.56,'#a4c8b9'],[.82,'#c1dfc9'],[1,'#6daba2']
      ]));
      glow(g,602,422,440,415,'#fff1b1f0');
      dot(610,405,103,'#fffbe1');
      // Horizontal strokes get longer towards the viewer.
      for(let n=0;n<1300;n++){
        const t=hash(n+12), y=537+464*t*t, x=822*hash(n+83), sun=Math.abs(x-610)<54+hash(n+21)*100;
        const a=(sun ? .35 : .18)*hash(n+57);
        g.globalAlpha=a;
        paint(x,y,(7+71*t)*hash(n+374),1+t*3,sun||hash(n+5)>.5?'#ffffd9':'#045f61');
      }
      g.globalAlpha=1;
      for(let j=0;j<3;j++){
        const y=64+10*j;
        g.beginPath();g.moveTo(54,y);g.bezierCurveTo(79,y-30,96,y+30,122,y);g.strokeStyle=deep;g.lineWidth=4;g.stroke();
      }
      label('Fieldnotes',141,98,'italic 400 71px '+serif,deep,-3.9);
      g.restore();
      const x=878;
      label('Observatoire, Audierne',x,91,font(small?35:31,PLEXC,500),pale,-.4);
      label('06:00',1538,91,font(30,mono),pale,0,'right');
      line(x,132,1538,132,'#a6d6bb95',1.4);
      const today=new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/Paris'}).format(new Date());
      label(today,x,228,font(small?30:26,mono),mint,-.5);
      lines(g,['Long, clean swell from','the north-west, the kind','that arrives a day after','the wind that made it.'],x-2,312,62,font(55,PLEXC),pale,-1.42);
      const rows=[['Swell','2.1 m at 11 s'],['Wind','14 kn NW'],['Water','15.8 °C'],['First light','07:42']];
      rows.forEach(([key,v],i)=>{
        const y=604+i*54;
        line(x,y-37,1538,y-37,'#b8ddc94d',1.5);
        label(key,x,y,font(small?32:28),mint);
        label(v,1538,y,font(small?30:26,mono),pale,0,'right');
      });
      function tide(t){return 856-32*Math.sin(10.7*t-.38)-5*Math.cos(t*13);}
      for(let i=0;i<3;i++){
        g.beginPath();
        for(let j=0;j<=660;j+=3)g.lineTo(x+j,tide(j/660+i*.019)+i*6);
        g.strokeStyle=['#defadb','#bce4cd77','#bce4cd40'][i];g.lineWidth=2.4;g.stroke();
      }
      dot(x+442,tide(442/660),8,'#fff4b9');
      label('Tide, today',x,954,font(26,mono),mint);
      return finish(1,[0,0,818,FH],[58,745,770,255],[68,83,682,852.5],
        {pivot:[409,873],travel:-147,rise:-60,sway:60,roll:-.11,lean:.016,bob:2.3,glint:.11},
        ctx=>{
          glow(ctx,464,881,348,76,'#084d3b77',-.08);
          ctx.save();ctx.translate(409,872);ctx.scale(1,-.43);
          for(let j=0;j<34;j++){
            ctx.save();ctx.beginPath();ctx.rect(-312,-j*9-9,624,9);ctx.clip();
            ctx.globalAlpha=.42*(1-j/34);ctx.drawImage(image,-341+Math.sin(j*2.4)*j*.55,-789,682,852.5);ctx.restore();
          }
          ctx.restore();
          glow(ctx,411,875,213,24,'#003b34ee');
        });
    }
    // Halden. Cut the steel case out against a graduated workshop dial.
    if(name==='halden'){
      const white='#f8f6f0', quiet='#c7c8ca', red='#ff633d', x=923;
      paint(0,0,FW,FH,gradient(g.createLinearGradient(0,0,1530,970),[[0,'#48494c'],[.58,'#191b1e'],[1,'#0e1012']]));
      glow(g,356,365,565,568,'#f5eade72');
      glow(g,583,884,640,255,'#00000062');
      g.save();g.translate(430,531);
      for(let j=0;j<120;j++){
        g.rotate(Math.PI/60);
        const big=j%10===9;
        line(0,-410,0,big?-378:-398,big?'#ffffff90':'#ffffff41',big?3:1.5);
      }
      g.restore();
      for(let j=0;j<5;j++)paint(55+j*10,54+(j%2)*8,5,40-16*(j%2),j===2?red:white);
      label('Halden',122,96,font(63,sans,600),white,-3.6);
      const nav=font(small?33:28,sans,500);
      label('Watches',x,86,nav,white,-.55);label('Workshop',1111,86,nav,quiet,-.55);
      label('Journal',1321,86,nav,quiet,-.55);label('Bag 0',1544,86,nav,white,-.55,'right');
      line(x,110,x+67,110,red,3);
      const note=font(small?30:24,mono);
      label('Watches  /  Model 2',x,219,note,quiet,-.6);
      lines(g,['Model 2','Graphite'],x-5,338,107,font(119,sans,500),white,-6);
      label('Steel, 38 mm. Wound by hand,',x,523,font(34),quiet,-.75);
      label('once a day.',x,563,font(34),quiet,-.75);
      label('CHF 6 400',x,644,font(43,sans,500),white,-1.5);
      paint(x,683,620,82,white);dot(x+40,724,8,'#d54020');
      label('Reserve one of forty',x+69,736,font(34,sans,600),'#191b20',-.65);
      [['Movement','H-02, manual'],['Power reserve','52 hours'],['Made this year','40']].forEach(([key,v],i)=>{
        const y=835+i*55;
        line(x,y-37,1543,y-37,'#ffffff38',1.4);
        label(key,x,y,font(small?32:27),quiet,-.25);label(v,1543,y,note,white,-.5,'right');
      });
      return finish(2,[0,0,888,FH],[56,821,803,179],[25,5,818,1022.5],
        {pivot:[435,520],contactX:32,contactY:394,travel:121,rise:-35,sway:56,roll:.29,lean:.054,bob:6.2,glint:.34},
        ctx=>{glow(ctx,469,918,369,61,'#000000aa',-.06);glow(ctx,467,914,242,27,'#000000a0');});
    }
    // Stillness Atlas. Printed contours echo the cut edges of the paper model.
    if(name==='atlas'){
      const ink='#442214', sienna='#a03913', quiet='#724631';
      paint(0,0,FW,FH,gradient(g.createLinearGradient(485,0,1440,0),[[0,'#f8efd7'],[1,'#eedcbe']]));
      g.save();g.beginPath();g.rect(485,0,1115,1000);g.clip();
      for(let j=0;j<39;j++){
        g.beginPath();
        for(let n=0;n<=220;n++){
          const t=n*Math.PI/110;
          const r=90+j*19+Math.sin(3*t+.16*j)*45+Math.sin(6*t+.12*j)*19+Math.cos(11*t+.07*j)*9;
          g.lineTo(1023+r*1.18*Math.cos(t),480+r*.86*Math.sin(t));
        }
        g.closePath();g.strokeStyle=j%5?'#a34c1e35':'#92421a66';g.lineWidth=j%5?1.25:2.1;g.stroke();
      }
      g.restore();
      paint(484,0,138,1000,gradient(g.createLinearGradient(484,0,622,0),[[0,'#f8efd7'],[1,'#f8efd700']]));
      lines(g,['Stillness','Atlas'],52,152,97,font(118,serif),ink,-6.5);
      label('Places',59,352,font(29,sans,600),sienna);
      label('Listen',164,352,font(29),ink);label('Recordings',266,352,font(29),ink);label('About',432,352,font(29),ink);
      line(59,379,458,379,'#ae79588a',1.6);
      lines(g,['Forty-one places in','Scotland where the','loudest thing is','the wind.'],58,478,53,font(45,serif),ink,-1.55);
      lines(g,['Recorded at dawn,','one take each.'],60,708,37,font(30),quiet,-.47);
      for(let j=0;j<85;j++){
        const h=4+Math.abs(Math.sin(j*.23)*Math.sin(j*.07))*69*(.33+hash(j)*.64);
        paint(60+j*5,847-h/2,2.7,h,j<33?sienna:'#b1714a9e');
      }
      g.beginPath();g.moveTo(61,910);g.lineTo(61,938);g.lineTo(82,924);g.fillStyle=sienna;g.fill();
      label('03:12, Coire Gabhail',108,934,font(28,mono),sienna,-1.5);
      label('19 dB',506,934,font(26,mono),quiet,-1.5,'right');
      const note=font(small?30:26,sans,500);
      const mark=(x,y,str,align='left')=>{
        const dir=align==='left'?1:-1;
        dot(x,y,10,'#fdf5de');dot(x,y,6,sienna);
        label(str,x+dir*22,y+9,note,ink,-.5,align);
      };
      mark(605,96,'Loch Coruisk  18 dB');mark(1396,96,'Ben Hope  16 dB','right');
      mark(606,930,'Rannoch, 2 a.m.  21 dB');mark(1540,930,'Inner Sound  27 dB','right');
      g.save();g.translate(1498,100);g.rotate(.26);
      g.beginPath();g.arc(0,0,44,0,Math.PI*2);g.strokeStyle=sienna;g.lineWidth=2;g.stroke();
      g.beginPath();g.moveTo(0,-39);g.lineTo(13,19);g.lineTo(0,7);g.lineTo(-13,19);g.closePath();g.fillStyle=sienna;g.fill();g.restore();
      return finish(3,[460,0,1140,FH],[464,170,1136,719],[457,76,1090,872],
        {pivot:[1002,515],travel:-96,rise:-45,sway:43,roll:-.15,lean:.026,bob:4,glint:.025},
        ctx=>{
          glow(ctx,1030,654,539,202,'#7c3c1e8a',.07);
          glow(ctx,1003,717,344,117,'#994c1f99',.08);
        });
    }
    // Mistral. Three walls, one moving bundle of luminous fibres and its
    // compressed reflection. The two side walls keep the room in perspective.
    const ice='#f0f6ff', blue='#b7dfff';
    paint(0,0,FW,FH,'#020813');
    paint(0,0,FW,810,gradient(g.createLinearGradient(0,0,0,810),[[0,'#030711'],[.65,'#122e68'],[1,'#0c2041']]));
    glow(g,721,467,760,404,'#1252ad9a');
    for(const side of [0,1]){
      g.save();
      if(side){g.translate(1600,0);g.scale(-1,1);}
      paint(0,0,352,868,gradient(g.createLinearGradient(0,0,352,0),[[0,'#00041131'],[1,'#000413ad']]));
      g.beginPath();g.moveTo(0,873);g.lineTo(352,773);g.lineTo(352,1000);g.lineTo(0,1000);g.fillStyle='#020813';g.fill();
      line(352,0,352,771,'#abcfff22',2);
      line(0,873,352,773,'#92cdff42',1.8);
      g.restore();
    }
    paint(352,773,896,227,'#020813');
    glow(g,809,795,944,204,'#0e4491af');
    line(352,773,1248,773,'#9eceff4d',2);
    label('Mistral',50,151,font(136,SORA,300),ice,-8.4);
    label('Marseille, 2022',1542,99,font(small?38:32,SORA),ice,-1,'right');
    label('VENT  /  43°17′ N   05°22′ E',60,944,font(small?31:26,mono),blue,-.5);
    label('Projection on three walls',1541,944,font(small?34:29,SORA),ice,-.55,'right');
    return finish(4,[0,0,1600,FH],[0,758,1600,166],[44,65,1512,850.5],
      {pivot:[800,478],travel:162,rise:26,sway:74,roll:-.086,lean:.025,bob:9,glint:.26},
      ctx=>{
        ctx.save();ctx.translate(0,947);ctx.scale(1,-.205);ctx.globalAlpha=.32;
        ctx.drawImage(image,44,60,1512,850.5);ctx.restore();
        glow(ctx,712,803,626,53,'#12489e50');
      });
  }

  // which studio still each client's frame is built around
  var SHOTS = { verre: ['vase', 820, 1000, {}], halden: ['watch', 820, 820, {}], atlas: null, orbital: null, fieldnotes: ['bottle', 900, 1000, {}] };
  var FONTS = ['400 24px "Tenor Sans"', '600 26px "Hanken Grotesk"', '400 16px "Hanken Grotesk"', '300 30px "Epilogue"', '600 30px "Epilogue"', '300 68px "Sora"', '600 26px "Sora"', '400 40px "IBM Plex Sans Condensed"', '500 18px "IBM Plex Sans Condensed"', '16px "IBM Plex Mono"'];
  // The eclipse cutout supplies the new print. Keep the older layered photograph available.
  var VASE = (location.search.match(/[?&]vase=(\w+)/) || [])[1] || 'eclipse';
  var PHOTOS = VASE === '3d' ? {} : { verre: { src: 'https://raw.githubusercontent.com/Sam1983Aing/aura-assets/74f65987840c9819911817d0b23f33c56975f12d/elio/assets/verre/photo.jpg', fx: 0.9265, fy: 0.5 } };
  // Keep ?vase=layers, ?vase=flat and ?vase=3d for comparison.
  if (VASE === 'eclipse') {
    const compact = innerWidth < 900 || matchMedia('(pointer: coarse)').matches;
    PHOTOS.verre = { compact, src: 'https://raw.githubusercontent.com/Sam1983Aing/aura-assets/74f65987840c9819911817d0b23f33c56975f12d/elio/assets/verre/eclipse' + (compact ? '-s' : '') + '.png' };
  }
  const compact=innerWidth<900 || matchMedia('(pointer: coarse)').matches;
  for(const name of ['fieldnotes','halden','atlas','orbital']) {
    PHOTOS[name]={src:'https://raw.githubusercontent.com/Sam1983Aing/aura-assets/74f65987840c9819911817d0b23f33c56975f12d/elio/assets/prints/'+name+(compact?'-s':'')+'.png',compact};
  }
  // The primer requests these in gallery order, one at a time. Direct visits
  // and the static page can request any frame without waiting for a queue.
  function photo(name) {
    const entry=PHOTOS[name];
    if(!entry) return null;
    if(!entry.loading) entry.loading=new Promise(resolve=>{
      const im=new Image(); im.crossOrigin="anonymous";
      im.decoding='async';
      im.onload=async()=>{
        if(im.decode) await im.decode().catch(()=>{});
        entry.img=im;resolve(im);
      };
      im.onerror=()=>resolve(null);
      im.src=entry.src;
    });
    return entry.loading;
  }
  function build(name, scale) {
    S = scale || 1;
    var s = SHOTS[name], shot = null, ph = PHOTOS[name];
    if (ph && ph.img && name!=='verre') return artPrint(name,ph.img,ph.compact);
    if (ph && ph.img) return VASE === 'eclipse' ? verreEclipse(ph.img, ph.compact) : verre(ph.img, ph);
    if (s && window.SfumoStill) { try { shot = window.SfumoStill[s[0]](Object.assign({ width: Math.round(s[1] * S), height: Math.round(s[2] * S), feather: 0, label: '', ss: S > 1 ? 1.15 : 1.5 }, s[3])); } catch (e) { shot = null; } }
    return ({ verre: verre, halden: halden, atlas: atlas, orbital: orbital, fieldnotes: fieldnotes })[name](shot);
  }
  window.SfumoFrames = { build: build, fonts: FONTS, W: FW, H: FH, vase: VASE, photo: photo };
})();

