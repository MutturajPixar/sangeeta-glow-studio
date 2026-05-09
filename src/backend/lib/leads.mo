import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import LeadTypes "../types/leads";

module {
  public type LeadStore = Map.Map<Common.ID, LeadTypes.Lead>;

  public func createLead(
    store : LeadStore,
    id : Common.ID,
    name : Text,
    email : Text,
    phone : Text,
    serviceInterest : Text,
    message : Text,
  ) : LeadTypes.Lead {
    let lead : LeadTypes.Lead = {
      id;
      name;
      email;
      phone;
      serviceInterest;
      message;
      status = #new_;
      createdAt = Time.now();
    };
    store.add(id, lead);
    lead;
  };

  public func getAllLeads(store : LeadStore) : [LeadTypes.Lead] {
    store.values().toArray();
  };

  public func markContacted(store : LeadStore, id : Common.ID) : Bool {
    switch (store.get(id)) {
      case (null) { false };
      case (?lead) {
        store.add(id, { lead with status = #contacted });
        true;
      };
    };
  };

  public func deleteLead(store : LeadStore, id : Common.ID) : Bool {
    switch (store.get(id)) {
      case (null) { false };
      case (?_) {
        store.remove(id);
        true;
      };
    };
  };
};
