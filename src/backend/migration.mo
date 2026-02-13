import Map "mo:core/Map";
import Set "mo:core/Set";
import Text "mo:core/Text";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

module {
  // Old types
  type OldProduct = {
    id : Text;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    images : [Text];
  };

  type OldInquiry = {
    id : Nat;
    productId : Text;
    userPrincipal : Principal;
    message : Text;
    timestamp : Time.Time;
    resolved : Bool;
  };

  type OldActor = {
    nextInquiryId : Nat;
    products : Map.Map<Text, OldProduct>;
    inquiries : Map.Map<Nat, OldInquiry>;
    categories : Set.Set<Text>;
    userProfiles : Map.Map<Principal, { name : Text }>;
  };

  // New types
  type NewOrder = {
    id : Nat;
    orderNumber : Text;
    userPrincipal : Principal;
    products : [OldProduct];
    totalPrice : Nat;
    timestamp : Time.Time;
    fulfilled : Bool;
  };

  type NewActor = {
    nextOrderId : Nat;
    products : Map.Map<Text, OldProduct>;
    orders : Map.Map<Nat, NewOrder>;
    categories : Set.Set<Text>;
    userProfiles : Map.Map<Principal, { name : Text }>;
  };

  // Migration function
  public func run(old : OldActor) : NewActor {
    { old with nextOrderId = 0; orders = Map.empty<Nat, NewOrder>() };
  };
};
