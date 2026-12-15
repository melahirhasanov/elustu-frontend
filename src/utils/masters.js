import { masterLatLng } from "../components/map/mapUtils";

// Sifariş qəbul edən real ustaların ixtisas üzrə sayı (nümunə, məşğul və yeri olmayan profillər sayılmır)
export function countAvailable(masters) {
  const result = {};
  masters
    .filter((m) => !m.isDemo && m.isAvailable !== false && !m.isBusy && masterLatLng(m))
    .forEach((m) => { result[m.category] = (result[m.category] || 0) + 1; });
  return result;
}

// Ana səhifədə göstərilə bilən ustalar: real, sifariş qəbul edən və işi ilə özünü göstərmiş
export function featuredMasters(masters, limit = 3) {
  return masters
    .filter((m) => !m.isDemo && m.isAvailable !== false && !m.isBusy && (m.ratingCount > 0 || m.completedOrders > 0))
    .sort((a, b) => (b.completedOrders || 0) - (a.completedOrders || 0) || (b.ratingAvg || 0) - (a.ratingAvg || 0))
    .slice(0, limit);
}

// "7 il təcrübə", "12 iş tamamlayıb" — yalnız məlum olanlar
export function masterFacts(master) {
  return [
    master.experience > 0 && `${master.experience} il təcrübə`,
    master.completedOrders > 0 && `${master.completedOrders} iş tamamlayıb`,
  ].filter(Boolean);
}

// Sifariş verməyə mane olan vəziyyət; hər şey qaydasındadırsa null
export function masterStatus(master) {
  if (master.isAvailable === false) return "Hazırda sifariş qəbul etmir";
  return master.isBusy ? "Hazırda başqa işdədir" : null;
}
