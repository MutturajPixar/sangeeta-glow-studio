import type { ServiceCategory } from "@/backend.d.ts";
import type { Beautician, Service } from "@/backend.d.ts";
import { AppointmentsTable } from "@/components/admin/AppointmentsTable";
import { BeauticiansManager } from "@/components/admin/BeauticiansManager";
import { LeadsTable } from "@/components/admin/LeadsTable";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { StatsCard } from "@/components/admin/StatsCard";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import {
  useAddBeautician,
  useAddService,
  useAdminAppointments,
  useAdminBeauticians,
  useAdminCancelAppointment,
  useAdminLeads,
  useAdminServices,
  useCompleteAppointment,
  useConfirmAppointment,
  useDeactivateBeautician,
  useDeactivateService,
  useDeleteLead,
  useMarkLeadContacted,
  useUpdateBeautician,
  useUpdateService,
} from "@/hooks/useQueries";
import {
  CalendarDays,
  Loader2,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useMemo } from "react";

export default function Admin() {
  const { isAuthenticated, isAdmin, isLoading, login } = useAuth();

  // Queries
  const { data: leads = [], isLoading: leadsLoading } = useAdminLeads();
  const { data: appointments = [], isLoading: aptsLoading } =
    useAdminAppointments();
  const { data: beauticians = [], isLoading: beausLoading } =
    useAdminBeauticians();
  const { data: services = [], isLoading: svsLoading } = useAdminServices();

  // Mutations
  const { mutateAsync: markContacted } = useMarkLeadContacted();
  const { mutateAsync: deleteLead } = useDeleteLead();
  const { mutateAsync: confirmApt } = useConfirmAppointment();
  const { mutateAsync: completeApt } = useCompleteAppointment();
  const { mutateAsync: cancelApt } = useAdminCancelAppointment();
  const { mutateAsync: addBeautician } = useAddBeautician();
  const { mutateAsync: updateBeautician } = useUpdateBeautician();
  const { mutateAsync: deactivateBeautician } = useDeactivateBeautician();
  const { mutateAsync: addService } = useAddService();
  const { mutateAsync: updateService } = useUpdateService();
  const { mutateAsync: deactivateService } = useDeactivateService();

  // Lookup maps for appointments display
  const beauticiansMap = useMemo(
    () => new Map(beauticians.map((b) => [String(b.id), b.name])),
    [beauticians],
  );
  const servicesMap = useMemo(
    () => new Map(services.map((s) => [String(s.id), s.name])),
    [services],
  );

  // Stats
  const totalRevenue = useMemo(
    () =>
      appointments
        .filter((a) => a.paymentStatus === "paid")
        .reduce((sum) => sum, 0),
    [appointments],
  );
  const pendingApts = appointments.filter((a) => a.status === "pending").length;
  const newLeads = leads.filter((l) => l.status === "new").length;

  // Loading auth
  if (isLoading) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  // Not signed in
  if (!isAuthenticated) {
    return (
      <Layout>
        <div
          className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center"
          data-ocid="admin.auth_wall"
        >
          <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Sparkles className="size-8 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
            Admin Access Required
          </h2>
          <p className="text-muted-foreground font-body text-sm max-w-sm mb-6">
            Sign in with your admin Internet Identity to access the studio
            dashboard.
          </p>
          <Button
            onClick={login}
            size="lg"
            className="font-body"
            data-ocid="admin.signin_button"
          >
            <Sparkles className="size-4" /> Sign In as Admin
          </Button>
        </div>
      </Layout>
    );
  }

  // Signed in but not admin
  if (!isAdmin) {
    return (
      <Layout>
        <div
          className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center"
          data-ocid="admin.not_admin_wall"
        >
          <div className="size-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
            <ShieldAlert className="size-8 text-destructive" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
            Access Denied
          </h2>
          <p className="text-muted-foreground font-body text-sm max-w-sm">
            Your account does not have admin privileges. Contact Sangeeta Glow
            Studio to request access.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Page header */}
      <section className="bg-card border-b border-border py-10">
        <div className="container">
          <Badge
            variant="outline"
            className="mb-2 text-primary border-primary/40 font-body"
          >
            Studio Dashboard
          </Badge>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            Admin Panel
          </h1>
          <p className="text-muted-foreground font-body text-sm mt-1">
            Manage leads, appointments, beauticians, and services.
          </p>
        </div>
      </section>

      <section className="bg-background py-8">
        <div className="container">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatsCard
              label="Total Appointments"
              value={appointments.length}
              icon={CalendarDays}
              ocid="admin.stat.item.1"
            />
            <StatsCard
              label="Total Leads"
              value={leads.length}
              icon={Users}
              sub={newLeads > 0 ? `${newLeads} new` : undefined}
              ocid="admin.stat.item.2"
            />
            <StatsCard
              label="Pending Confirmations"
              value={pendingApts}
              icon={TrendingUp}
              ocid="admin.stat.item.3"
            />
            <StatsCard
              label="Revenue Collected"
              value={`₹${totalRevenue.toLocaleString("en-IN")}`}
              icon={Wallet}
              ocid="admin.stat.item.4"
            />
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" data-ocid="admin.tabs">
            <TabsList className="mb-6 flex flex-wrap h-auto gap-1">
              <TabsTrigger
                value="overview"
                className="font-body"
                data-ocid="admin.overview_tab"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="leads"
                className="font-body"
                data-ocid="admin.leads_tab"
              >
                Leads
                {newLeads > 0 && (
                  <span className="ml-1.5 size-4 rounded-full bg-primary text-primary-foreground text-[10px] font-body flex items-center justify-center">
                    {newLeads}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="appointments"
                className="font-body"
                data-ocid="admin.appointments_tab"
              >
                Appointments
                {pendingApts > 0 && (
                  <span className="ml-1.5 size-4 rounded-full bg-primary text-primary-foreground text-[10px] font-body flex items-center justify-center">
                    {pendingApts}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="beauticians"
                className="font-body"
                data-ocid="admin.beauticians_tab"
              >
                Beauticians
              </TabsTrigger>
              <TabsTrigger
                value="services"
                className="font-body"
                data-ocid="admin.services_tab"
              >
                Services
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" data-ocid="admin.overview_panel">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground mb-3">
                    Recent Leads
                  </h3>
                  <LeadsTable
                    leads={leads.slice(0, 3)}
                    isLoading={leadsLoading}
                    onMarkContacted={async (id) => {
                      await markContacted(id);
                    }}
                    onDelete={async (id) => {
                      await deleteLead(id);
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground mb-3">
                    Upcoming Appointments
                  </h3>
                  <AppointmentsTable
                    appointments={appointments
                      .filter(
                        (a) =>
                          a.status !== "completed" && a.status !== "cancelled",
                      )
                      .slice(0, 3)}
                    isLoading={aptsLoading}
                    onConfirm={async (id) => {
                      await confirmApt(id);
                    }}
                    onComplete={async (id) => {
                      await completeApt(id);
                    }}
                    onCancel={async (id) => {
                      await cancelApt(id);
                    }}
                    beauticiansMap={beauticiansMap}
                    servicesMap={servicesMap}
                  />
                </div>
              </div>
            </TabsContent>

            {/* Leads Tab */}
            <TabsContent value="leads" data-ocid="admin.leads_panel">
              <LeadsTable
                leads={leads}
                isLoading={leadsLoading}
                onMarkContacted={async (id) => {
                  await markContacted(id);
                }}
                onDelete={async (id) => {
                  await deleteLead(id);
                }}
              />
            </TabsContent>

            {/* Appointments Tab */}
            <TabsContent
              value="appointments"
              data-ocid="admin.appointments_panel"
            >
              <AppointmentsTable
                appointments={appointments}
                isLoading={aptsLoading}
                onConfirm={async (id) => {
                  await confirmApt(id);
                }}
                onComplete={async (id) => {
                  await completeApt(id);
                }}
                onCancel={async (id) => {
                  await cancelApt(id);
                }}
                beauticiansMap={beauticiansMap}
                servicesMap={servicesMap}
              />
            </TabsContent>

            {/* Beauticians Tab */}
            <TabsContent
              value="beauticians"
              data-ocid="admin.beauticians_panel"
            >
              <BeauticiansManager
                beauticians={beauticians}
                isLoading={beausLoading}
                onAdd={async (name, specializations, yearsExperience, bio) => {
                  await addBeautician({
                    name,
                    specializations,
                    yearsExperience,
                    bio,
                  });
                }}
                onUpdate={async (b: Beautician) => {
                  await updateBeautician(b);
                }}
                onDeactivate={async (id) => {
                  await deactivateBeautician(id);
                }}
              />
            </TabsContent>

            {/* Services Tab */}
            <TabsContent value="services" data-ocid="admin.services_panel">
              <ServicesManager
                services={services}
                isLoading={svsLoading}
                onAdd={async (
                  name: string,
                  description: string,
                  category: ServiceCategory,
                  durationMinutes: bigint,
                  basePrice: bigint,
                  depositPercent: bigint,
                ) => {
                  await addService({
                    name,
                    description,
                    category,
                    durationMinutes,
                    basePrice,
                    depositPercent,
                  });
                }}
                onUpdate={async (s: Service) => {
                  await updateService(s);
                }}
                onDeactivate={async (id) => {
                  await deactivateService(id);
                }}
              />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
}
