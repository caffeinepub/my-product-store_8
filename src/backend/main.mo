import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  let store = Map.empty<Text, Product>();

  func containsProduct(id : Text) : Bool {
    store.containsKey(id);
  };

  func getProductInternal(id : Text) : Product {
    switch (store.get(id)) {
      case (null) {
        Runtime.trap("Product with id " # id # " does not exist. ");
      };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func addProduct(id : Text, product : Product) : async () {
    if (containsProduct(id)) {
      Runtime.trap("This product already exists. ");
    };
    store.add(id, product);
  };

  public shared ({ caller }) func updateProduct(id : Text, product : Product) : async () {
    ignore getProductInternal(id);
    store.add(id, product);
  };

  public shared ({ caller }) func deleteProduct(id : Text) : async () {
    if (not containsProduct(id)) {
      Runtime.trap("Product with id " # id # " does not exist. ");
    };
    store.remove(id);
  };

  public query ({ caller }) func getProduct(id : Text) : async Product {
    getProductInternal(id);
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    store.values().toArray().sort();
  };

  public shared ({ caller }) func seedProducts(products : [(Text, Product)]) : async () {
    for ((id, product) in products.values()) {
      if (not containsProduct(id)) {
        store.add(id, product);
      };
    };
  };
};
