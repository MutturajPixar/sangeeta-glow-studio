import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import ServiceTypes "../types/services";
import Common "../types/common";
import ServicesLib "../lib/services";

mixin (
  accessControlState : AccessControl.AccessControlState,
  services : Map.Map<Nat, ServiceTypes.Service>,
  counters : {
    var nextLeadId : Common.ID;
    var nextBeauticianId : Nat;
    var nextServiceId : Nat;
    var nextAppointmentId : Common.ID;
  },
) {
  public shared ({ caller }) func addService(
    name : Text,
    description : Text,
    category : ServiceTypes.ServiceCategory,
    durationMinutes : Nat,
    basePrice : Nat,
    depositPercent : Nat,
  ) : async ServiceTypes.Service {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can add services");
    };
    let id = counters.nextServiceId;
    counters.nextServiceId += 1;
    ServicesLib.createService(services, id, name, description, category, durationMinutes, basePrice, depositPercent);
  };

  public shared ({ caller }) func updateService(
    service : ServiceTypes.Service,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update services");
    };
    ServicesLib.updateService(services, service);
  };

  public shared ({ caller }) func deactivateService(id : Nat) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can deactivate services");
    };
    ServicesLib.deactivateService(services, id);
  };

  public query func listActiveServices() : async [ServiceTypes.Service] {
    ServicesLib.listActive(services);
  };

  public query func getAllServices() : async [ServiceTypes.Service] {
    services.values().toArray();
  };
};
