import Map "mo:core/Map";
import ServiceTypes "../types/services";

module {
  public type ServiceStore = Map.Map<Nat, ServiceTypes.Service>;

  public func createService(
    store : ServiceStore,
    id : Nat,
    name : Text,
    description : Text,
    category : ServiceTypes.ServiceCategory,
    durationMinutes : Nat,
    basePrice : Nat,
    depositPercent : Nat,
  ) : ServiceTypes.Service {
    let service : ServiceTypes.Service = {
      id;
      name;
      description;
      category;
      durationMinutes;
      basePrice;
      depositPercent;
      isActive = true;
    };
    store.add(id, service);
    service;
  };

  public func updateService(
    store : ServiceStore,
    service : ServiceTypes.Service,
  ) : Bool {
    switch (store.get(service.id)) {
      case (null) { false };
      case (?_) {
        store.add(service.id, service);
        true;
      };
    };
  };

  public func deactivateService(store : ServiceStore, id : Nat) : Bool {
    switch (store.get(id)) {
      case (null) { false };
      case (?s) {
        store.add(id, { s with isActive = false });
        true;
      };
    };
  };

  public func listActive(store : ServiceStore) : [ServiceTypes.Service] {
    store.values().filter(func(s) { s.isActive }).toArray();
  };

  public func getById(store : ServiceStore, id : Nat) : ?ServiceTypes.Service {
    store.get(id);
  };
};
