import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { useStore, type Order } from "@/lib/store";
import { toast } from "sonner";
import { api } from "@/services/api";

interface Props {
  order: Order | null;
  onClose: () => void;
}

export function ReviewModal({ order, onClose }: Props) {
  const { addReview, stations, user } = useStore();
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { setRating(5); setHover(0); setComment(""); }, [order?.id]);

  if (!order) return null;
  const station = stations.find((s) => s.id === order.stationId);

  const submit = async () => {
    setLoading(true);
    try {
      await api.submitReview({ orderId: order.id, stationId: order.stationId, rating, comment });
      addReview({
        orderId: order.id,
        stationId: order.stationId,
        rating,
        comment,
        clientName: order.clientName || user?.name || "Client",
      });
      toast.success("Thanks for the feedback!", { description: `${rating}★ for ${station?.name}` });
      onClose();
    } catch (e) {
      toast.error(String(e));
    } finally { setLoading(false); }
  };

  return (
    <Dialog open={!!order} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="max-w-md overflow-hidden border-white/40 bg-white/95 p-0 backdrop-blur-xl">
        <div className="gradient-ocean p-6 text-white">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-white">How was your delivery?</DialogTitle>
            <DialogDescription className="text-white/80">
              {station?.name} · Order {order.id}
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="space-y-4 p-6">
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => {
              const filled = (hover || rating) >= n;
              return (
                <button
                  key={n}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(n)}
                  className="transition-transform hover:scale-110"
                >
                  <Star className={`h-9 w-9 ${filled ? "fill-azure text-azure" : "text-muted-foreground"}`} />
                </button>
              );
            })}
          </div>
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share what went well or what could improve…"
            className="min-h-24"
            maxLength={500}
          />
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 rounded-full" onClick={onClose}>Skip</Button>
            <Button disabled={loading} onClick={submit} className="flex-1 rounded-full bg-deep text-white hover:bg-deep/90">
              {loading ? "Submitting…" : "Submit review"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
