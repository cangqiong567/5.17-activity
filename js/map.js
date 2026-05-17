// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 世界航线地图引擎
// ═══════════════════════════════════════════════════════

var MapEngine = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,

  // 相机
  camX: 0, camY: 0, zoom: 1,
  targetZoom: 1, targetCamX: 0, targetCamY: 0,

  // 交互
  mouseX: 0, mouseY: 0,
  isDragging: false, dragStartX: 0, dragStartY: 0,
  dragStartCamX: 0, dragStartCamY: 0,
  hoveredCityId: null,
  selectedCityId: null,
  selectedCity2Id: null,

  // 飞机动画追踪
  aircraftPositions: {},
  // animation frame id
  animFrame: 0,
  lastFrameTime: 0,

  // 回调
  onCityClick: null,
  onRouteCreate: null,

  // 简单大陆轮廓多边形
  continents: [
    { name:'北美', path:[[90,60],[170,55],[240,65],[270,80],[260,110],[240,130],[220,150],[180,165],[140,170],[100,155],[85,130],[80,100],[85,75]] },
    { name:'南美', path:[[180,170],[250,172],[290,185],[280,210],[260,225],[230,225],[200,215],[175,195]] },
    { name:'欧洲', path:[[370,62],[410,55],[445,58],[460,72],[455,95],[445,108],[420,115],[390,112],[370,100],[365,80]] },
    { name:'非洲', path:[[390,118],[440,112],[465,120],[470,140],[465,165],[450,185],[430,195],[410,190],[395,175],[385,150],[382,130]] },
    { name:'亚洲', path:[[460,55],[540,52],[620,58],[700,65],[730,80],[735,100],[720,115],[700,120],[660,125],[620,130],[560,135],[530,145],[500,140],[480,130],[472,115],[465,90]] },
    { name:'东南亚群岛', path:[[620,140],[650,135],[670,145],[680,160],[660,170],[635,168],[615,158]] },
    { name:'澳洲', path:[[640,178],[690,170],[715,178],[720,195],[700,210],[660,212],[635,200],[630,185]] }
  ]
};

MapEngine.init = function(canvasId) {
  this.canvas = document.getElementById(canvasId);
  if (!this.canvas) return false;
  this.ctx = this.canvas.getContext('2d');
  this.resize();
  this._bindEvents();

  // 初始缩放：显示全部城市
  this.fitAllCities();

  this.lastFrameTime = performance.now();
  this._loop();
  return true;
};

MapEngine.resize = function() {
  if (!this.canvas) return;
  var rect = this.canvas.parentElement.getBoundingClientRect();
  var dpr = window.devicePixelRatio || 1;
  this.width = rect.width;
  this.height = Math.max(380, rect.height || 400);
  this.canvas.width = this.width * dpr;
  this.canvas.height = this.height * dpr;
  this.canvas.style.width = this.width + 'px';
  this.canvas.style.height = this.height + 'px';
  this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
};

MapEngine.fitAllCities = function() {
  var cities = Object.values(CITIES);
  if (cities.length === 0) return;
  var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  cities.forEach(function(c) {
    if (c.x < minX) minX = c.x;
    if (c.y < minY) minY = c.y;
    if (c.x > maxX) maxX = c.x;
    if (c.y > maxY) maxY = c.y;
  });
  var padding = 40;
  var mapW = maxX - minX + padding * 2;
  var mapH = maxY - minY + padding * 2;
  var scaleX = (this.width - 40) / mapW;
  var scaleY = (this.height - 40) / mapH;
  this.zoom = Math.min(scaleX, scaleY, 2.0);
  this.targetZoom = this.zoom;
  this.camX = -(minX - padding) * this.zoom + 20;
  this.targetCamX = this.camX;
  this.camY = -(minY - padding) * this.zoom + 20;
  this.targetCamY = this.camY;
};

MapEngine._bindEvents = function() {
  var self = this;
  var c = this.canvas;

  c.addEventListener('mousedown', function(e) {
    var pos = self._getPos(e);
    self.isDragging = true;
    self.dragStartX = pos.x;
    self.dragStartY = pos.y;
    self.dragStartCamX = self.camX;
    self.dragStartCamY = self.camY;
    self._checkCityClick(pos);
  });

  c.addEventListener('mousemove', function(e) {
    var pos = self._getPos(e);
    self.mouseX = pos.x;
    self.mouseY = pos.y;
    if (self.isDragging) {
      self.camX = self.dragStartCamX + (pos.x - self.dragStartX);
      self.camY = self.dragStartCamY + (pos.y - self.dragStartY);
      self.targetCamX = self.camX;
      self.targetCamY = self.camY;
    }
    self._checkHover(pos);
  });

  c.addEventListener('mouseup', function(e) {
    self.isDragging = false;
  });

  c.addEventListener('mouseleave', function(e) {
    self.isDragging = false;
    self.hoveredCityId = null;
  });

  c.addEventListener('wheel', function(e) {
    e.preventDefault();
    var pos = self._getPos(e);
    var oldZoom = self.zoom;
    var delta = e.deltaY > 0 ? -0.08 : 0.08;
    self.targetZoom = Math.max(0.5, Math.min(4.0, self.targetZoom + delta * self.targetZoom));
    // 以鼠标位置为中心缩放
    var wx = (pos.x - self.camX) / oldZoom;
    var wy = (pos.y - self.camY) / oldZoom;
    self.targetCamX = pos.x - wx * self.targetZoom;
    self.targetCamY = pos.y - wy * self.targetZoom;
  });

  c.addEventListener('dblclick', function(e) {
    e.preventDefault();
    self.fitAllCities();
  });

  window.addEventListener('resize', function() {
    self.resize();
    self.fitAllCities();
  });
};

MapEngine._getPos = function(e) {
  var rect = this.canvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
};

MapEngine.worldToScreen = function(wx, wy) {
  return { x: wx * this.zoom + this.camX, y: wy * this.zoom + this.camY };
};

MapEngine.screenToWorld = function(sx, sy) {
  return { x: (sx - this.camX) / this.zoom, y: (sy - this.camY) / this.zoom };
};

MapEngine._checkHover = function(pos) {
  var self = this;
  var closest = null;
  var closestDist = 14; // 像素阈值
  Object.values(CITIES).forEach(function(c) {
    var s = self.worldToScreen(c.x, c.y);
    var dist = Math.sqrt((pos.x - s.x) * (pos.x - s.x) + (pos.y - s.y) * (pos.y - s.y));
    if (dist < closestDist) {
      closestDist = dist;
      closest = c.id;
    }
  });
  if (this.hoveredCityId !== closest) {
    this.hoveredCityId = closest;
  }
};

MapEngine._checkCityClick = function(pos) {
  var self = this;
  var clicked = null;
  var closestDist = 14;
  Object.values(CITIES).forEach(function(c) {
    var s = self.worldToScreen(c.x, c.y);
    var dist = Math.sqrt((pos.x - s.x) * (pos.x - s.x) + (pos.y - s.y) * (pos.y - s.y));
    if (dist < closestDist) {
      closestDist = dist;
      clicked = c.id;
    }
  });

  if (clicked) {
    if (this.selectedCityId && this.selectedCityId !== clicked && this.onRouteCreate) {
      // 第二个城市被点击 → 尝试创建航线
      this.onRouteCreate(this.selectedCityId, clicked);
      this.selectedCity2Id = clicked;
      this.selectedCityId = null;
      this.selectedCity2Id = null;
    } else {
      this.selectedCityId = clicked;
      this.selectedCity2Id = null;
      if (this.onCityClick) this.onCityClick(clicked);
    }
  } else {
    this.selectedCityId = null;
    this.selectedCity2Id = null;
  }
};

MapEngine._loop = function() {
  var self = this;
  this.animFrame = requestAnimationFrame(function() { self._loop(); });

  var now = performance.now();
  var dt = Math.min((now - this.lastFrameTime) / 1000, 0.1); // cap at 100ms
  this.lastFrameTime = now;

  // 平滑相机
  this.zoom += (this.targetZoom - this.zoom) * 0.15;
  this.camX += (this.targetCamX - this.camX) * 0.15;
  this.camY += (this.targetCamY - this.camY) * 0.15;

  this._updateAircraft(dt);
  this._render();
};

MapEngine._updateAircraft = function(dt) {
  var state = GS.get();
  if (!state || !state.routes) return;

  var self = this;
  state.routes.forEach(function(route) {
    var ac = state.aircraft.find(function(a) { return a.id === route.aircraftId; });
    if (!ac || ac.status !== 'active') return;

    var key = route.id;
    if (!self.aircraftPositions[key]) {
      self.aircraftPositions[key] = { progress: Math.random(), direction: Math.random() > 0.5 ? 1 : -1 };
    }
    var ap = self.aircraftPositions[key];

    var fromCity = getCity(route.fromCityId);
    var toCity = getCity(route.toCityId);
    if (!fromCity || !toCity) return;

    var dist = calcDistance(route.fromCityId, route.toCityId);
    if (dist <= 0) return;

    var template = getAircraftTemplate(ac.template);
    var speed = template ? template.baseStats.cruiseSpeedKmh : 200;
    // 地图上的速度比实际快很多（视觉效果）
    var mapSpeed = 0.08 + speed / 5000;

    ap.progress += mapSpeed * dt * ap.direction;

    if (ap.progress >= 1.0) { ap.progress = 1.0; ap.direction = -1; }
    if (ap.progress <= 0.0) { ap.progress = 0.0; ap.direction = 1; }
  });
};

MapEngine._render = function() {
  var ctx = this.ctx;
  var w = this.width;
  var h = this.height;
  ctx.clearRect(0, 0, w, h);

  // 背景：深色海洋
  ctx.fillStyle = '#1a2518';
  ctx.fillRect(0, 0, w, h);

  // 经纬线网格
  ctx.strokeStyle = 'rgba(60, 80, 50, 0.3)';
  ctx.lineWidth = 0.5;
  for (var gx = -500; gx < 1500; gx += 60) {
    var s = this.worldToScreen(gx, 0);
    ctx.beginPath(); ctx.moveTo(s.x, 0); ctx.lineTo(s.x, h); ctx.stroke();
  }
  for (var gy = -500; gy < 1000; gy += 40) {
    var s = this.worldToScreen(0, gy);
    ctx.beginPath(); ctx.moveTo(0, s.y); ctx.lineTo(w, s.y); ctx.stroke();
  }

  // 大陆轮廓
  var self = this;
  this.continents.forEach(function(cont) {
    ctx.beginPath();
    cont.path.forEach(function(pt, i) {
      var s = self.worldToScreen(pt[0], pt[1]);
      if (i === 0) ctx.moveTo(s.x, s.y);
      else ctx.lineTo(s.x, s.y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(40, 55, 35, 0.7)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(100, 130, 80, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // 航线
  var state = GS.get();
  if (state && state.routes) {
    state.routes.forEach(function(route) {
      var fc = getCity(route.fromCityId);
      var tc = getCity(route.toCityId);
      if (!fc || !tc) return;
      var from = self.worldToScreen(fc.x, fc.y);
      var to = self.worldToScreen(tc.x, tc.y);

      // 发光底层
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.strokeStyle = 'rgba(212, 160, 23, 0.15)';
      ctx.lineWidth = 6;
      ctx.stroke();

      // 虚线航线
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = 'rgba(212, 160, 23, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);

      // 利润率颜色指示
      var profitColor = route.monthlyProfit >= 0 ?
        'rgba(39, 174, 96, 0.5)' : 'rgba(192, 57, 43, 0.5)';
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.setLineDash([2, 10]);
      ctx.strokeStyle = profitColor;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.setLineDash([]);
    });
  }

  // 选中城市的连线提示
  if (this.selectedCityId && this.hoveredCityId && this.hoveredCityId !== this.selectedCityId) {
    var sel = getCity(this.selectedCityId);
    var hov = getCity(this.hoveredCityId);
    if (sel && hov) {
      var ss = self.worldToScreen(sel.x, sel.y);
      var hs = self.worldToScreen(hov.x, hov.y);
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(hs.x, hs.y);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(78, 205, 196, 0.7)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);

      // 距离标签
      var midX = (ss.x + hs.x) / 2;
      var midY = (ss.y + hs.y) / 2;
      var dist = calcDistance(self.selectedCityId, self.hoveredCityId);
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(midX - 25, midY - 12, 50, 20);
      ctx.fillStyle = '#4ECDC4';
      ctx.font = '11px "Trebuchet MS","Microsoft YaHei",sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(Math.floor(dist) + 'km', midX, midY + 4);
      ctx.textAlign = 'start';
    }
  }

  // 城市点
  var connectedCities = {};
  if (state && state.routes) {
    state.routes.forEach(function(r) {
      connectedCities[r.fromCityId] = true;
      connectedCities[r.toCityId] = true;
    });
  }

  var eraCities = getEraAvailableCities(state);
  var eraCityIds = {};
  eraCities.forEach(function(c) { eraCityIds[c.id] = true; });

  Object.values(CITIES).forEach(function(c) {
    if (!eraCityIds[c.id]) return; // 不显示当前时代未解锁的城市
    var s = self.worldToScreen(c.x, c.y);
    var isConnected = connectedCities[c.id];
    var isHovered = self.hoveredCityId === c.id;
    var isSelected = self.selectedCityId === c.id;

    // 光晕
    if (isHovered || isSelected) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, 10 + Math.sin(Date.now() / 300) * 2, 0, Math.PI * 2);
      ctx.fillStyle = isSelected ? 'rgba(78, 205, 196, 0.2)' : 'rgba(212, 160, 23, 0.15)';
      ctx.fill();
    }

    // 城市点
    ctx.beginPath();
    var radius = isConnected ? 5 : (isHovered ? 4.5 : 3.5);
    ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? '#4ECDC4' : (isConnected ? '#D4A017' : '#8B6B3D');
    ctx.fill();
    ctx.strokeStyle = isHovered ? '#F0C040' : 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 机场等级指示
    if (c.airportLevel >= 3) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, radius + 3, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 160, 23, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 城市名
    var fontSize = isHovered ? 13 : (isConnected ? 11 : 9);
    var fontColor = isHovered ? '#F0C040' : (isConnected ? '#E8D5B0' : '#8B7B6B');
    ctx.fillStyle = fontColor;
    ctx.font = fontSize + 'px "Microsoft YaHei","Trebuchet MS",sans-serif';
    ctx.fillText(c.name, s.x + 7, s.y - 6);

    // 选中提示
    if (isSelected) {
      ctx.fillStyle = '#4ECDC4';
      ctx.font = 'bold 12px "Microsoft YaHei",sans-serif';
      ctx.fillText('← 请点击目标城市', s.x + 7, s.y + 8);
    }
  });

  // 飞机动画
  if (state && state.routes) {
    state.routes.forEach(function(route) {
      var fc = getCity(route.fromCityId);
      var tc = getCity(route.toCityId);
      if (!fc || !tc) return;

      var key = route.id;
      var ap = self.aircraftPositions[key];
      if (!ap) return;

      var from = self.worldToScreen(fc.x, fc.y);
      var to = self.worldToScreen(tc.x, tc.y);
      var px = from.x + (to.x - from.x) * ap.progress;
      var py = from.y + (to.y - from.y) * ap.progress;

      // 角度
      var angle = Math.atan2(to.y - from.y, to.x - from.x) * ap.direction;
      if (ap.direction < 0) angle += Math.PI;

      // 飞机图标（小三角形）
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);

      // 尾焰/尾迹
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(-6, -3);
      ctx.lineTo(-6, 3);
      ctx.closePath();
      ctx.fillStyle = 'rgba(78, 205, 196, 0.4)';

      // 机身
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-6, -4);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-6, 4);
      ctx.closePath();
      ctx.fillStyle = '#E8D5B0';
      ctx.fill();
      ctx.strokeStyle = '#D4A017';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();

      // 利润标签（悬停在航线上时显示）
      if (self.hoveredCityId === route.fromCityId || self.hoveredCityId === route.toCityId) {
        ctx.fillStyle = 'rgba(0,0,0,0.8)';
        var labelX = px - 20;
        var labelY = py - 16;
        ctx.fillRect(labelX, labelY, 72, 16);
        ctx.fillStyle = route.monthlyProfit >= 0 ? '#27AE60' : '#C0392B';
        ctx.font = '10px "Trebuchet MS",sans-serif';
        ctx.fillText('$' + formatGold(route.monthlyProfit) + '/月', labelX + 4, labelY + 12);
      }
    });
  }

  // 图例
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(8, h - 28, 260, 22);
  ctx.fillStyle = '#D4A017'; ctx.font = '9px "Microsoft YaHei",sans-serif';
  ctx.fillText('🟡 已连接城市', 12, h - 12);
  ctx.fillStyle = '#8B6B3D'; ctx.fillText('🟤 未连接', 110, h - 12);
  ctx.fillStyle = '#4ECDC4'; ctx.fillText('🔵 已选中', 180, h - 12);
  ctx.fillStyle = '#8B7B6B'; ctx.fillText('双击重置视图 | 滚轮缩放 | 拖拽平移', 12, h + 10);
};

MapEngine.refresh = function() {
  // 清理已经不存在的航线
  var state = GS.get();
  if (state && state.routes) {
    var routeIds = {};
    state.routes.forEach(function(r) { routeIds[r.id] = true; });
    var self = this;
    Object.keys(this.aircraftPositions).forEach(function(key) {
      if (!routeIds[key]) delete self.aircraftPositions[key];
    });
  }
};

MapEngine.highlightCity = function(cityId) {
  this.selectedCityId = cityId;
  // 镜头平移到该城市
  var city = getCity(cityId);
  if (city) {
    var s = this.worldToScreen(city.x, city.y);
    this.targetCamX = this.width / 2 - city.x * this.targetZoom;
    this.targetCamY = this.height / 2 - city.y * this.targetZoom;
  }
};
