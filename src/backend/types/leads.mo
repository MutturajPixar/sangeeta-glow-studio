import Common "./common";

module {
  public type LeadStatus = {
    #new_;
    #contacted;
  };

  public type Lead = {
    id : Common.ID;
    name : Text;
    email : Text;
    phone : Text;
    serviceInterest : Text;
    message : Text;
    status : LeadStatus;
    createdAt : Common.Timestamp;
  };
};
