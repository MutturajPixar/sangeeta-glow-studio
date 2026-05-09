import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import ApptTypes "../types/appointments";

module {
  public type AppointmentStore = Map.Map<Common.ID, ApptTypes.Appointment>;

  public func createAppointment(
    store : AppointmentStore,
    id : Common.ID,
    req : ApptTypes.BookingRequest,
  ) : ApptTypes.Appointment {
    let appt : ApptTypes.Appointment = {
      id;
      clientName = req.clientName;
      clientEmail = req.clientEmail;
      clientPhone = req.clientPhone;
      beauticianId = req.beauticianId;
      serviceId = req.serviceId;
      date = req.date;
      timeSlot = req.timeSlot;
      status = #pending;
      paymentStatus = #unpaid;
      paymentIntentId = null;
      createdAt = Time.now();
    };
    store.add(id, appt);
    appt;
  };

  public func getById(store : AppointmentStore, id : Common.ID) : ?ApptTypes.Appointment {
    store.get(id);
  };

  public func getByEmail(store : AppointmentStore, email : Text) : [ApptTypes.Appointment] {
    store.values().filter(func(a) { a.clientEmail == email }).toArray();
  };

  public func getAllAppointments(store : AppointmentStore) : [ApptTypes.Appointment] {
    store.values().toArray();
  };

  public func reschedule(
    store : AppointmentStore,
    id : Common.ID,
    newDate : Text,
    newTimeSlot : Text,
  ) : Bool {
    switch (store.get(id)) {
      case (null) { false };
      case (?appt) {
        store.add(id, { appt with date = newDate; timeSlot = newTimeSlot });
        true;
      };
    };
  };

  public func updateStatus(
    store : AppointmentStore,
    id : Common.ID,
    status : ApptTypes.AppointmentStatus,
  ) : Bool {
    switch (store.get(id)) {
      case (null) { false };
      case (?appt) {
        store.add(id, { appt with status });
        true;
      };
    };
  };

  public func updatePaymentStatus(
    store : AppointmentStore,
    id : Common.ID,
    paymentStatus : ApptTypes.PaymentStatus,
    paymentIntentId : ?Text,
  ) : Bool {
    switch (store.get(id)) {
      case (null) { false };
      case (?appt) {
        store.add(id, { appt with paymentStatus; paymentIntentId });
        true;
      };
    };
  };

  public func getAvailableSlots(
    store : AppointmentStore,
    beauticianId : Nat,
    date : Text,
  ) : [Text] {
    let allSlots = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
    let booked = store.values()
      .filter(func(a) {
        a.beauticianId == beauticianId and
        a.date == date and
        (a.status == #pending or a.status == #confirmed)
      })
      .map(func(a) { a.timeSlot })
      .toArray();
    allSlots.filter(func(slot) {
      booked.find(func(b) { b == slot }) == null
    });
  };
};
