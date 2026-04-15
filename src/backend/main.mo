import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

actor {
  public type UserRole = { #athlete; #coach };

  public type User = {
    id : Nat;
    email : Text;
    role : UserRole;
    createdAt : Int;
  };

  let users : List.List<User> = List.empty<User>();
  let emailIndex : Map.Map<Text, Nat> = Map.empty<Text, Nat>();
  var nextId : Nat = 1;

  public func registerUser(email : Text, role : UserRole) : async { #ok : Nat; #err : Text } {
    if (email == "") {
      return #err("Email must not be empty");
    };
    switch (emailIndex.get(email)) {
      case (?_) { return #err("Email already registered") };
      case null {};
    };
    let id = nextId;
    nextId += 1;
    let user : User = {
      id;
      email;
      role;
      createdAt = Time.now();
    };
    users.add(user);
    emailIndex.add(email, id);
    #ok(id);
  };

  public query func getUsers() : async [User] {
    users.toArray();
  };
}
