import Time "mo:core/Time";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type Submission = {
    name : Text;
    email : Text;
    phone : Text;
    serviceType : Text;
    propertyAddress : Text;
    message : Text;
    submissionDate : Time.Time;
  };

  module Submission {
    public func compare(sub1 : Submission, sub2 : Submission) : Order.Order {
      switch (Int.compare(sub1.submissionDate, sub2.submissionDate)) {
        case (#equal) { Text.compare(sub1.name, sub2.name) };
        case (order) { order };
      };
    };
  };

  let submissions = Map.empty<Time.Time, Submission>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, serviceType : Text, propertyAddress : Text, message : Text) : async () {
    let submissionDate = Time.now();
    let newSubmission : Submission = {
      name;
      email;
      phone;
      serviceType;
      propertyAddress;
      message;
      submissionDate;
    };
    submissions.add(submissionDate, newSubmission);
  };

  public shared ({ caller }) func getAllSubmissions(adminPassword : Text) : async [Submission] {
    if (adminPassword != "supersecretadminkey") {
      Runtime.trap("Unauthorized access attempt detected. This error has been reported.");
    };
    let sortedSubmissions = submissions.values().toArray().sort();
    sortedSubmissions;
  };
};
