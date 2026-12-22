const DAY = 24 * 60 * 60 * 1000;

export function getNightPrice(offer, date) {
  const day = date.slice(5); // "2026-07-10" -> "07-10"
  const season = offer.seasons.find(({ from, to }) =>
    from <= to ? day >= from && day <= to : day >= from || day <= to
  );
  return season ? season.pricePerNight : offer.basePrice;
}

export function calculateTotal(offer, checkIn, checkOut, guests, addonIds) {
  const start = Date.parse(checkIn);
  const end = Date.parse(checkOut);
  if (!(end > start) || !(guests >= 1)) return null;

  let total = 0;
  let nights = 0;
  for (let time = start; time < end; time += DAY) {
    total += getNightPrice(offer, new Date(time).toISOString().slice(0, 10));
    nights++;
  }

  const times = {
    stay: 1,
    night: nights,
    person: guests,
    "person-night": guests * nights,
  };

  for (const addon of offer.addons) {
    if (addonIds.includes(addon.id)) total += addon.price * times[addon.per];
  }

  return total;
}