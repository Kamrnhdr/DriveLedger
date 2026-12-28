export const carData = [
  { id: '1', company: 'Toyota', model: 'Corolla', type: 'Petrol', efficiencyFactor: 0 },
  { id: '2', company: 'Toyota', model: 'Prius', type: 'Hybrid', efficiencyFactor: 0.2 },
  { id: '3', company: 'Honda', model: 'Civic', type: 'Petrol', efficiencyFactor: 0 },
  { id: '4', company: 'Honda', model: 'Vezel', type: 'Hybrid', efficiencyFactor: 0.2 },
  { id: '5', company: 'Tesla', model: 'Model 3', type: 'Electric', efficiencyFactor: 0 },
  { id: '6', company: 'Tesla', model: 'Model S', type: 'Electric', efficiencyFactor: 0 },
  { id: '7', company: 'Hyundai', model: 'Tucson', type: 'Petrol', efficiencyFactor: 0 },
  { id: '8', company: 'Hyundai', model: 'Ioniq', type: 'Hybrid', efficiencyFactor: 0.2 },
  { id: '9', company: 'Kia', model: 'Sportage', type: 'Petrol', efficiencyFactor: 0 },
  { id: '10', company: 'Suzuki', model: 'Alto', type: 'Petrol', efficiencyFactor: 0 },
  { id: '11', company: 'Suzuki', model: 'Cultus', type: 'Petrol', efficiencyFactor: 0 },
  { id: '12', company: 'Nissan', model: 'Leaf', type: 'Electric', efficiencyFactor: 0 },
  { id: '13', company: 'Ford', model: 'F-150', type: 'Diesel', efficiencyFactor: 0 },
  { id: '14', company: 'Ford', model: 'Mustang Mach-E', type: 'Electric', efficiencyFactor: 0 },
];

export const emissionFactors = {
  Petrol: 0.192,
  Diesel: 0.171,
  Hybrid: 0.192, // Hybrid is usually petrol based, efficiency factored in formula
  Electric: 0.05, // Grid emission average approximation
};

// Formula: E = A * EF * (1 - ER)
export const calculateEmissions = (distanceKm, fuelType, efficiencyReduction) => {
  const ef = emissionFactors[fuelType] || 0.192;
  const emissionsKg = distanceKm * ef * (1 - efficiencyReduction);
  return {
    kg: emissionsKg,
    tons: emissionsKg / 1000
  };
};

export const calculateTax = (tons, ratePerTon = 500) => {
  return tons * ratePerTon;
};
