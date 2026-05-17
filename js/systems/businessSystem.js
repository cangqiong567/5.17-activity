// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 经营系统 (航线/飞机/收益计算)
// ═══════════════════════════════════════════════════════

function createAircraft(state, templateId, customName) {
  const template = getAircraftTemplate(templateId);
  if (!template) return null;

  // 检查技术前提
  const allTechUnlocked = template.techRequirements.every(function(req) {
    return state.techTree.unlocked.includes(req);
  });
  if (!allTechUnlocked) return null;

  // 检查资源
  const cost = template.manufacturingCost;
  if (!checkResources(state, { gold: cost.gold, parts: cost.parts })) return null;

  // 扣除资源
  deductResources(state, { gold: cost.gold, parts: cost.parts });

  const newAircraft = {
    id: genId('ac'),
    template: templateId,
    name: customName || template.name,
    status: 'active',
    flightHours: 0,
    flightHoursSinceMaintenance: 0,
    upgrades: [],
    manufacturedYear: state.inGameYear,
    manufacturedMonth: state.inGameMonth
  };

  state.aircraft.push(newAircraft);
  EventBus.emit('aircraftBuilt', { aircraft: newAircraft });
  return newAircraft;
}

function openRoute(state, fromCityId, toCityId, aircraftId) {
  if (fromCityId === toCityId) return null;

  const fromCity = getCity(fromCityId);
  const toCity = getCity(toCityId);
  if (!fromCity || !toCity) return null;

  const aircraft = state.aircraft.find(function(a) { return a.id === aircraftId; });
  if (!aircraft) return null;

  const template = getAircraftTemplate(aircraft.template);
  if (!template) return null;

  const distance = calcDistance(fromCityId, toCityId);
  if (distance > template.baseStats.maxRangeKm) {
    showToast('航程超出该机型的最大航程！', 'error');
    return null;
  }

  // 检查是否有足够数量的飞机（一架飞机只能用于一条航线）
  const alreadyUsed = state.routes.some(function(r) { return r.aircraftId === aircraftId; });
  if (alreadyUsed) {
    showToast('该飞机已在另一条航线服役！', 'warning');
    return null;
  }

  const bizLevel = getBusinessLevelConfig(calcBusinessLevel(state.resources));
  if (state.routes.length >= bizLevel.maxRoutes && bizLevel.maxRoutes !== -1) {
    showToast('已达到当前商业等级的最大航线数！', 'warning');
    return null;
  }

  const route = {
    id: genId('route'),
    fromCityId: fromCityId,
    toCityId: toCityId,
    aircraftId: aircraftId,
    distanceKm: Math.floor(distance),
    monthlyRevenue: 0,
    monthlyCost: 0,
    monthlyProfit: 0,
    occupancyRate: 0.6,
    createdAtYear: state.inGameYear,
    createdAtMonth: state.inGameMonth
  };

  state.routes.push(route);
  EventBus.emit('routeCreated', { route: route });
  recalculateRouteFinancials(state, route, template);
  return route;
}

function recalculateRouteFinancials(state, route, templateOverride) {
  const aircraft = state.aircraft.find(function(a) { return a.id === route.aircraftId; });
  if (!aircraft) return;

  const template = templateOverride || getAircraftTemplate(aircraft.template);
  if (!template) return;

  const distance = route.distanceKm;
  const stats = template.baseStats;

  // 基础票价 (简化模型)
  const baseTicketPrice = 0.05 + distance * 0.0003;
  const demandModifier = state._eventDemandMod || 1.0;
  const occupancy = clamp(0.3 + (state.resources.prestige / 2000) * demandModifier, 0.1, 0.95);

  // 收入
  const passengerRevenue = baseTicketPrice * occupancy * stats.seatCount * 30; // 月度航班数
  const cargoRevenue = passengerRevenue * 0.15;

  // 成本
  const fuelCost = distance * 0.02 * (1 / stats.fuelEfficiency) * 30;
  const crewCost = stats.seatCount * 2 + 200;
  const maintenanceCost = (template.manufacturingCost.gold * 0.005) * 30;
  const airportFees = 50 + distance * 0.001;

  const totalRevenue = passengerRevenue + cargoRevenue;
  const totalCost = fuelCost + crewCost + maintenanceCost + airportFees;

  route.monthlyRevenue = Math.floor(totalRevenue);
  route.monthlyCost = Math.floor(totalCost);
  route.monthlyProfit = Math.floor(totalRevenue - totalCost);
  route.occupancyRate = occupancy;
}

function calculateMonthlyRevenue(state) {
  let totalRevenue = 0;
  state.routes.forEach(function(route) {
    const aircraft = state.aircraft.find(function(a) { return a.id === route.aircraftId; });
    if (aircraft && aircraft.status === 'active') {
      const template = getAircraftTemplate(aircraft.template);
      if (template) {
        recalculateRouteFinancials(state, route, template);
        totalRevenue += route.monthlyProfit;
      }
    }
  });
  return totalRevenue;
}

function tickBusiness(state) {
  // 每月经营结算
  const monthlyProfit = calculateMonthlyRevenue(state);
  state.resources.gold += monthlyProfit;

  // 声望随时间自然衰减或增长
  if (monthlyProfit > 0) {
    state.resources.prestige += Math.floor(Math.max(1, monthlyProfit / 1000));
  } else if (monthlyProfit < -500) {
    state.resources.prestige -= 2;
  }

  // 商业等级更新
  state.businessLevel = calcBusinessLevel(state.resources);

  // 飞机维护
  state.aircraft.forEach(function(a) {
    a.flightHoursSinceMaintenance = (a.flightHoursSinceMaintenance || 0) + 30;
    const template = getAircraftTemplate(a.template);
    if (template && a.flightHoursSinceMaintenance >= template.maintenanceIntervalMonths * 30 * 10) {
      a.status = 'maintenance';
      showToast(a.name + ' 需要维护！', 'warning');
    }
  });

  // 零件自然增长
  state.resources.parts += Math.floor(state.aircraft.length * 0.5);

  return monthlyProfit;
}

function repairAircraft(state, aircraftId) {
  const aircraft = state.aircraft.find(function(a) { return a.id === aircraftId; });
  if (!aircraft) return false;
  const template = getAircraftTemplate(aircraft.template);
  if (!template) return false;
  const repairCost = Math.floor(template.manufacturingCost.gold * 0.1);
  if (state.resources.gold < repairCost) {
    showToast('资金不足，无法维修！', 'error');
    return false;
  }
  state.resources.gold -= repairCost;
  aircraft.status = 'active';
  aircraft.flightHoursSinceMaintenance = 0;
  showToast(aircraft.name + ' 已维修完成', 'success');
  return true;
}
