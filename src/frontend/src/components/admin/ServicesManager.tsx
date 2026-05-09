import { ServiceCategory } from "@/backend";
import type { Service } from "@/backend.d.ts";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Package, Plus, PowerOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ServicesManagerProps {
  services: Service[];
  isLoading: boolean;
  onAdd: (
    name: string,
    description: string,
    category: ServiceCategory,
    durationMinutes: bigint,
    basePrice: bigint,
    depositPercent: bigint,
  ) => Promise<void>;
  onUpdate: (s: Service) => Promise<void>;
  onDeactivate: (id: bigint) => Promise<void>;
}

const CATEGORIES: Array<{ value: ServiceCategory; label: string }> = [
  { value: ServiceCategory.hair, label: "Hair" },
  { value: ServiceCategory.skin, label: "Skin / Facial" },
  { value: ServiceCategory.nails, label: "Nails" },
  { value: ServiceCategory.makeup, label: "Makeup" },
];

const EMPTY_FORM = {
  name: "",
  description: "",
  category: "" as ServiceCategory | "",
  durationMinutes: "",
  basePrice: "",
  depositPercent: "",
};

export function ServicesManager({
  services,
  isLoading,
  onAdd,
  onUpdate,
  onDeactivate,
}: ServicesManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<bigint | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category) {
      toast.error("Name and category are required");
      return;
    }
    setSaving(true);
    try {
      const dur = BigInt(Number(form.durationMinutes) || 60);
      const price = BigInt(Math.round(Number(form.basePrice) * 100) || 0);
      const deposit = BigInt(Number(form.depositPercent) || 20);

      if (editId !== null) {
        const existing = services.find((s) => s.id === editId);
        if (existing) {
          await onUpdate({
            ...existing,
            name: form.name,
            description: form.description,
            category: form.category as ServiceCategory,
            durationMinutes: dur,
            basePrice: price,
            depositPercent: deposit,
          });
          toast.success("Service updated!");
        }
      } else {
        await onAdd(
          form.name,
          form.description,
          form.category as ServiceCategory,
          dur,
          price,
          deposit,
        );
        toast.success("Service added!");
      }
      setForm(EMPTY_FORM);
      setShowForm(false);
      setEditId(null);
    } catch {
      toast.error("Failed to save service");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (s: Service) => {
    setForm({
      name: s.name,
      description: s.description,
      category: s.category,
      durationMinutes: String(s.durationMinutes),
      basePrice: String(Number(s.basePrice) / 100),
      depositPercent: String(s.depositPercent),
    });
    setEditId(s.id);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Services
        </h2>
        <Button
          size="sm"
          className="font-body"
          data-ocid="services.add_button"
          onClick={() => {
            setEditId(null);
            setForm(EMPTY_FORM);
            setShowForm(!showForm);
          }}
        >
          <Plus className="size-3.5" /> Add New
        </Button>
      </div>

      {showForm && (
        <Card className="border-primary/30 bg-primary/5 mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-lg">
              {editId !== null ? "Edit Service" : "New Service"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} data-ocid="services.form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-1.5">
                  <Label className="font-body text-sm">Service Name *</Label>
                  <Input
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="e.g. Luxury Facial"
                    className="font-body"
                    data-ocid="services.name_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-sm">Category *</Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, category: v as ServiceCategory }))
                    }
                  >
                    <SelectTrigger
                      className="font-body"
                      data-ocid="services.category_select"
                    >
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((c) => (
                        <SelectItem
                          key={c.value}
                          value={c.value}
                          className="font-body"
                        >
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-sm">
                    Duration (minutes)
                  </Label>
                  <Input
                    type="number"
                    value={form.durationMinutes}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        durationMinutes: e.target.value,
                      }))
                    }
                    placeholder="e.g. 60"
                    className="font-body"
                    data-ocid="services.duration_input"
                    min="15"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-sm">Base Price (₹)</Label>
                  <Input
                    type="number"
                    value={form.basePrice}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, basePrice: e.target.value }))
                    }
                    placeholder="e.g. 2500"
                    className="font-body"
                    data-ocid="services.price_input"
                    min="0"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-sm">Deposit %</Label>
                  <Input
                    type="number"
                    value={form.depositPercent}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, depositPercent: e.target.value }))
                    }
                    placeholder="e.g. 20"
                    className="font-body"
                    data-ocid="services.deposit_input"
                    min="0"
                    max="100"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label className="font-body text-sm">Description</Label>
                  <Textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, description: e.target.value }))
                    }
                    placeholder="Describe the service..."
                    className="font-body resize-none"
                    rows={2}
                    data-ocid="services.description_input"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  type="submit"
                  size="sm"
                  className="font-body"
                  disabled={saving}
                  data-ocid="services.submit_button"
                >
                  {saving
                    ? "Saving..."
                    : editId !== null
                      ? "Update"
                      : "Add Service"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="font-body"
                  onClick={() => {
                    setShowForm(false);
                    setEditId(null);
                    setForm(EMPTY_FORM);
                  }}
                  data-ocid="services.cancel_button"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-3" data-ocid="services.loading_state">
          {Array.from({ length: 3 }, (_, i) => (
            <Card key={`svc-skel-${i + 1}`} className="border-border">
              <CardContent className="p-4">
                <Skeleton className="h-4 w-40 mb-2" />
                <Skeleton className="h-3 w-60" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : services.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No services yet"
          description="Add your first service to enable client bookings."
          data-ocid="services.empty_state"
        />
      ) : (
        <div className="flex flex-col gap-3">
          {services.map((s, i) => (
            <Card
              key={String(s.id)}
              className={`border-border shadow-elegant transition-smooth ${
                !s.isActive ? "opacity-60" : "hover:shadow-luxury"
              }`}
              data-ocid={`services.item.${i + 1}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-display font-semibold text-foreground">
                        {s.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className="text-xs font-body capitalize border-border text-muted-foreground"
                      >
                        {s.category}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs font-body ${
                          s.isActive
                            ? "border-primary/30 text-primary"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {s.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="flex gap-4 text-xs text-muted-foreground font-body mb-1">
                      <span>
                        ₹{(Number(s.basePrice) / 100).toLocaleString("en-IN")}
                      </span>
                      <span>{Number(s.durationMinutes)} min</span>
                      <span>{Number(s.depositPercent)}% deposit</span>
                    </div>
                    {s.description && (
                      <p className="text-xs text-muted-foreground font-body italic line-clamp-2">
                        {s.description}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="font-body h-7 text-xs"
                      data-ocid={`services.edit_button.${i + 1}`}
                      onClick={() => startEdit(s)}
                    >
                      <Edit2 className="size-3" /> Edit
                    </Button>
                    {s.isActive && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="font-body h-7 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                        data-ocid={`services.deactivate_button.${i + 1}`}
                        onClick={async () => {
                          try {
                            await onDeactivate(s.id);
                            toast.success(`"${s.name}" deactivated`);
                          } catch {
                            toast.error("Failed to deactivate service");
                          }
                        }}
                      >
                        <PowerOff className="size-3" /> Deactivate
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
