import type { Beautician } from "@/backend.d.ts";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Plus, UserX, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface BeauticiansManagerProps {
  beauticians: Beautician[];
  isLoading: boolean;
  onAdd: (
    name: string,
    specializations: string[],
    yearsExperience: bigint,
    bio: string,
  ) => Promise<void>;
  onUpdate: (b: Beautician) => Promise<void>;
  onDeactivate: (id: bigint) => Promise<void>;
}

const EMPTY_FORM = {
  name: "",
  specializations: "",
  yearsExperience: "",
  bio: "",
};

export function BeauticiansManager({
  beauticians,
  isLoading,
  onAdd,
  onUpdate,
  onDeactivate,
}: BeauticiansManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<bigint | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }
    setSaving(true);
    try {
      const specs = form.specializations
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const years = BigInt(Number(form.yearsExperience) || 0);
      if (editId !== null) {
        const existing = beauticians.find((b) => b.id === editId);
        if (existing) {
          await onUpdate({
            ...existing,
            name: form.name,
            specializations: specs,
            yearsExperience: years,
            bio: form.bio,
          });
          toast.success("Beautician updated!");
        }
      } else {
        await onAdd(form.name, specs, years, form.bio);
        toast.success("Beautician added!");
      }
      setForm(EMPTY_FORM);
      setShowForm(false);
      setEditId(null);
    } catch {
      toast.error("Failed to save beautician");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (b: Beautician) => {
    setForm({
      name: b.name,
      specializations: b.specializations.join(", "),
      yearsExperience: String(b.yearsExperience),
      bio: b.bio,
    });
    setEditId(b.id);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Beauticians
        </h2>
        <Button
          size="sm"
          className="font-body"
          data-ocid="beauticians.add_button"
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
              {editId !== null ? "Edit Beautician" : "New Beautician"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} data-ocid="beauticians.form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-1.5">
                  <Label className="font-body text-sm">Full Name *</Label>
                  <Input
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="e.g. Preethi Nair"
                    className="font-body"
                    data-ocid="beauticians.name_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-sm">
                    Years of Experience
                  </Label>
                  <Input
                    type="number"
                    value={form.yearsExperience}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        yearsExperience: e.target.value,
                      }))
                    }
                    placeholder="e.g. 5"
                    className="font-body"
                    data-ocid="beauticians.experience_input"
                    min="0"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label className="font-body text-sm">
                    Specializations (comma-separated)
                  </Label>
                  <Input
                    value={form.specializations}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        specializations: e.target.value,
                      }))
                    }
                    placeholder="e.g. Bridal Makeup, Facials, Hair Styling"
                    className="font-body"
                    data-ocid="beauticians.specializations_input"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label className="font-body text-sm">Bio</Label>
                  <Textarea
                    value={form.bio}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, bio: e.target.value }))
                    }
                    placeholder="Brief professional background..."
                    className="font-body resize-none"
                    rows={3}
                    data-ocid="beauticians.bio_input"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  type="submit"
                  size="sm"
                  className="font-body"
                  disabled={saving}
                  data-ocid="beauticians.submit_button"
                >
                  {saving
                    ? "Saving..."
                    : editId !== null
                      ? "Update"
                      : "Add Beautician"}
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
                  data-ocid="beauticians.cancel_button"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div
          className="flex flex-col gap-3"
          data-ocid="beauticians.loading_state"
        >
          {Array.from({ length: 3 }, (_, i) => (
            <Card key={`beau-skel-${i + 1}`} className="border-border">
              <CardContent className="p-4">
                <Skeleton className="h-4 w-36 mb-2" />
                <Skeleton className="h-3 w-52" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : beauticians.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No beauticians yet"
          description="Add your team members to start assigning appointments."
          data-ocid="beauticians.empty_state"
        />
      ) : (
        <div className="flex flex-col gap-3">
          {beauticians.map((b, i) => (
            <Card
              key={String(b.id)}
              className={`border-border shadow-elegant transition-smooth ${
                !b.isActive ? "opacity-60" : "hover:shadow-luxury"
              }`}
              data-ocid={`beauticians.item.${i + 1}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-display font-semibold text-foreground">
                        {b.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className={`text-xs font-body ${
                          b.isActive
                            ? "border-primary/30 text-primary"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {b.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-body mb-1.5">
                      {Number(b.yearsExperience)} yrs experience
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {b.specializations.map((s) => (
                        <Badge
                          key={s}
                          variant="outline"
                          className="text-xs font-body border-border"
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>
                    {b.bio && (
                      <p className="text-xs text-muted-foreground font-body mt-1.5 italic line-clamp-2">
                        {b.bio}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="font-body h-7 text-xs"
                      data-ocid={`beauticians.edit_button.${i + 1}`}
                      onClick={() => startEdit(b)}
                    >
                      <Edit2 className="size-3" /> Edit
                    </Button>
                    {b.isActive && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="font-body h-7 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                        data-ocid={`beauticians.deactivate_button.${i + 1}`}
                        onClick={async () => {
                          try {
                            await onDeactivate(b.id);
                            toast.success(`${b.name} deactivated`);
                          } catch {
                            toast.error("Failed to deactivate");
                          }
                        }}
                      >
                        <UserX className="size-3" /> Deactivate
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
