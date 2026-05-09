import { createActor } from "@/backend";
import type { Beautician, Lead, Service } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useActiveBeauticians() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Beautician[]>({
    queryKey: ["beauticians", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveBeauticians();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useActiveServices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Service[]>({
    queryKey: ["services", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export interface SubmitLeadInput {
  name: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
}

export function useSubmitLead() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Lead, Error, SubmitLeadInput>({
    mutationFn: async ({ name, email, phone, serviceInterest, message }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitLead(name, email, phone, serviceInterest, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}

export function useAllServices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Service[]>({
    queryKey: ["services", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServices();
    },
    enabled: !!actor && !isFetching,
  });
}
// ─── Admin hooks ────────────────────────────────────────────────────────────

export function useAdminLeads() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Lead[]>({
    queryKey: ["admin", "leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkLeadContacted() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.markLeadContacted(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "leads"] }),
  });
}

export function useDeleteLead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteLead(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "leads"] }),
  });
}

export function useAdminAppointments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<import("@/backend.d.ts").Appointment[]>({
    queryKey: ["admin", "appointments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAppointments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useConfirmAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.confirmAppointment(id);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "appointments"] }),
  });
}

export function useCompleteAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.completeAppointment(id);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "appointments"] }),
  });
}

export function useAdminCancelAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminCancelAppointment(id);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "appointments"] }),
  });
}

export function useAdminBeauticians() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<import("@/backend.d.ts").Beautician[]>({
    queryKey: ["admin", "beauticians"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBeauticians();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBeautician() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    import("@/backend.d.ts").Beautician,
    Error,
    {
      name: string;
      specializations: string[];
      yearsExperience: bigint;
      bio: string;
    }
  >({
    mutationFn: async ({ name, specializations, yearsExperience, bio }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addBeautician(name, specializations, yearsExperience, bio);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "beauticians"] }),
  });
}

export function useUpdateBeautician() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, import("@/backend.d.ts").Beautician>({
    mutationFn: async (beautician) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateBeautician(beautician);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "beauticians"] }),
  });
}

export function useDeactivateBeautician() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deactivateBeautician(id);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "beauticians"] }),
  });
}

export function useAdminServices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<import("@/backend.d.ts").Service[]>({
    queryKey: ["admin", "services"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    import("@/backend.d.ts").Service,
    Error,
    {
      name: string;
      description: string;
      category: import("@/backend.d.ts").ServiceCategory;
      durationMinutes: bigint;
      basePrice: bigint;
      depositPercent: bigint;
    }
  >({
    mutationFn: async ({
      name,
      description,
      category,
      durationMinutes,
      basePrice,
      depositPercent,
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addService(
        name,
        description,
        category,
        durationMinutes,
        basePrice,
        depositPercent,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "services"] }),
  });
}

export function useUpdateService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, import("@/backend.d.ts").Service>({
    mutationFn: async (service) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateService(service);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "services"] }),
  });
}

export function useDeactivateService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deactivateService(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "services"] }),
  });
}
