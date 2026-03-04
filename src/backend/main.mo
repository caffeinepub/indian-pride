import Time "mo:core/Time";
import Timer "mo:core/Timer";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  type PayoutRecord = {
    recipientName : Text;
    amountPaise : Nat;
    level : Nat;
    timestamp : Int;
  };

  module PayoutRecord {
    public func compareByTimestamp(a : PayoutRecord, b : PayoutRecord) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  var totalBottlesSold = 0 : Nat;
  var payoutRecords : [PayoutRecord] = [];
  let maxRecords = 20;

  public shared ({ caller }) func addBottles(quantity : Nat) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add bottles");
    };
    if (quantity == 0) { Runtime.trap("Quantity must be greater than 0") };
    totalBottlesSold += quantity;
    totalBottlesSold;
  };

  public query ({ caller }) func getTotalBottlesSold() : async Nat {
    totalBottlesSold;
  };

  public shared ({ caller }) func addPayoutRecord(recipientName : Text, amountPaise : Nat, level : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add payout records");
    };
    let newRecord : PayoutRecord = {
      recipientName;
      amountPaise;
      level;
      timestamp = Time.now();
    };
    if (payoutRecords.size() >= maxRecords) {
      payoutRecords := payoutRecords.sliceToArray(1, payoutRecords.size());
    };
    payoutRecords := payoutRecords.concat([newRecord]);
  };

  public query ({ caller }) func getPayoutRecords() : async [PayoutRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view payout records");
    };
    payoutRecords.sort(PayoutRecord.compareByTimestamp);
  };

  public shared ({ caller }) func startDailyResetTimer() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can start the daily reset timer");
    };
    ignore (Timer.recurringTimer<system>(#nanoseconds(24 * 60 * 60 * 1000000000), dailyResetTimer));
  };

  func dailyResetTimer() : async () {
    // Add reset logic here if needed in the future.
  };
};
