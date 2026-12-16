import { useEffect, useState } from "react";
import { Bell, CalendarDays } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function BuyerPreferences() {
  const [enabled, setEnabled] = useState(false);
  const [frequency, setFrequency] = useState("7");
  const [date, setDate] = useState("");
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("aqua-refill-preferences") ?? "null");
      if (saved) {
        setEnabled(saved.enabled === true);
        setFrequency(["7", "14", "30"].includes(saved.frequency) ? saved.frequency : "7");
        setDate(typeof saved.date === "string" ? saved.date : "");
      }
    } catch {
      /* Keep defaults when saved settings are unavailable. */
    }
  }, []);
  const save = () => {
    try {
      localStorage.setItem("aqua-refill-preferences", JSON.stringify({ enabled, frequency, date }));
      toast.success("Refill preferences saved on this device");
    } catch {
      toast.error("Couldn't save preferences. Check your browser storage settings.");
    }
  };
  return (
    <section className="max-w-2xl py-4">
      <Bell className="h-7 w-7 text-ocean" />
      <h2 className="mt-4 font-display text-2xl font-bold">Stay ahead of your next refill</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Preferences are saved on this device. Email and phone notifications are not connected yet.
      </p>
      <div className="mt-6 flex items-center justify-between gap-4 border-y border-border py-5">
        <label htmlFor="refill-enabled" className="font-semibold">
          Refill reminders
        </label>
        <Switch id="refill-enabled" checked={enabled} onCheckedChange={setEnabled} />
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="refill-frequency" className="text-sm font-semibold">
            Refill interval
          </label>
          <select
            id="refill-frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            disabled={!enabled}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 disabled:opacity-50"
          >
            <option value="7">Every week</option>
            <option value="14">Every two weeks</option>
            <option value="30">Every month</option>
          </select>
        </div>
        <div>
          <label htmlFor="refill-date" className="text-sm font-semibold">
            Next refill date
          </label>
          <input
            id="refill-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={!enabled}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 disabled:opacity-50"
          />
        </div>
      </div>
      <Button onClick={save} className="mt-6 h-11">
        <CalendarDays className="h-4 w-4" />
        Save preferences
      </Button>
    </section>
  );
}
