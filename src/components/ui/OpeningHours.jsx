import { useState } from "react";

const initialDays = [
  { day: "Lundi", open: true, openTime: "08:00", closeTime: "17:00", breakEnabled: true, breakStart: "12:00", breakEnd: "13:30" },
  { day: "Mardi", open: true, openTime: "08:00", closeTime: "17:00", breakEnabled: true, breakStart: "12:00", breakEnd: "13:30" },
  { day: "Mercredi", open: true, openTime: "08:00", closeTime: "17:00", breakEnabled: false, breakStart: "12:00", breakEnd: "13:30" },
  { day: "Jeudi", open: true, openTime: "08:00", closeTime: "17:00", breakEnabled: true, breakStart: "12:00", breakEnd: "13:30" },
  { day: "Vendredi", open: true, openTime: "08:00", closeTime: "16:30", breakEnabled: true, breakStart: "12:00", breakEnd: "13:30" },
];

const daysInitialDesign = (day)=>(
  <div className="bg-[#1a56db]/20 rounded-lg w-10 py-2 flex items-center justify-center">
    <div className="font-bold text-[#1a56db]">{day.split('')[0]}</div>
  </div>
)

export default function OpeningHours() {
  const [days, setDays] = useState(initialDays);

  const updateDay = (index, field, value) => {
    const updated = [...days];
    updated[index][field] = value;
    setDays(updated);
  };

  const applyToAll = () => {
    const base = days[0];
    const updated = days.map((d) => ({
      ...d,
      open: base.open,
      openTime: base.openTime,
      closeTime: base.closeTime,
      breakEnabled: base.breakEnabled,
      breakStart: base.breakStart,
      breakEnd: base.breakEnd,
    }));
    setDays(updated);
  };

  return (
    <div className="max-w-4xl my-4 mx-auto space-y-6">

      {/* Header */}
      <div className="bg-white rounded-2xl shadow p-5 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold">Horaires d'ouverture</h1>
          <p className="text-gray-500 text-sm">
            Gérez les heures d’ouverture de votre boutique
          </p>
        </div>

        <button
          onClick={applyToAll}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm"
        >
          Appliquer à tous
        </button>
      </div>

      {/* Days */}
      <div className="space-y-4">
        {days.map((d, i) => (
          <div
            key={d.day}
            className="bg-white rounded-2xl shadow p-4 flex flex-col lg:flex-row justify-between lg:items-center gap-4"
          >
            {/* Day */}
            <div className="flex items-center gap-2">
            {daysInitialDesign(d.day)}
            <div className="w-28 font-bold">{d.day}</div>
            </div>

            <div className="flex items-center gap-6 pl-6 py-4 lg:border-l-2 lg:border-gray-200">
            {/* Open switch */}
            <label className="flex items-center gap-2 ">
              <input
                type="checkbox"
                checked={d.open}
                onChange={(e) => updateDay(i, "open", e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">Ouvert</span>
            </label>

            {/* Times */}
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={d.openTime}
                disabled={!d.open}
                onChange={(e) => updateDay(i, "openTime", e.target.value)}
                className="border rounded-lg px-2 py-1 text-sm disabled:opacity-40"
              />
              <span>-</span>
              <input
                type="time"
                value={d.closeTime}
                disabled={!d.open}
                onChange={(e) => updateDay(i, "closeTime", e.target.value)}
                className="border rounded-lg px-2 py-1 text-sm disabled:opacity-40"
              />
            </div>
            
            </div>

            {/* Break */}
            <div className="flex items-center gap-2 py-4  pl-6 lg:border-l-2 lg:border-gray-200">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={d.breakEnabled}
                  disabled={!d.open}
                  onChange={(e) =>
                    updateDay(i, "breakEnabled", e.target.checked)
                  }
                />
                Pause midi
              </label>

              {
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={d.breakStart}
                    disabled={!d.open || !d.breakEnabled}
                    onChange={(e) =>
                      updateDay(i, "breakStart", e.target.value)
                    }
                    className="border rounded-lg px-2 py-1 text-sm disabled:opacity-40"
                  />
                  <span>-</span>
                  <input
                    type="time"
                    value={d.breakEnd}
                    disabled={!d.open || !d.breakEnabled}
                    onChange={(e) =>
                      updateDay(i, "breakEnd", e.target.value)
                    }
                    className="border rounded-lg px-2 py-1 text-sm disabled:opacity-40"
                  />
                </div>
              }
            </div>
          </div>
        ))}
      </div>

      {/* Footer actions */}
      <div className="flex justify-end gap-3">
        <button className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200">
          Annuler
        </button>
        <button className="px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700">
          Enregistrer
        </button>
      </div>
    </div>
  );
}