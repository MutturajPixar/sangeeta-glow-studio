import Common "./common";

module {
  public type AppointmentStatus = {
    #pending;
    #confirmed;
    #cancelled;
    #completed;
  };

  public type PaymentStatus = {
    #unpaid;
    #paid;
    #refunded;
  };

  public type Appointment = {
    id : Common.ID;
    clientName : Text;
    clientEmail : Text;
    clientPhone : Text;
    beauticianId : Nat;
    serviceId : Nat;
    date : Text; // ISO date string YYYY-MM-DD
    timeSlot : Text; // e.g. "10:00"
    status : AppointmentStatus;
    paymentStatus : PaymentStatus;
    paymentIntentId : ?Text;
    createdAt : Common.Timestamp;
  };

  public type BookingRequest = {
    clientName : Text;
    clientEmail : Text;
    clientPhone : Text;
    beauticianId : Nat;
    serviceId : Nat;
    date : Text;
    timeSlot : Text;
  };
};
