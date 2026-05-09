import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Common "../types/common";
import LeadTypes "../types/leads";
import LeadsLib "../lib/leads";

mixin (
  accessControlState : AccessControl.AccessControlState,
  leads : Map.Map<Common.ID, LeadTypes.Lead>,
  counters : {
    var nextLeadId : Common.ID;
    var nextBeauticianId : Nat;
    var nextServiceId : Nat;
    var nextAppointmentId : Common.ID;
  },
) {
  public shared func submitLead(
    name : Text,
    email : Text,
    phone : Text,
    serviceInterest : Text,
    message : Text,
  ) : async LeadTypes.Lead {
    let id = counters.nextLeadId;
    counters.nextLeadId += 1;
    LeadsLib.createLead(leads, id, name, email, phone, serviceInterest, message);
  };

  public query ({ caller }) func getLeads() : async [LeadTypes.Lead] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view leads");
    };
    LeadsLib.getAllLeads(leads);
  };

  public shared ({ caller }) func markLeadContacted(id : Common.ID) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update leads");
    };
    LeadsLib.markContacted(leads, id);
  };

  public shared ({ caller }) func deleteLead(id : Common.ID) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete leads");
    };
    LeadsLib.deleteLead(leads, id);
  };
};
