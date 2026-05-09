import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Map "mo:core/Map";
import Common "../types/common";
import ApptTypes "../types/appointments";

mixin (
  accessControlState : AccessControl.AccessControlState,
  appointments : Map.Map<Common.ID, ApptTypes.Appointment>,
  stripeConfig : { var config : ?Stripe.StripeConfiguration },
  transform : shared query OutCall.TransformationInput -> async OutCall.TransformationOutput,
) {
  func getStripeConfig() : Stripe.StripeConfiguration {
    switch (stripeConfig.config) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?c) { c };
    };
  };

  /// Domain-specific: initiate payment for a booked appointment
  public shared ({ caller }) func createAppointmentPayment(
    appointmentId : Common.ID,
    successUrl : Text,
    cancelUrl : Text,
  ) : async Text {
    let appt = switch (appointments.get(appointmentId)) {
      case (null) { Runtime.trap("Appointment not found") };
      case (?a) { a };
    };
    let items : [Stripe.ShoppingItem] = [{
      currency = "usd";
      productName = "Appointment #" # appt.id.toText();
      productDescription = "Beauty service appointment";
      priceInCents = 1000;
      quantity = 1;
    }];
    await Stripe.createCheckoutSession(getStripeConfig(), caller, items, successUrl, cancelUrl, transform);
  };

  /// Domain-specific: verify payment status for an appointment
  public func confirmAppointmentPayment(
    appointmentId : Common.ID,
    sessionId : Text,
  ) : async Bool {
    let status = await Stripe.getSessionStatus(getStripeConfig(), sessionId, transform);
    switch (status) {
      case (#completed(_)) {
        switch (appointments.get(appointmentId)) {
          case (null) { false };
          case (?appt) {
            appointments.add(appointmentId, { appt with paymentStatus = #paid; paymentIntentId = ?sessionId });
            true;
          };
        };
      };
      case (#failed(_)) { false };
    };
  };
};
