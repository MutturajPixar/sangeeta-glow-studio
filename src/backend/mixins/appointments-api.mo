import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Common "../types/common";
import ApptTypes "../types/appointments";
import AppointmentsLib "../lib/appointments";

mixin (
  accessControlState : AccessControl.AccessControlState,
  appointments : Map.Map<Common.ID, ApptTypes.Appointment>,
  counters : {
    var nextLeadId : Common.ID;
    var nextBeauticianId : Nat;
    var nextServiceId : Nat;
    var nextAppointmentId : Common.ID;
  },
) {
  // Public: any visitor can book
  public shared func bookAppointment(
    req : ApptTypes.BookingRequest,
  ) : async ApptTypes.Appointment {
    let id = counters.nextAppointmentId;
    counters.nextAppointmentId += 1;
    AppointmentsLib.createAppointment(appointments, id, req);
  };

  // Client: view their own appointments by email
  public query func getAppointmentsByEmail(email : Text) : async [ApptTypes.Appointment] {
    AppointmentsLib.getByEmail(appointments, email);
  };

  // Client: reschedule their appointment
  public shared func rescheduleAppointment(
    id : Common.ID,
    newDate : Text,
    newTimeSlot : Text,
  ) : async Bool {
    AppointmentsLib.reschedule(appointments, id, newDate, newTimeSlot);
  };

  // Client: cancel their appointment
  public shared func cancelAppointment(id : Common.ID) : async Bool {
    AppointmentsLib.updateStatus(appointments, id, #cancelled);
  };

  // Admin: view all appointments
  public query ({ caller }) func getAllAppointments() : async [ApptTypes.Appointment] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view all appointments");
    };
    AppointmentsLib.getAllAppointments(appointments);
  };

  // Admin: confirm appointment
  public shared ({ caller }) func confirmAppointment(id : Common.ID) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can confirm appointments");
    };
    AppointmentsLib.updateStatus(appointments, id, #confirmed);
  };

  // Admin: mark appointment as completed
  public shared ({ caller }) func completeAppointment(id : Common.ID) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can complete appointments");
    };
    AppointmentsLib.updateStatus(appointments, id, #completed);
  };

  // Admin: cancel any appointment
  public shared ({ caller }) func adminCancelAppointment(id : Common.ID) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can cancel appointments");
    };
    AppointmentsLib.updateStatus(appointments, id, #cancelled);
  };

  // Public: get available time slots
  public query func getAvailableTimeSlots(
    beauticianId : Nat,
    date : Text,
  ) : async [Text] {
    AppointmentsLib.getAvailableSlots(appointments, beauticianId, date);
  };
};
