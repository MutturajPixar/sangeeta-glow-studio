import Map "mo:core/Map";
import BeauticianTypes "../types/beauticians";

module {
  public type BeauticianStore = Map.Map<Nat, BeauticianTypes.Beautician>;

  public func createBeautician(
    store : BeauticianStore,
    id : Nat,
    name : Text,
    specializations : [Text],
    yearsExperience : Nat,
    bio : Text,
  ) : BeauticianTypes.Beautician {
    let beautician : BeauticianTypes.Beautician = {
      id;
      name;
      specializations;
      yearsExperience;
      bio;
      isActive = true;
    };
    store.add(id, beautician);
    beautician;
  };

  public func updateBeautician(
    store : BeauticianStore,
    beautician : BeauticianTypes.Beautician,
  ) : Bool {
    switch (store.get(beautician.id)) {
      case (null) { false };
      case (?_) {
        store.add(beautician.id, beautician);
        true;
      };
    };
  };

  public func deactivateBeautician(store : BeauticianStore, id : Nat) : Bool {
    switch (store.get(id)) {
      case (null) { false };
      case (?b) {
        store.add(id, { b with isActive = false });
        true;
      };
    };
  };

  public func listActive(store : BeauticianStore) : [BeauticianTypes.Beautician] {
    store.values().filter(func(b) { b.isActive }).toArray();
  };

  public func getById(store : BeauticianStore, id : Nat) : ?BeauticianTypes.Beautician {
    store.get(id);
  };
};
