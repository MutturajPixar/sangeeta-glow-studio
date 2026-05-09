module {
  public type ServiceCategory = {
    #hair;
    #skin;
    #nails;
    #makeup;
  };

  public type Service = {
    id : Nat;
    name : Text;
    description : Text;
    category : ServiceCategory;
    durationMinutes : Nat;
    basePrice : Nat; // in cents
    depositPercent : Nat; // 0-100
    isActive : Bool;
  };
};
