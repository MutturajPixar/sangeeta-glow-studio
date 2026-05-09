import type { Lead } from "@/backend.d.ts";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Mail, Phone, Trash2, Users } from "lucide-react";
import { toast } from "sonner";

interface LeadsTableProps {
  leads: Lead[];
  isLoading: boolean;
  onMarkContacted: (id: bigint) => Promise<void>;
  onDelete: (id: bigint) => Promise<void>;
}

const STATUS_STYLES: Record<string, string> = {
  new: "bg-primary/15 text-primary border-primary/30",
  contacted: "bg-muted text-muted-foreground border-border",
};

function formatDate(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function LeadsTable({
  leads,
  isLoading,
  onMarkContacted,
  onDelete,
}: LeadsTableProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-3" data-ocid="leads.loading_state">
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={`lead-skel-${i + 1}`} className="border-border">
            <CardContent className="p-4">
              <div className="flex gap-3">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-3 w-48 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="No leads yet"
        description="Leads from the website contact form will appear here."
        data-ocid="leads.empty_state"
      />
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {leads.map((lead, i) => (
        <Card
          key={String(lead.id)}
          className="border-border shadow-elegant hover:shadow-luxury transition-smooth"
          data-ocid={`leads.item.${i + 1}`}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="font-display font-semibold text-foreground">
                    {lead.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className={`text-xs font-body capitalize ${STATUS_STYLES[String(lead.status)] ?? ""}`}
                  >
                    {String(lead.status) === "new" ? "New" : "Contacted"}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-body mb-1.5">
                  <span className="flex items-center gap-1">
                    <Phone className="size-3" />
                    {lead.phone}
                  </span>
                  {lead.email && (
                    <span className="flex items-center gap-1">
                      <Mail className="size-3" />
                      {lead.email}
                    </span>
                  )}
                  <span className="text-muted-foreground/60">
                    {formatDate(lead.createdAt)}
                  </span>
                </div>
                {lead.serviceInterest && (
                  <Badge
                    variant="outline"
                    className="text-xs font-body border-primary/30 text-primary"
                  >
                    {lead.serviceInterest}
                  </Badge>
                )}
                {lead.message && (
                  <p className="text-xs text-muted-foreground font-body mt-1.5 italic line-clamp-2">
                    {lead.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                {String(lead.status) !== "contacted" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="font-body h-7 text-xs border-primary/30 text-primary hover:bg-primary/10"
                    data-ocid={`leads.mark_contacted.item.${i + 1}`}
                    onClick={async () => {
                      try {
                        await onMarkContacted(lead.id);
                        toast.success(`${lead.name} marked as contacted`);
                      } catch {
                        toast.error("Failed to update lead");
                      }
                    }}
                  >
                    <Check className="size-3" /> Contacted
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  className="font-body h-7 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                  data-ocid={`leads.delete_button.${i + 1}`}
                  onClick={async () => {
                    try {
                      await onDelete(lead.id);
                      toast.success("Lead removed");
                    } catch {
                      toast.error("Failed to delete lead");
                    }
                  }}
                >
                  <Trash2 className="size-3" /> Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
