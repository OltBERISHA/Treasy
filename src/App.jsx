import { useState } from "react";
import data from "./data/offers.json";
import { calculateTotal } from "./pricing/pricing.js";

export default function App() {
  const [offerId, setOfferId] = useState(data.offers[0].id);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [addonIds, setAddonIds] = useState([]);

  const offer = data.offers.find((o) => o.id === offerId);
  const total = calculateTotal(offer, checkIn, checkOut, guests, addonIds);

  function changeOffer(id) {
    setOfferId(id);
    setAddonIds([]);
  }

  function toggleAddon(id) {
    setAddonIds(
      addonIds.includes(id)
        ? addonIds.filter((a) => a !== id)
        : [...addonIds, id]
    );
  }

  return (
    <main>
      <h1>Treasy</h1>
      <p>Travel easy and safe.</p>

      <p>
        <label>
          Offer{" "}
          <select value={offerId} onChange={(e) => changeOffer(e.target.value)}>
            {data.offers.map((o) => (
              <option key={o.id} value={o.id}>{o.name}</option>
            ))}
          </select>
        </label>
      </p>
      <p>
        <label>
          Check-in{" "}
          <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Check-out{" "}
          <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Guests{" "}
          <input type="number" min="1" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
        </label>
      </p>

      {offer.addons.map((addon) => (
        <p key={addon.id}>
          <label>
            <input
              type="checkbox"
              checked={addonIds.includes(addon.id)}
              onChange={() => toggleAddon(addon.id)}
            />{" "}
            {addon.name} ({addon.price} € per {addon.per})
          </label>
        </p>
      ))}

      <h2>
        {total === null ? "Choose valid dates and guests" : `Total: ${total} €`}
      </h2>
    </main>
  );
}