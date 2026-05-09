import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import BeauticianTypes "../types/beauticians";
import Common "../types/common";
import BeauticiansLib "../lib/beauticians";

mixin (
  accessControlState : AccessControl.AccessControlState,
  beauticians : Map.Map<Nat, BeauticianTypes.Beautician>,
  counters : {
    var nextLeadId : Common.ID;
    var nextBeauticianId : Nat;
    var nextServiceId : Nat;
    var nextAppointmentId : Common.ID;
  },
) {
  public shared ({ caller }) func addBeautician(
    name : Text,
    specializations : [Text],
    yearsExperience : Nat,
    bio : Text,
  ) : async BeauticianTypes.Beautician {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can add beauticians");
    };
    let id = counters.nextBeauticianId;
    counters.nextBeauticianId += 1;
    BeauticiansLib.createBeautician(beauticians, id, name, specializations, yearsExperience, bio);
  };

  public shared ({ caller }) func updateBeautician(
    beautician : BeauticianTypes.Beautician,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update beauticians");
    };
    BeauticiansLib.updateBeautician(beauticians, beautician);
  };

  public shared ({ caller }) func deactivateBeautician(id : Nat) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can deactivate beauticians");
    };
    BeauticiansLib.deactivateBeautician(beauticians, id);
  };

  public query func listActiveBeauticians() : async [BeauticianTypes.Beautician] {
    BeauticiansLib.listActive(beauticians);
  };

  public query func getAllBeauticians() : async [BeauticianTypes.Beautician] {
    beauticians.values().toArray();
  };
};
