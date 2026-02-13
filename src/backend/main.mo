import Map "mo:core/Map";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Migration "migration";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import List "mo:core/List";

// Apply migration with the "with" clause
(with migration = Migration.run)
actor {
  public type Product = {
    id : Text;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    images : [Text];
  };

  public type Order = {
    id : Nat;
    orderNumber : Text;
    userPrincipal : Principal;
    products : [Product];
    totalPrice : Nat;
    timestamp : Time.Time;
    fulfilled : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  public type UserRole = {
    #admin;
    #user;
    #guest;
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var nextOrderId : Nat = 0;

  let products = Map.empty<Text, Product>();
  let orders = Map.empty<Nat, Order>();
  let categories = Set.empty<Text>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // ===== Helper Functions =====

  func calculateTotalPrice(cart : [Product]) : Nat {
    var total = 0;
    for (product in cart.values()) {
      total += product.price;
    };
    total;
  };

  func generateOrderNumber() : Text {
    let timestamp = Time.now();
    let orderNum = (timestamp / 1_000_000).toText() # "_" # nextOrderId.toText();
    orderNum;
  };

  // ===== Seamless Fulfillment Methods (no explicit UI triggered fulfillment) =====

  public shared ({ caller }) func createOrder(cart : [Text]) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create orders");
    };

    let productList = List.empty<Product>();

    for (productId in cart.values()) {
      switch (products.get(productId)) {
        case (?product) { productList.add(product) };
        case (null) { Runtime.trap("Product not found: " # productId) };
      };
    };

    let order : Order = {
      id = nextOrderId;
      orderNumber = generateOrderNumber();
      userPrincipal = caller;
      products = productList.toArray();
      totalPrice = calculateTotalPrice(productList.toArray());
      timestamp = Time.now();
      fulfilled = true;
    };

    orders.add(nextOrderId, order);
    nextOrderId += 1;
    order.id;
  };

  // ===== User Profile Management =====

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  // ===== Products API =====

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    products.add(product.id, product);
    categories.add(product.category);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    switch (products.get(product.id)) {
      case (null) {
        Runtime.trap("Product does not exist");
      };
      case (?existingProduct) {
        products.add(product.id, product);
        categories.add(product.category);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(productId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product does not exist");
      };
      case (_) {
        products.remove(productId);
      };
    };
  };

  public query func getProduct(productId : Text) : async ?Product {
    products.get(productId);
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    let iter = products.values();
    let filtered = iter.filter(
      func(p) {
        p.category == category;
      }
    );
    filtered.toArray();
  };

  public query func getAllCategories() : async [Text] {
    categories.values().toArray();
  };

  // ===== Orders =====

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray();
  };

  public query ({ caller }) func getOrdersByUser() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their orders");
    };
    let ordersList = List.empty<Order>();
    for ((_, order) in orders.entries()) {
      if (order.userPrincipal == caller) {
        ordersList.add(order);
      };
    };
    ordersList.toArray();
  };
};
